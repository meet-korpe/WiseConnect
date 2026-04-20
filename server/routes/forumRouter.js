import express from 'express';
import { getForumHistory } from '../controller/forumController.js';

const router = express.Router();

router.get('/history', getForumHistory);

export default router;


