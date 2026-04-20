import StudentData from "../models/StudentData.js";
import EventData from "../models/EventSchema.js";
import InternshipData from "../models/InternshipData.js";
import InternshipApplicationData from "../models/InternshipApplicationData.js";
import AlumniData from "../models/AlumniData.js";
import MentorshipRequest from "../models/MentorshipRequestData.js";

export async function validateLogin(req, res) {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ error: "Missing required fields" });
    }

    try {
        const student = await StudentData.findOne({ email });
        if (!student) {
            return res.status(401).json({ error: "Invalid credentials" });
        }

        if (password !== student.password) {
            return res.status(401).json({ error: "Invalid credentials" });
        }

        // Set session data after successful login
        req.session.studentId = student._id;
        req.session.isStudent = true;
        req.session.userType = "student";

        return res.status(200).json({ message: "Login successful" });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ error: "Server error" });
    }
}


// controllers/studentController.js
export async function getStudentProfile(req, res) {
    if (!(req.session && req.session.isStudent && req.session.studentId)) {
        return res.status(401).json({ error: "Student not authenticated" });
    }

    const studentId = req.session.studentId;

    try {
        const student = await StudentData.findById(studentId).select('-password');

        if (!student) {
            return res.status(404).json({ error: 'Student not found' });
        }

        res.json({
            success: true,
            student
        });
    } catch (error) {
        console.error('Error fetching student profile:', error);
        res.status(500).json({ error: 'Server error while fetching profile' });
    }
}

// controllers/studentController.js
export async function updateStudentProfile(req, res) {
    if (!(req.session && req.session.isStudent && req.session.studentId)) {
        return res.status(401).json({ error: "Student not authenticated" });
    }

    const studentId = req.session.studentId;
    const updateData = req.body;

    try {
        // Build update object
        const updates = {};

        // Personal info
        if (updateData.personal) {
            Object.keys(updateData.personal).forEach(key => {
                updates[key] = updateData.personal[key];
            });
        }

        // Academic info
        if (updateData.academic) {
            updates.academic = updateData.academic;
        }

        // Progress stats
        if (updateData.progress) {
            updates.progress = updateData.progress;
        }

        // Skills and projects
        if (updateData.skills) {
            updates.skills = updateData.skills;
        }
        if (updateData.projects) {
            updates.projects = updateData.projects;
        }

        // Mentorship
        if (updateData.mentorship) {
            updates.mentorship = updateData.mentorship;
        }

        // Social links
        if (updateData.social) {
            updates.social = updateData.social;
        }

        // Update profile completion status if not already set
        if (!updates.profileComplete) {
            updates.profileComplete = true;
        }

        const updatedStudent = await StudentData.findByIdAndUpdate(
            studentId,
            { $set: updates },
            { new: true, runValidators: true }
        ).select('-password');

        if (!updatedStudent) {
            return res.status(404).json({ error: 'Student not found' });
        }

        res.json({
            success: true,
            message: 'Profile updated successfully',
            student: updatedStudent
        });
    } catch (error) {
        console.error('Error updating student profile:', error);
        res.status(500).json({ error: 'Server error while updating profile' });
    }
}

// get events 
export const getEvents = async (req, res) => {
    if (!(req.session && req.session.isStudent && req.session.studentId)) {
        return res.status(401).json({ error: "Student not authenticated" });
    }

    try {
        const now = new Date(); // Current timestamp with time

        const events = await EventData.find({ startDate: { $gte: now } })
            .sort({ startDate: 1 });

        res.status(200).json({ events });
    } catch (error) {
        console.error('Get events error:', error);
        res.status(500).json({ message: 'Server error fetching events', error: error.message });
    }
};

// get upcoming events
export const getUpcomingEvents = async (req, res) => {

    if (!(req.session && req.session.isStudent && req.session.studentId)) {
        return res.status(401).json({ error: "Student not authenticated" });
    }
    try {
        const today = new Date();

        // Find events with eventDate >= today, sorted ascending
        const events = await EventData.find({ startDate: { $gte: today } })
            .sort({ startDate: 1 })
            .select('title startDate startTime')
            .lean();

        // Format date/time strings as necessary for frontend
        const formattedEvents = events.map(ev => ({
            id: ev._id,
            title: ev.title,
            date: ev.startDate.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
            time: ev.startTime || 'TBD',
        }));

        res.status(200).json({ events: formattedEvents });
    } catch (error) {
        console.error('Failed to fetch upcoming events', error);
        res.status(500).json({ message: 'Server error fetching events' });
    }

}

