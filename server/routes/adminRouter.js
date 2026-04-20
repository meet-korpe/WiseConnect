import express from 'express';
import { validateLogin,addBulkFaculty, listStudents, listFaculties, listAlumni, getAllInternships } from '../controller/adminController.js';


const router = express.Router();

// adminRouter.js
router.post('/validateLogin', validateLogin);

router.post('/faculty/bulk-add', addBulkFaculty);

router.get('/fetch-all-students', listStudents);
router.get('/fetch-all-faculty', listFaculties);
router.get('/fetch-all-alumni', listAlumni);

router.get('/get-all-internships', getAllInternships);

export default router;