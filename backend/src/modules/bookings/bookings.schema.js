import { z } from 'zod';
import { bookingTypes } from '../../data/seedData.js';

export const createBookingSchema = z.object({
  serviceType: z.enum(bookingTypes),
  serviceId: z.string().min(3),
  customer: z.object({
    fullName: z.string().min(2),
    email: z.string().email(),
    phone: z.string().min(8)
  }),
  travelDate: z.string().datetime(),
  guests: z.number().int().positive().max(20),
  notes: z.string().max(500).optional()
});

export const updateStatusSchema = z.object({
  status: z.enum(['pending', 'confirmed', 'cancelled'])
});
