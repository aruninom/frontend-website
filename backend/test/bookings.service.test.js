import test from 'node:test';
import assert from 'node:assert/strict';
import { bookingsService } from '../src/modules/bookings/bookings.service.js';

const futureDate = new Date(Date.now() + 86_400_000).toISOString();

test('createBooking should create booking with pending status', () => {
  const booking = bookingsService.createBooking({
    serviceType: 'hotel',
    serviceId: 'htl_001',
    customer: {
      fullName: 'Test User',
      email: 'test@example.com',
      phone: '9876543210'
    },
    travelDate: futureDate,
    guests: 2
  });

  assert.equal(booking.status, 'pending');
  assert.ok(booking.id.startsWith('bk_'));
});

test('updateStatus should update status to confirmed', () => {
  const booking = bookingsService.createBooking({
    serviceType: 'darshan',
    serviceId: 'drs_002',
    customer: {
      fullName: 'Status User',
      email: 'status@example.com',
      phone: '9999999999'
    },
    travelDate: futureDate,
    guests: 1
  });

  const updated = bookingsService.updateStatus(booking.id, 'confirmed');
  assert.equal(updated.status, 'confirmed');
});
