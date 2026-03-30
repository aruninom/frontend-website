# Brajbraham Backend Module

A production-style Node.js/Express backend module for Brajbraham booking workflows.

## Features
- REST APIs for bookings: darshan, transport, hotel, mandir, and path store.
- Validation using Zod.
- Layered architecture (routes → controller → service → repository).
- Security middleware (Helmet + CORS) and request logging (Morgan).
- Health endpoint for deployment checks.
- Unit tests using Node's built-in test runner.

## Project Structure
```
backend/
  src/
    app.js
    server.js
    config/
    middleware/
    modules/
      bookings/
      catalog/
    data/
    utils/
  test/
```

## Quick Start
1. Install backend dependencies:
   ```bash
   cd backend
   npm install
   ```
2. Create environment file:
   ```bash
   cp .env.example .env
   ```
3. Run development server:
   ```bash
   npm run dev
   ```

## API Endpoints
- `GET /health`
- `GET /api/catalog/services`
- `GET /api/catalog/services/:serviceType`
- `POST /api/bookings`
- `GET /api/bookings?serviceType=hotel&status=pending`
- `GET /api/bookings/:bookingId`
- `PATCH /api/bookings/:bookingId/status`

## Example `POST /api/bookings` Body
```json
{
  "serviceType": "hotel",
  "serviceId": "htl_001",
  "customer": {
    "fullName": "Radha Sharma",
    "email": "radha@example.com",
    "phone": "9876543210"
  },
  "travelDate": "2026-12-20T10:00:00.000Z",
  "guests": 2,
  "notes": "Early check-in if possible"
}
```
