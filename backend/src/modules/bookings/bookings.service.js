import { v4 as uuid } from 'uuid';
import { bookingsRepository } from './bookings.repository.js';
import { HttpError } from '../../utils/httpError.js';

function ensureFutureDate(travelDate) {
  const now = Date.now();
  const selected = new Date(travelDate).getTime();

  if (selected < now) {
    throw new HttpError(400, 'travelDate must be in the future.');
  }
}

export const bookingsService = {
  createBooking(payload) {
    ensureFutureDate(payload.travelDate);

    const booking = {
      id: `bk_${uuid()}`,
      ...payload,
      status: 'pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    return bookingsRepository.create(booking);
  },

  listBookings(filters) {
    return bookingsRepository.list(filters);
  },

  getBooking(id) {
    const booking = bookingsRepository.findById(id);
    if (!booking) {
      throw new HttpError(404, 'Booking not found.');
    }
    return booking;
  },

  updateStatus(id, status) {
    const booking = bookingsRepository.update(id, { status });

    if (!booking) {
      throw new HttpError(404, 'Booking not found.');
    }

    return booking;
  }
};
