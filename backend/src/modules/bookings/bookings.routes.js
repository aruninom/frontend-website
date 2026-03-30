import { Router } from 'express';
import { bookingsController } from './bookings.controller.js';
import { validateBody } from '../../middleware/validate.js';
import { createBookingSchema, updateStatusSchema } from './bookings.schema.js';

const router = Router();

router.post('/', validateBody(createBookingSchema), bookingsController.create);
router.get('/', bookingsController.list);
router.get('/:bookingId', bookingsController.getById);
router.patch('/:bookingId/status', validateBody(updateStatusSchema), bookingsController.updateStatus);

export default router;
