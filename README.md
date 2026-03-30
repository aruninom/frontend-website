# Braj Brahman (Frontend + Backend)

## What's inside
- Modern frontend built with React + Vite + Tailwind.
- Booking-ready UI for homepage, hotels, paths store, darshan, mandir, and transport.
- New dedicated backend module (`/backend`) with booking APIs and catalog APIs.

## Frontend Run
```bash
npm install
npm run dev
```

## Backend Run
```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

## Backend API Coverage
- `GET /health`
- `GET /api/catalog/services`
- `GET /api/catalog/services/:serviceType`
- `POST /api/bookings`
- `GET /api/bookings`
- `GET /api/bookings/:bookingId`
- `PATCH /api/bookings/:bookingId/status`
