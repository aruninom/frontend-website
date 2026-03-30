const bookings = new Map();

export const bookingsRepository = {
  create(booking) {
    bookings.set(booking.id, booking);
    return booking;
  },

  findById(id) {
    return bookings.get(id) || null;
  },

  list(filters = {}) {
    const allBookings = Array.from(bookings.values());

    return allBookings.filter((booking) => {
      if (filters.serviceType && booking.serviceType !== filters.serviceType) return false;
      if (filters.status && booking.status !== filters.status) return false;
      return true;
    });
  },

  update(id, payload) {
    const existing = bookings.get(id);
    if (!existing) return null;

    const updated = { ...existing, ...payload, updatedAt: new Date().toISOString() };
    bookings.set(id, updated);
    return updated;
  }
};
