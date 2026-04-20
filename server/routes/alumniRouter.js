import express from 'express';
import { validateLogin, getAlumniProfile, updateAlumniProfile, createInternship, getInternships, acceptMentorshipRequest, rejectMentorshipRequest, updateInternship, getAllMentorshipData, getUpcomingAlumniEvents, getMentorshipRequests, getDashboardSummary, getApprovedApplicants, getInvitedAlumniEvents } from '../controller/alumniController.js';
import { get } from 'mongoose';

const router = express.Router();

router.post('/validateLogin', validateLogin);

router.get('/getProfile', getAlumniProfile );

router.put('/update-profile', updateAlumniProfile)

router.post('/create-internships', createInternship);

router.get('/get-internships', getInternships);

router.put('/update-internship/:id', updateInternship);

router.get('/internship/:internshipId/approved-applicants', getApprovedApplicants);

router.get('/get-invited-events', getInvitedAlumniEvents)

router.get('/dashboard-summary', getDashboardSummary)

router.get('/mentorship-requests', getMentorshipRequests)

router.get('/upcoming-events', getUpcomingAlumniEvents)

router.get('/all-mentorship-requests', getAllMentorshipData);

router.post('/mentorship-requests-action/:id/accept', acceptMentorshipRequest);

router.post('/mentorship-requests-action/:id/reject', rejectMentorshipRequest);

export default router;