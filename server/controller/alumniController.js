import AlumniData from "../models/AlumniData.js";
import InternshipData from "../models/InternshipData.js";
import InternshipApplicationData from "../models/InternshipApplicationData.js";
import EventData from "../models/EventSchema.js";
import MentorshipRequest from "../models/MentorshipRequestData.js";
import StudentData from "../models/StudentData.js";

export async function validateLogin(req, res) {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ error: "Missing required fields" });
    }

    try {
        const alumni = await AlumniData.findOne({ email });
        if (!alumni) {
            return res.status(401).json({ error: "Invalid credentials" });
        }

        if (password !== alumni.password) {
            return res.status(401).json({ error: "Invalid credentials" });
        }

        // Set session data after successful login
        req.session.alumniId = alumni._id;
        req.session.isAlumni = true;
        req.session.userType = "alumni";

        return res.status(200).json({ message: "Login successful" });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ error: "Server error" });
    }
}

export async function getAlumniProfile(req, res) {
    if (!(req.session && req.session.isAlumni && req.session.alumniId)) {
        return res.status(401).json({ error: "Alumni not authenticated" });
    }

    const alumniId = req.session.alumniId;

    try {
        const alumni = await AlumniData.findById(alumniId).select('-password');

        if (!alumni) {
            return res.status(404).json({ error: 'alumni not found' });
        }

        res.json({
            success: true,
            alumni
        });
    } catch (error) {
        console.error('Error fetching alumni profile:', error);
        res.status(500).json({ error: 'Server error while fetching profile' });
    }
}

export async function updateAlumniProfile(req, res) {

    if (!(req.session && req.session.isAlumni && req.session.alumniId)) {
        return res.status(401).json({ error: "Alumni not authenticated" });
    }

    try {
        // Find alumni profile by session user ID (implement your own auth logic)
        const alumniId = req.session.alumniId; // or however you store the alumni ID in session
        if (!alumniId) return res.status(401).json({ error: 'Unauthorized' });

        const {
            firstName, lastName, email, phone, // flat
            dateOfBirth, gender, nationality, address,
            academic, professional, skills, projects, mentorship, links
        } = req.body;

        // Find and update alumni profile
        const alumni = await AlumniData.findById(alumniId);
        if (!alumni) return res.status(404).json({ error: 'Profile not found' });

        // Update all fields
        alumni.firstName = firstName || "";
        alumni.lastName = lastName || "";
        alumni.email = email || "";
        alumni.phone = phone || "";
        alumni.dateOfBirth = dateOfBirth || "";
        alumni.gender = gender || "";
        alumni.nationality = nationality || "";
        alumni.address = address || "";

        // Nested sections
        alumni.academic = academic || {};
        alumni.professional = professional || {};
        alumni.skills = skills || {};
        alumni.projects = projects || [];
        alumni.mentorship = mentorship || {};
        alumni.links = links || {};

        await alumni.save();
        res.json({ success: true });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Server error" });
    }
}

export async function createInternship(req, res) {
    try {
        if (!(req.session && req.session.isAlumni && req.session.alumniId)) {
            return res.status(401).json({ error: "Alumni not authenticated" });
        }

        const postedBy = req.session.alumniId;

        const {
            positionTitle,
            company,
            locationType,
            cityState,
            duration,
            startDate,
            endDate,
            applicationDeadline,
            description,
            requirements,
            preferredSkills,
            compensationType,
            salaryRange,
            additionalBenefits,
            contactEmail,
            requiredDocuments,
            status
        } = req.body;

        // Basic validation: required fields
        if (!positionTitle || !company || !locationType || !duration || !applicationDeadline || !description) {
            return res.status(400).json({ message: 'Please provide all required fields.' });
        }

        const newInternship = new InternshipData({
            positionTitle,
            company,
            locationType,
            cityState,
            duration,
            startDate,
            endDate,
            applicationDeadline,
            description,
            requirements,
            preferredSkills,
            compensationType,
            salaryRange,
            additionalBenefits,
            contactEmail,
            requiredDocuments,
            status: status || 'draft',
            postedBy
        });

        await newInternship.save();

        return res.status(201).json({ message: 'Internship saved successfully', internshipId: newInternship._id });
    } catch (error) {
        console.error('Error creating internship:', error);
        return res.status(500).json({ message: 'Server error while saving internship' });
    }
}

export async function getInternships(req, res) {
    try {
        if (!(req.session && req.session.isAlumni && req.session.alumniId)) {
            return res.status(401).json({ error: "Alumni not authenticated" });
        }

        const alumniId = req.session.alumniId;
        if (!alumniId) {
            return res.status(401).json({ message: 'Unauthorized: User not logged in' });
        }

        // Find all internships posted by this alumni
        const internships = await InternshipData.find({ postedBy: alumniId }).sort({ createdAt: -1 });
        return res.json(internships);
    } catch (error) {
        console.error('Error fetching internships:', error);
        return res.status(500).json({ message: 'Server error fetching internships' });
    }
}

