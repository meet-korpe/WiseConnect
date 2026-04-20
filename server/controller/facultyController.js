import FacultyData from "../models/FacultyData.js"
import StudentData from "../models/StudentData.js"
import EventData from "../models/EventSchema.js";
import AlumniData from "../models/AlumniData.js";
import InternshipData from "../models/InternshipData.js";
import InternshipApplicationData from "../models/InternshipApplicationData.js";

import { sendStudentEmail, sendAlumniEmail, sendAlumniEventRegistrationEmail } from '../utility/email.js';

export async function validateLogin(req, res) {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  try {
    const faculty = await FacultyData.findOne({ email });
    if (!faculty) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    if (password !== faculty.password) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    // Set session data after successful login
    req.session.facultyId = faculty._id;
    req.session.isFaculty = true;
    req.session.userType = "faculty";

    return res.status(200).json({ message: "Login successful" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Server error" });
  }
}

export async function getFacultyProfile(req, res) {
  try {
    const facultyId = req.session?.facultyId;
    const faculty = await FacultyData.findById(facultyId).lean();
    if (!faculty) {
      return res.status(404).json({ error: 'Faculty not found' });
    }
    res.json(faculty);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error fetching profile' });
  }
}

// If updating the whole experience array:
export async function addExperience(req, res) {
  try {
    const facultyId = req.session?.facultyId || req.body.facultyId;
    const experience = req.body.experience || req.body.experiences; // supports array or single
    if (!facultyId) {
      return res.status(400).json({ error: 'facultyId missing' });
    }
    if (!experience) {
      return res.status(400).json({ error: 'experience payload missing' });
    }
    const result = await FacultyData.findByIdAndUpdate(
      facultyId,
      Array.isArray(experience)
        ? { $set: { experience } }    // replace all
        : { $push: { experience } },  // add one
      { new: true }
    );
    if (!result) {
      return res.status(404).json({ error: 'Faculty not found' });
    }
    res.json({
      message: 'Experience updated',
      experience: result.experience
    });
  } catch (err) {
    console.error('Add experience error:', err);
    res.status(500).json({ error: err.message || 'Server error' });
  }
}

export async function updateAdminRole(req, res) {
  try {
    // Get facultyId from session (recommended) or from req.body for testing
    const facultyId = req.session?.facultyId || req.body.facultyId;
    const adminRole = req.body.adminRole; // { roleTitle, roleDept, roleFocus, roleSummary }

    if (!facultyId || !adminRole) {
      return res.status(400).json({ error: 'facultyId and adminRole data are required' });
    }

    // Optional: Validate each field in adminRole
    // For example: if (!adminRole.roleTitle) return res.status(400).json({error:'roleTitle required'})

    const result = await FacultyData.findByIdAndUpdate(
      facultyId,
      { $set: { adminRole: adminRole } },
      { new: true }
    );

    if (!result) {
      return res.status(404).json({ error: 'Faculty not found' });
    }

    res.json({
      message: 'Administrative Role updated successfully',
      adminRole: result.adminRole
    });
  } catch (err) {
    console.error('Update admin role error:', err);
    res.status(500).json({ error: err.message || 'Server error' });
  }
}

export async function updateSkills(req, res) {
  try {
    const facultyId = req.session?.facultyId;
    const skills = req.body.skills;

    if (!facultyId) {
      return res.status(401).json({ error: 'Not authenticated' });
    }

    if (!Array.isArray(skills) || skills.length === 0) {
      return res.status(400).json({ error: 'Skills array required and cannot be empty' });
    }

    // Optional: clean up or validate skills here

    const updatedFaculty = await FacultyData.findByIdAndUpdate(
      facultyId,
      { $set: { skills: skills } },
      { new: true }
    );

    if (!updatedFaculty) {
      return res.status(404).json({ error: 'Faculty not found' });
    }

    res.json({ message: 'Skills updated successfully', skills: updatedFaculty.skills });

  } catch (error) {
    console.error('Error updating skills:', error);
    res.status(500).json({ error: 'Server error' });
  }
}

export async function updateLinks(req, res) {
  try {
    const facultyId = req.session?.facultyId;
    const links = req.body.links;

    if (!facultyId) {
      return res.status(401).json({ error: 'Not authenticated' });
    }

    if (!links) {
      return res.status(400).json({ error: 'Links data is required' });
    }

    // Optional: Validate link formats if needed (e.g., URL validation)

    const updatedFaculty = await FacultyData
      .findByIdAndUpdate(
        facultyId,
        { $set: { links: links } },
        { new: true }
      );

    if (!updatedFaculty) {
      return res.status(404).json({ error: 'Faculty not found' });
    }

    res.json({ message: 'Links updated successfully', links: updatedFaculty.links });

  } catch (error) {
    console.error('Error updating links:', error);
    res.status(500).json({ error: 'Server error' });
  }
}

function splitName(fullName) {
  const parts = fullName.trim().split(' ');
  const firstName = parts.shift() || '';
  const lastName = parts.join(' ') || '';
  return { firstName, lastName };
}

export async function addBulkStudents(req, res) {

  if (!(req.session && req.session.isFaculty && req.session.facultyId)) {
    return res.status(401).json({ error: "Admin not authenticated" });
  }
  const facultyId = req.session.facultyId;
  const studentList = req.body; // Expecting [{ name, email, phone }, ...]

  if (!Array.isArray(studentList) || studentList.length === 0) {
    return res.status(400).json({ error: 'No student data provided' });
  }

  try {
    const studentDocs = [];

    for (const item of studentList) {
      if (!item.name || !item.email || !item.phone) {
        return res.status(400).json({ error: 'Missing required fields in one or more records' });
      }

      const { firstName, lastName } = splitName(item.name);

      studentDocs.push({
        firstName,
        lastName,
        email: item.email.toLowerCase(),
        phone: item.phone,
        password: item.phone, // hashed preferred
        profileComplete: false,

        // Initialize nested schemas with empty/default values
        academic: {
          year: '',
          major: '',
          minor: '',
          grad: '',
          hs: '',
          hsGpa: ''
        },
        progress: {
          gpa: '',
          completed: '',
          required: '',
          progress: ''
        },
        mentorship: {
          goals: '',
          areas: ''
        },
        social: {
          linkedin: '',
          github: '',
          portfolio: '',
          twitter: ''
        },
        skills: [],
        projects: [],
        addedBy: facultyId
      });
    }

    // Insert many, skip duplicates (use ordered: false)
    const inserted = await StudentData.insertMany(studentDocs, { ordered: false });

    inserted.forEach(student => {
      sendStudentEmail(student.email, student.firstName, student.phone)
        .catch(err => console.error(`Mail error for ${student.email}:`, err));
    });

    res.json({
      message: `Successfully added ${inserted.length} student records.`,
      count: inserted.length,
    });
  } catch (error) {
    if (error.code === 11000) {
      // Duplicate key error (email/phone must be unique)
      return res.status(409).json({ error: 'One or more emails/phones already exist.' });
    }
    console.error('Error bulk adding students:', error);
    res.status(500).json({ error: 'Server error while adding students.' });
  }
}

// Create new event
export const createEvent = async (req, res) => {
  if (!(req.session && req.session.isFaculty && req.session.facultyId)) {
    return res.status(401).json({ error: "Faculty not authenticated" });
  }

  try {
    const {
      title,
      category,
      description,
      additionalInfo,
      startDate,
      endDate,
      startTime,
      endTime,
      locationType,
      venue,
      organizer,
      audience,
      contactEmail,
      status,
      alumni // Extract the alumni array here
    } = req.body;
    const audienceValue = ['Students', 'Alumni', 'Faculty', 'Public', 'Mixed'].includes(audience) ? audience : 'Students';

    if (!title || !category || !locationType || !startDate || !startTime || !organizer) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const createdBy = req.session.facultyId;

    const event = new EventData({
      title,
      category,
      description,
      additionalInfo,
      startDate,
      endDate,
      startTime,
      endTime,
      locationType,
      venue,
      organizer,
      audience: audienceValue,
      contactEmail,
      status: status || 'Approved',
      createdBy,
      lastModifiedBy: createdBy,
      alumni: Array.isArray(alumni) ? alumni : [], // Save alumni array or empty array
    });

    const savedEvent = await event.save();
    if (Array.isArray(alumni) && alumni.length > 0) {
      // Fetch alumni details
      const alumniDetails = await AlumniData.find({ _id: { $in: alumni } }).select('email firstName password').lean();
      alumniDetails.forEach(({ email, firstName }) => {
        sendAlumniEventRegistrationEmail(email, firstName, {
          title: savedEvent.title,
          startDate: savedEvent.startDate,
          startTime: savedEvent.startTime,
          endTime: savedEvent.endTime,
          venue: savedEvent.venue,
          organizer: savedEvent.organizer,
        }).catch(err => console.error(err));
      });

    }
    res.status(201).json({ message: 'Event created successfully', event: savedEvent });

  } catch (error) {
    console.error('Create event error:', error);
    res.status(500).json({ message: 'Server error creating event', error: error.message });
  }
};


// Update existing event by ID
export const updateEvent = async (req, res) => {
  if (!(req.session && req.session.isFaculty && req.session.facultyId)) {
    return res.status(401).json({ error: "Faculty not authenticated" });
  }
  try {
    const eventId = req.params.id;
    const updateData = req.body;
    const userId = req.session.facultyId;

    // Validation on required fields can be added here if needed

    const event = await EventData.findOne({ _id: eventId, createdBy: userId });
    if (!event) {
      return res.status(404).json({ message: 'Event not found or access denied' });
    }

    Object.assign(event, updateData);
    event.lastModifiedBy = userId;
    const updatedEvent = await event.save();

    res.status(200).json({ message: 'Event updated successfully', event: updatedEvent });

  } catch (error) {
    console.error('Update event error:', error);
    res.status(500).json({ message: 'Server error updating event', error: error.message });
  }
};

// Get all events for authenticated faculty
export const getEvents = async (req, res) => {
  if (!(req.session && req.session.isFaculty && req.session.facultyId)) {
    return res.status(401).json({ error: "Faculty not authenticated" });
  }

  try {
    const userId = req.session.facultyId;
    const events = await EventData.find().sort({ startDate: 1 });
    res.status(200).json({ events });
  } catch (error) {
    console.error('Get events error:', error);
    res.status(500).json({ message: 'Server error fetching events', error: error.message });
  }
};

// Delete event by ID
export const deleteEvent = async (req, res) => {
  if (!(req.session && req.session.isFaculty && req.session.facultyId)) {
    return res.status(401).json({ error: "Faculty not authenticated" });
  }

  try {
    const eventId = req.params.id;
    const userId = req.session.facultyId;

    const event = await EventData.findOne({ _id: eventId, createdBy: userId });
    if (!event) {
      return res.status(404).json({ message: 'Event not found or access denied' });
    }

    await EventData.deleteOne({ _id: eventId });
    res.status(200).json({ message: 'Event deleted successfully' });
  } catch (error) {
    console.error('Delete event error:', error);
    res.status(500).json({ message: 'Server error deleting event', error: error.message });
  }
};


export async function addBulkAlumni(req, res) {
  if (!(req.session && req.session.isFaculty && req.session.facultyId)) {
    return res.status(401).json({ error: "Admin not authenticated" });
  }

  const facultyId = req.session.facultyId;
  const alumniList = req.body; // Expecting [{ name, email, phone }, ...]

  if (!Array.isArray(alumniList) || alumniList.length === 0) {
    return res.status(400).json({ error: "No alumni data provided" });
  }

  try {
    const alumniDocs = [];

    for (const item of alumniList) {
      if (!item.name || !item.email || !item.phone) {
        return res.status(400).json({ error: "Missing required fields in one or more records" });
      }

      const { firstName, lastName } = splitName(item.name);

      alumniDocs.push({
        firstName,
        lastName,
        email: item.email.toLowerCase(),
        phone: item.phone,
        password: item.phone, // Hash the password in production!
        profileComplete: false,

        academic: {
          graduationYear: "",
          degree: "",
          minor: "",
          university: "",
          gpa: ""
        },

        professional: {
          currentRole: "",
          company: "",
          location: "",
          yearsOfExperience: "",
          industry: ""
        },

        experience: [],
        skills: {
          programming: [],
          technical: [],
          soft: []
        },
        projects: [],
        mentorship: {
          status: "",
          menteesCount: 0,
          specialties: []
        },
        links: {
          linkedin: "",
          github: "",
          portfolio: "",
          twitter: ""
        },
        addedBy: facultyId
      });
    }

    // Insert many, skip duplicates (duplicates = email conflict)
    const inserted = await AlumniData.insertMany(alumniDocs, { ordered: false });

    inserted.forEach(alumni => {
      sendAlumniEmail(alumni.email, alumni.firstName, alumni.phone)
        .catch(err => console.error(`Mail error for ${alumni.email}:`, err));
    });

    res.json({
      message: `Successfully added ${inserted.length} alumni records.`,
      count: inserted.length,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ error: "One or more emails/phones already exist." });
    }
    console.error("Error bulk adding alumni:", error);
    res.status(500).json({ error: "Server error while adding alumni." });
  }
}

// get all intership
export const getAllInternships = async (req, res) => {
  try {
    if (!(req.session && req.session.isFaculty && req.session.facultyId)) {
      return res.status(401).json({ error: "Faculty not authenticated" });
    }
    const internships = await InternshipData.find({}).sort({ createdAt: -1 });
    res.status(200).json({ success: true, internships });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error fetching internships", error: error.message });
  }
};

// get applicants for a specific internship
export const getApplicantsForInternship = async (req, res) => {
  try {
    if (!(req.session && req.session.isFaculty && req.session.facultyId)) {
      return res.status(401).json({ error: 'Faculty not authenticated' });
    }
    const internshipId = req.params.internshipId;
    const facultyId = req.session.facultyId;

    // Find all applications and populate student info
    const applications = await InternshipApplicationData
      .find({ internshipId })
      .populate({
        path: 'studentId',
        select: 'firstName lastName email phone academic addedBy'
      });

    // Filter: studentId.addedBy matches logged-in faculty
    const applicants = applications
      .filter(app =>
        app.studentId && app.studentId.addedBy &&
        app.studentId.addedBy.toString() === facultyId.toString()
      )
      .map(({ studentId: studentData, status, appliedAt }) => ({
        _id: studentData._id,
        name: studentData.firstName + ' ' + studentData.lastName,
        email: studentData.email,
        phone: studentData.phone,
        year: studentData.academic?.year || 'N/A',
        status,
        appliedAt,
      }));

    return res.status(200).json({ success: true, applicants });
  } catch (err) {
    console.error('Error fetching internship applicants:', err);
    return res.status(500).json({ success: false, message: 'Server error fetching applicants', error: err.message });
  }
};

// approve internship applicant
export const approveInternshipApplicant = async (req, res) => {
  try {
    if (!(req.session && req.session.isFaculty && req.session.facultyId)) {
      return res.status(401).json({ error: 'Faculty not authenticated' });
    }
    const { internshipId, studentId } = req.body;

    const application = await InternshipApplicationData.findOne({ internshipId, studentId });

    if (!application) {
      return res.status(404).json({ error: 'Application not found.' });
    }

    if (application.status === 'approved') {
      return res.status(400).json({ error: 'Application already approved.' });
    }

    application.status = 'approved';
    await application.save();

    res.status(200).json({ success: true, message: 'Student application approved.' });
  } catch (error) {
    console.error('Error approving application:', error);
    res.status(500).json({ success: false, message: 'Server error approving application.', error: error.message });
  }
};

// reject internship applicant
export const rejectInternshipApplicant = async (req, res) => {
  try {
    if (!(req.session && req.session.isFaculty && req.session.facultyId)) {
      return res.status(401).json({ error: 'Faculty not authenticated' });
    }
    const { internshipId, studentId } = req.body;

    const application = await InternshipApplicationData.findOne({ internshipId, studentId });

    if (!application) {
      return res.status(404).json({ error: 'Application not found.' });
    }

    if (application.status === 'rejected') {
      return res.status(400).json({ error: 'Application already rejected.' });
    }

    application.status = 'rejected';
    await application.save();

    res.status(200).json({ success: true, message: 'Student application rejected.' });
  } catch (error) {
    console.error('Error rejecting application:', error);
    res.status(500).json({ success: false, message: 'Server error rejecting application.', error: error.message });
  }
};

export async function getAllAlumni(req, res) {
  if (!(req.session && req.session.isFaculty && req.session.facultyId)) {
    return res.status(401).json({ error: "Faculty not authenticated" });
  }
  try {
    const alumni = await AlumniData.find({}, 'firstName lastName _id').lean();
    res.status(200).json({ alumni });
  }
  catch (error) {
    console.error('Error fetching alumni:', error);
    res.status(500).json({ error: 'Server error fetching alumni' });
  }
}
