import AdminData from "../models/AdminData.js";
import FacultyData from "../models/FacultyData.js"
import StudentData from "../models/StudentData.js";
import InternshipData from "../models/InternshipData.js"
import AlumniData from "../models/AlumniData.js";
import { sendFacultyEmail } from '../utility/email.js';
import bcrypt from 'bcrypt';

export async function validateLogin(req, res) {
  const { email, password, adminKey } = req.body;

  if (!email || !password || !adminKey) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  try {
    const admin = await AdminData.findOne({ email });
    if (!admin) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    if (password !== admin.password) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    if (admin.adminKey !== adminKey) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    // Set session data after successful login
    req.session.adminId = admin._id;
    req.session.isAdmin = true;
    req.session.userType = "admin";

    return res.status(200).json({ message: "Login successful" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Server error" });
  }
}

function splitName(fullName) {
  const parts = fullName.trim().split(' ');
  const firstName = parts.shift() || '';
  const lastName = parts.join(' ') || '';
  return { firstName, lastName };
}


export async function addBulkFaculty(req, res) {

  if (!(req.session && req.session.isAdmin && req.session.adminId)) {
    return res.status(401).json({ error: "Admin not authenticated" });
  }
  const adminId = req.session.adminId;
  const facultyList = req.body; // Expecting [{ name, email, phone }, ...]

  if (!Array.isArray(facultyList) || facultyList.length === 0) {
    return res.status(400).json({ error: 'No faculty data provided' });
  }

  try {
    const facultyDocs = [];

    for (const item of facultyList) {
      if (!item.name || !item.email || !item.phone) {
        return res.status(400).json({ error: 'Missing required fields in one or more records' });
      }

      const { firstName, lastName } = splitName(item.name);

      facultyDocs.push({
        firstName,
        lastName,
        email: item.email.toLowerCase(),
        phone: item.phone,
        password: item.phone, // hashed preferred
        profileComplete: false,
        mentorship: {
          currentMentees: 0,
          totalInterns: 0,
          mentorRating: 0,
          successRate: ''
        },
        links: {
          linkedin: '',
          github: '',
          researchProfile: '',
          website: ''
        },
        experience: [],
        adminRole: {
          roleTitle: '',
          roleDept: '',
          roleFocus: '',
          roleSummary: '',
          keyFunctions: []
        },
        skills: [],
        addedBy: adminId
      });

    }
    // Insert many, skip duplicates (use ordered: false)
    const inserted = await FacultyData.insertMany(facultyDocs, { ordered: false });

    inserted.forEach(faculty => {
      sendFacultyEmail(faculty.email, faculty.firstName, faculty.phone)
        .catch(err => console.error(`Mail error for ${faculty.email}:`, err));
    });

    res.json({
      message: `Successfully added ${inserted.length} faculty records.`,
      count: inserted.length,
    });
  } catch (error) {
    if (error.code === 11000) {
      // Duplicate key error (email must be unique)
      return res.status(409).json({ error: 'One or more emails/contact already exist.' });
    }
    console.error('Error bulk adding faculty:', error);
    res.status(500).json({ error: 'Server error while adding faculty.' });
  }
}

export async function listStudents(req, res) {
  try {
    if (!(req.session && req.session.isAdmin && req.session.adminId)) {
      return res.status(401).json({ error: "Admin not authenticated" });
    }
    const students = await StudentData.find({}).lean();
    return res.json(students);
  } catch (error) {
    console.error('Error listing students:', error);
    return res.status(500).json({ error: 'Server error while listing students.' });
  }
}

export async function listFaculties(req, res) {
  try {
    if (!(req.session && req.session.isAdmin && req.session.adminId)) {
      return res.status(401).json({ error: "Admin not authenticated" });
    }
    const faculties = await FacultyData.find({}).lean();
    return res.json(faculties);
  } catch (error) {
    console.error('Error listing faculties:', error);
    return res.status(500).json({ error: 'Server error while listing faculties.' });
  }
}

export async function listAlumni(req, res) {
  try {
    if (!(req.session && req.session.isAdmin && req.session.adminId)) {
      return res.status(401).json({ error: "Admin not authenticated" });
    }
    const alumni = await AlumniData.find({}).lean();
    return res.json(alumni);
  } catch (error) {
    console.error('Error listing alumni:', error);
    return res.status(500).json({ error: 'Server error while listing alumni.' });
  }
}

export async function getAllInternships(req, res)
{
  try{
    const internships = await InternshipData.find({}).lean()
    return res.json(internships)
  }
  catch(e)
  {
    return res.status(500).json({ error: 'Server error.' });
  }
}