export async function updateInternship(req, res) {
    try {
        if (!(req.session && req.session.isAlumni && req.session.alumniId)) {
            return res.status(401).json({ error: "Alumni not authenticated" });
        }

        const alumniId = req.session.alumniId;
        const internshipId = req.params.id;
        const updateData = req.body;

        // Verify this alumni owns the internship
        const internship = await InternshipData.findOne({ _id: internshipId, postedBy: alumniId });
        if (!internship) {
            return res.status(404).json({ message: 'Internship not found or access denied' });
        }

        // Update allowed fields only
        const allowedFields = [
            'positionTitle', 'company', 'locationType', 'cityState',
            'duration', 'startDate', 'endDate', 'applicationDeadline',
            'description', 'requirements', 'preferredSkills',
            'compensationType', 'salaryRange', 'additionalBenefits',
            'contactEmail', 'requiredDocuments'
        ];
        allowedFields.forEach(field => {
            if (updateData[field] !== undefined) {
                internship[field] = updateData[field];
            }
        });

        await internship.save();

        return res.json(internship);
    } catch (error) {
        console.error('Error updating internship:', error);
        return res.status(500).json({ message: 'Server error updating internship' });
    }
}

// Get approved applicants for an internship
export const getApprovedApplicants = async (req, res) => {
    try {
        if (!(req.session && req.session.isAlumni && req.session.alumniId)) {
            return res.status(401).json({ success: false, message: 'Alumni not authenticated' });
        }
        const internshipId = req.params.internshipId;

        // Find applications with status 'approved' and populate student info
        const applications = await InternshipApplicationData.find({ internshipId, status: 'approved' })
            .populate('studentId', 'firstName lastName email phone academic');

        const applicants = applications.map(app => ({
            _id: app.studentId._id,
            name: app.studentId.firstName + ' ' + app.studentId.lastName,
            phone: app.studentId.phone,
            email: app.studentId.email,
            year: app.studentId.academic?.year || 'N/A',
        }));

        return res.status(200).json({ success: true, applicants });
    } catch (error) {
        console.error('Error fetching approved applicants:', error);
        return res.status(500).json({ success: false, message: 'Server error' });
    }
};

// Example Express controller
export const getInvitedAlumniEvents = async (req, res) => {
    if (!(req.session && req.session.isAlumni && req.session.alumniId)) {
        return res.status(401).json({ error: 'Alumni not authenticated' });
    }

    try {
        const alumniId = req.session.alumniId;
        const events = await EventData.find({ alumni: alumniId }).sort({ startDate: 1 });
        res.status(200).json({ events });
    } catch (error) {
        console.error('Error fetching invited alumni events:', error);
        res.status(500).json({ message: 'Server error fetching events', error: error.message });
    }
};

// dashvboard summary
export async function getDashboardSummary(req, res) {
    if (!(req.session && req.session.isAlumni && req.session.alumniId)) {
        return res.status(401).json({ error: "Alumni not authenticated" });
    }

    try {
        const alumniId = req.session.alumniId; // Adjust per your auth (e.g., JWT) system

        if (!alumniId) {
            return res.status(401).json({ message: 'Unauthorized' });
        }

        // Students mentored (accepted mentorships)
        const studentsMentored = await MentorshipRequest.countDocuments({
            alumniId,
            status: 'accepted'
        });

        // Count how many mentorship requests are pending for this alumni
        const pendingRequests = await MentorshipRequest.countDocuments({
            alumniId,
            status: 'pending'
        });

        // Count upcoming events where this alumni is in the alumni array
        const upcomingEventsCount = await EventData.countDocuments({
            alumni: alumniId,
            startDate: { $gte: new Date() }
        });

        res.status(200).json({
            studentsMentored,
            pendingRequests,
            eventsHosted: upcomingEventsCount
        });
    } catch (error) {
        console.error('Error fetching dashboard summary:', error);
        res.status(500).json({ message: 'Server error' });
    }
}

// Get mentorship requests for the logged-in alumni
export async function getMentorshipRequests(req, res) {
    if (!(req.session && req.session.isAlumni && req.session.alumniId)) {
        return res.status(401).json({ error: "Alumni not authenticated" });
    }

    try {
        const alumniId = req.session.alumniId;
        if (!alumniId) {
            return res.status(401).json({ message: 'Unauthorized' });
        }

        // Find recent mentorship requests to this alumni, e.g., last 10, with status 'pending'
        const requests = await MentorshipRequest.find({ alumniId, status: 'pending' })
            .sort({ createdAt: -1 })
            .limit(10)
            .lean();

        // Fetch students who sent the requests for their names and initials
        const studentIds = requests.map(r => r.studentId);
        const students = await StudentData.find({ _id: { $in: studentIds } })
            .select('firstName lastName')
            .lean();

        const studentMap = {};
        students.forEach(s => {
            studentMap[s._id.toString()] = {
                name: `${s.firstName} ${s.lastName}`,
                initials: `${s.firstName.charAt(0)}${s.lastName.charAt(0)}`,
            };
        });

        const data = requests.map(r => ({
            id: r._id,
            studentName: studentMap[r.studentId.toString()]?.name || 'Unknown Student',
            studentInitials: studentMap[r.studentId.toString()]?.initials || '--',
            text: 'sent you a mentorship request',
            sentAt: r.createdAt.toLocaleString(),
            who: studentMap[r.studentId.toString()]?.initials || '--',
            time: r.createdAt.toLocaleString(), // alternatively relative time
        }));

        res.status(200).json({ requests: data });
    } catch (error) {
        console.error('Error fetching mentorship requests:', error);
        res.status(500).json({ message: 'Server error' });
    }
}

