import express from 'express';
import * as event from '../controllers/eventController.js';
import authMiddleware  from '../middleware/authMiddleware.js';
import { eventPicture } from '../middleware/uploads.js';

const router = express.Router();

router.get('/', event.getEvents);
router.post('/', authMiddleware, eventPicture.single('image'), event.createEvent);
router.post('/:id/register', authMiddleware, event.registerToEvent);
router.put('/:id', authMiddleware, event.updateEvent);

export default router;