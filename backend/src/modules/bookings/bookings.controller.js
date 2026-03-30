import { bookingsService } from './bookings.service.js';

export const bookingsController = {
  create(req, res, next) {
    try {
      const booking = bookingsService.createBooking(req.body);
      return res.status(201).json({ success: true, data: booking });
    } catch (error) {
      return next(error);
    }
  },

  list(req, res, next) {
    try {
      const bookingList = bookingsService.listBookings({
        serviceType: req.query.serviceType,
        status: req.query.status
      });

      return res.status(200).json({ success: true, data: bookingList });
    } catch (error) {
      return next(error);
    }
  },

  getById(req, res, next) {
    try {
      const booking = bookingsService.getBooking(req.params.bookingId);
      return res.status(200).json({ success: true, data: booking });
    } catch (error) {
      return next(error);
    }
  },

  updateStatus(req, res, next) {
    try {
      const booking = bookingsService.updateStatus(req.params.bookingId, req.body.status);
      return res.status(200).json({ success: true, data: booking });
    } catch (error) {
      return next(error);
    }
  }
};