// upcoming events
export async function getUpcomingAlumniEvents(req, res) {

    if (!(req.session && req.session.isAlumni && req.session.alumniId)) {
        return res.status(401).json({ error: 'Alumni not authenticated' });
    }
    try {
        const alumniId = req.session.alumniId;
        if (!alumniId) {
            return res.status(401).json({ message: 'Unauthorized' });
        }

        const now = new Date();

        // Find upcoming events where the alumni's id is in the `alumni` array
        const events = await EventData.find({
            alumni: alumniId,
            startDate: { $gte: now },
        })
            .sort({ startDate: 1 })
            .select('title startDate startTime')
            .lean();

        const formattedEvents = events.map(ev => ({
            id: ev._id,
            title: ev.title,
            date: ev.startDate.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }),
            time: ev.startTime || 'TBD',
            cta: 'Attend',
            mentee: 'Students', // Or customize based on event scope
        }));

        res.json({ events: formattedEvents });
    } catch (error) {
        console.error('Error fetching upcoming events:', error);
        res.status(500).json({ message: 'Server error' });
    }
}

// get all mentorship datta
export async function getAllMentorshipData(req, res) {
    if (!(req.session && req.session.isAlumni && req.session.alumniId)) {
        return res.status(401).json({ error: 'Alumni not authenticated' });
    }
    try {
        const alumniId = req.session.alumniId; // Adjust depending on your auth system
        if (!alumniId) {
            return res.status(401).json({ message: 'Unauthorized' });
        }

        // Read status from query params: expected to be 'pending' or 'accepted'
        const status = req.query.status;
        if (!['pending', 'accepted'].includes(status)) {
            return res.status(400).json({ message: 'Invalid status parameter' });
        }

        // Fetch mentorship requests for this alumni filtered by status
        const requests = await MentorshipRequest.find({ alumniId, status })
            .sort({ createdAt: -1 })
            .limit(20)
            .lean();

        // Collect student IDs from requests
        const studentIds = requests.map(r => r.studentId);

        // Fetch student info for the students that sent requests
        const students = await StudentData.find({ _id: { $in: studentIds } })
            .select('firstName lastName')
            .lean();

        const studentMap = {};
        students.forEach(s => {
            studentMap[s._id.toString()] = {
                name: `${s.firstName} ${s.lastName}`,
                initials: `${s.firstName.charAt(0)}${s.lastName.charAt(0)}`,
            };
        });

        // Combine request and student info
        const data = requests.map(r => ({
            id: r._id,
            studentName: studentMap[r.studentId.toString()]?.name || 'Student',
            studentInitials: studentMap[r.studentId.toString()]?.initials || 'NA',
            message: status === 'pending' ? 'Requested mentorship' : 'Mentorship accepted',
            sentAt: r.createdAt,
            acceptedAt: r.updatedAt,
        }));

        res.json({ requests: data });
    } catch (error) {
        console.error('Error fetching mentorship requests:', error);
        res.status(500).json({ message: 'Server error' });
    }
}

export async function acceptMentorshipRequest(req, res) {
    if (!(req.session && req.session.isAlumni && req.session.alumniId)) {
        return res.status(401).json({ error: 'Alumni not authenticated' });
    }
    try {
        const alumniId = req.session.alumniId;
        if (!alumniId) return res.status(401).json({ message: 'Unauthorized' });

        const { id } = req.params;
        const request = await MentorshipRequest.findOne({ _id: id, alumniId });
        if (!request) return res.status(404).json({ message: 'Mentorship request not found' });

        if (request.status !== 'pending') return res.status(400).json({ message: 'Request is not pending' });

        request.status = 'accepted';
        await request.save();

        res.json({ message: 'Mentorship request accepted' });
    } catch (error) {
        console.error('Error accepting mentorship request:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

export async function rejectMentorshipRequest(req, res) {

    if (!(req.session && req.session.isAlumni && req.session.alumniId)) {
        return res.status(401).json({ error: 'Alumni not authenticated' });
    }

    try {

        const alumniId = req.session.alumniId;
        if (!alumniId) return res.status(401).json({ message: 'Unauthorized' });

        const { id } = req.params;
        const request = await MentorshipRequest.findOne({ _id: id, alumniId });
        if (!request) return res.status(404).json({ message: 'Mentorship request not found' });

        if (request.status !== 'pending') return res.status(400).json({ message: 'Request is not pending' });

        request.status = 'rejected';
        await request.save();

        res.json({ message: 'Mentorship request rejected' });
    } catch (error) {
        console.error('Error rejecting mentorship request:', error);
        res.status(500).json({ message: 'Server error' });
    }
};