import express from 'express';
import { validateLogin, getFacultyProfile, addExperience, updateAdminRole, updateSkills, updateLinks, addBulkStudents, createEvent, getEvents, updateEvent, deleteEvent, addBulkAlumni, getAllInternships, getApplicantsForInternship, approveInternshipApplicant, rejectInternshipApplicant, getAllAlumni } from '../controller/facultyController.js';


const router = express.Router();

router.post('/validateLogin', validateLogin);

router.get('/profile/:id', getFacultyProfile);

router.post('/post-experience', addExperience);

router.post('/update-admin-role', updateAdminRole);

router.post('/update-skills', updateSkills);

router.post('/update-links', updateLinks);

router.post('/students/bulk-add', addBulkStudents);

router.post('/post-events', createEvent);

router.get('/get-events', getEvents);

router.put('/update-event/:id', updateEvent)

router.delete('/delete-event/:id', deleteEvent);

router.post('/alumni/bulk-add', addBulkAlumni);

router.get('/get-all-internships', getAllInternships);

router.get('/internship/:internshipId/applicants', getApplicantsForInternship);

// Route to approve student application
router.post('/internship/approve', approveInternshipApplicant);

// Route to reject student application
router.post('/internship/reject', rejectInternshipApplicant);

router.get('/get-all-alumni', getAllAlumni);

export default router;