export const getMentorshipUpdates = async (req, res) => {

    if (!(req.session && req.session.isStudent && req.session.studentId)) {
        return res.status(401).json({ error: "Student not authenticated" });
    }
    try {
        const studentId = req.session.studentId; // Adjust based on your auth

        if (!studentId) {
            return res.status(401).json({ message: 'Unauthorized' });
        }

        // Fetch recent mentorship requests with statuses: accepted, rejected, cancelled
        const requests = await MentorshipRequest.find({
            studentId,
            status: { $in: ['accepted', 'rejected', 'cancelled'] }
        })
            .sort({ updatedAt: -1 })
            .limit(10)
            .lean();

        // Fetch related alumni details
        const alumniIds = requests.map(r => r.alumniId);
        const alumniList = await AlumniData.find({ _id: { $in: alumniIds } })
            .select('firstName lastName')
            .lean();

        // Map alumni info by id for quick lookup
        const alumniMap = {};
        alumniList.forEach(a => {
            const initials = a.firstName.charAt(0) + a.lastName.charAt(0);
            alumniMap[a._id.toString()] = { name: `${a.firstName} ${a.lastName}`, initials };
        });

        // Create update messages
        const updates = requests.map(req => {
            const alum = alumniMap[req.alumniId.toString()] || { name: 'Alumnus', initials: 'NA' };
            let message;
            switch (req.status) {
                case 'accepted':
                    message = `${alum.name} accepted your mentorship request`;
                    break;
                case 'rejected':
                    message = `${alum.name} rejected your mentorship request`;
                    break;
                case 'cancelled':
                    message = `Your mentorship request with ${alum.name} was cancelled`;
                    break;
                default:
                    message = `Mentorship request status updated with ${alum.name}`;
            }
            return {
                id: req._id,
                initials: alum.initials,
                message,
                date: req.updatedAt,
            };
        });

        res.status(200).json({ updates });
    } catch (error) {
        console.error('Failed to fetch mentorship updates', error);
        res.status(500).json({ message: 'Server error fetching mentorship updates' });
    }

}


// get active internships for students
export const getActiveInternships = async (req, res) => {
    if (!(req.session && req.session.isStudent && req.session.studentId)) {
        return res.status(401).json({ error: "Student not authenticated" });
    }
    try {
        const currentDate = new Date();
        const internships = await InternshipData.find({ applicationDeadline: { $gte: currentDate } }).sort({ applicationDeadline: 1 });
        res.status(200).json({ success: true, internships });
    }
    catch (error) {
        console.error('Get active internships error:', error);
        res.status(500).json({ message: 'Server error fetching active internships', error: error.message });
    }
}

// get all alumni
export async function getAllAlumni(req, res) {
    if (!(req.session && req.session.isStudent && req.session.studentId)) {
        return res.status(401).json({ error: "Student not authenticated" });
    }
    try {
        const alumniList = await AlumniData.find({}, {
            firstName: 1,
            lastName: 1,
            email: 1,
            phone: 1,
            academic: 1,
            professional: 1,
            mentorship: 1,
            links: 1
        });

        res.status(200).json(alumniList);
    } catch (error) {
        res.status(500).json({ message: 'Failed to fetch alumni', error });
    }
};

// post mentorship request
export async function postMentorshipRequest(req, res) {

    try {
        if (!(req.session && req.session.isStudent && req.session.studentId)) {
            return res.status(401).json({ error: "Student not authenticated" });
        }
        const studentId = req.session.studentId; // Adjust based on your auth system, e.g., JWT token decoded user ID
        const { alumniId } = req.body;

        // Basic validation
        if (!studentId) {
            return res.status(401).json({ message: 'Unauthorized: Please log in.' });
        }
        if (!alumniId || !alumniId.match(/^[0-9a-fA-F]{24}$/))
            return res.status(400).json({ message: 'Invalid alumni ID.' });

        // Check for existing pending request
        const existing = await MentorshipRequest.findOne({
            studentId,
            alumniId,
            status: 'pending'
        });
        if (existing) {
            return res.status(409).json({ message: 'A pending request already exists.' });
        }

        // Create new mentorship request
        const newRequest = new MentorshipRequest({
            studentId,
            alumniId,
        });
        await newRequest.save();

        res.status(201).json({ message: 'Mentorship request sent successfully.' });
    } catch (err) {
        console.error('Error in mentoring request controller:', err);
        res.status(500).json({ message: 'Server error' });
    }
}

// my requested mentorship
export async function getMyMentorshipRequests(req, res) {
    try {
        if (!(req.session && req.session.isStudent && req.session.studentId)) {
            return res.status(401).json({ error: "Student not authenticated" });
        }
        const studentId = req.session.studentId; // Adjust depending on your auth method
        if (!studentId) {
            return res.status(401).json({ message: 'Unauthorized' });
        }

        // Find all mentorship requests by this student (you can filter by statuses if needed)
        const requests = await MentorshipRequest.find({
            studentId,
            status: { $in: ['pending', 'accepted'] },
        }).select('alumniId');

        const alumniIds = requests.map(req => req.alumniId.toString());

        res.status(200).json({ requests: alumniIds });
    } catch (error) {
        console.error('Failed to fetch mentorship requests:', error);
        res.status(500).json({ message: 'Server error' });
    }

}

