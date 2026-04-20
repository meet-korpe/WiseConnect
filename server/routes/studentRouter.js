import express from 'express';
import { validateLogin, getStudentProfile, updateStudentProfile, getEvents, getActiveInternships, getMentorshipUpdates, getStudentProfileSummary, getUpcomingEvents, applyForInternship, getAllAlumni, getMyMentorshipRequests, getApprovedMentorships, postMentorshipRequest } from '../controller/studentController.js';

const router = express.Router();

router.post('/validateLogin', validateLogin);

router.get('/profile', getStudentProfile);

router.put('/update-profile', updateStudentProfile);

router.get('/get-events', getEvents);

router.get('/get-active-internships', getActiveInternships);

router.post('/apply-internship', applyForInternship);

router.get('/get-all-alumni', getAllAlumni);

router.post('/post-mentorship-request', postMentorshipRequest);

router.get('/my-mentorship-requests', getMyMentorshipRequests);

router.get('/get-approved-mentors', getApprovedMentorships);

router.get('/events/upcoming', getUpcomingEvents);

router.get('/mentorship-updates', getMentorshipUpdates);

router.get('/profile-summary', getStudentProfileSummary);


export default router;