// get approved mentorships
export async function getApprovedMentorships(req, res) {
    try {
        const studentId = req.session.studentId; // Adjust if using JWT or other auth

        if (!studentId) {
            return res.status(401).json({ message: 'Unauthorized' });
        }

        // Find mentorship requests by this student with status "accepted"
        const acceptedRequests = await MentorshipRequest.find({
            studentId,
            status: 'accepted',
        }).select('alumniId');

        const alumniIds = acceptedRequests.map(req => req.alumniId);

        // Fetch alumni details for those IDs
        const mentors = await AlumniData.find({
            _id: { $in: alumniIds },
        }).select('firstName lastName professional academic');

        // Transform data to required format with initials, name, title, and since
        const formattedMentors = mentors.map(m => {
            const name = `${m.firstName} ${m.lastName}`;
            const initials = `${m.firstName.charAt(0)}${m.lastName.charAt(0)}`;
            const title = m.professional?.currentRole
                ? `${m.professional.currentRole} at ${m.professional.company || 'N/A'}`
                : 'N/A';

            const matchedRequest = acceptedRequests.find(req => req.alumniId.toString() === m._id.toString());
            const since = matchedRequest && matchedRequest.createdAt
                ? matchedRequest.createdAt.toLocaleDateString('en-US', { year: 'numeric', month: 'long' })
                : 'N/A';

            return {
                id: m._id.toString(),
                name,
                initials,
                title,
                since,
            };
        });


        res.status(200).json({ mentors: formattedMentors });
    } catch (error) {
        console.error('Error fetching approved mentors:', error);
        res.status(500).json({ message: 'Server error' });
    }
}

// apply for an internship
export const applyForInternship = async (req, res) => {
    try {
        if (!(req.session && req.session.isStudent && req.session.studentId)) {
            return res.status(401).json({ error: "Student not authenticated" });
        }
        const studentId = req.session.studentId;
        const { internshipId } = req.body;

        if (!internshipId) {
            return res.status(400).json({ error: "InternshipId is required" });
        }

        // Fetch internship and check deadline
        const internship = await InternshipData.findById(internshipId);
        if (!internship) {
            return res.status(404).json({ error: "Internship not found" });
        }

        if (internship.applicationDeadline && new Date(internship.applicationDeadline) < new Date()) {
            return res.status(400).json({ error: "Application deadline has passed for this internship" });
        }

        // Check if already applied
        const existingApplication = await InternshipApplicationData.findOne({ internshipId, studentId });
        if (existingApplication) {
            return res.status(200).json({ error: "You have already applied to this internship" });
        }

        // Create application entry
        const application = new InternshipApplicationData({
            internshipId,
            studentId,
            status: 'pending',
            appliedAt: new Date(),
        });

        await application.save();

        res.status(201).json({ success: true, message: "Application submitted successfully" });
    } catch (error) {
        console.error('Error applying for internship:', error);
        res.status(500).json({ success: false, message: "Server error while applying", error: error.message });
    }
};


// get student profile summary
export async function getStudentProfileSummary(req, res) {
    if (!(req.session && req.session.isStudent && req.session.studentId)) {
        return res.status(401).json({ error: "Student not authenticated" });
    }
    try {
        const studentId = req.session.studentId; // Adjust per your auth system

        if (!studentId) {
            return res.status(401).json({ message: "Unauthorized" });
        }

        // Fetch student basic info
        const student = await StudentData.findById(studentId).select("firstName lastName");
        if (!student) {
            return res.status(404).json({ message: "Student not found" });
        }

        const name = `${student.firstName} ${student.lastName}`;

        // Count Alumni Connections - number of unique alumni this student has approved mentorship with
        const acceptedRequests = await MentorshipRequest.find({
            studentId,
            status: "accepted",
        }).select("alumniId");

        const uniqueAlumniIds = [...new Set(acceptedRequests.map((r) => r.alumniId.toString()))];
        const alumniConnections = uniqueAlumniIds.length;

        // Active Mentors = count of accepted mentorship requests
        const activeMentors = alumniConnections;

        // Count applications sent by student (replace model & query as per your app)
        const applicationsSent = await InternshipApplicationData.countDocuments({ studentId });

        res.status(200).json({
            name,
            alumniConnections,
            activeMentors,
            applicationsSent,
        });
    } catch (error) {
        console.error("Failed to get profile summary:", error);
        res.status(500).json({ message: "Server error" });
    }
}

