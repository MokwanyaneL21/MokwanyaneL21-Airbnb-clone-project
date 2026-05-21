# Airbnb Clone — Backend API

Node.js + Express + MongoDB backend for the Airbnb clone capstone project.

---

## Setup

### 1. Install dependencies
```bash
npm install
```

### 2. Configure environment variables
Copy `.env.example` to `.env` and fill in your values:
```bash
cp .env.example .env
```

| Variable        | Description                          | Default                                      |
|-----------------|--------------------------------------|----------------------------------------------|
| `PORT`          | Port the server runs on              | `5000`                                       |
| `MONGO_URI`     | MongoDB connection string            | `mongodb://localhost:27017/airbnb-clone`     |
| `JWT_SECRET`    | Secret key for signing JWTs          | *(set a strong random string in production)* |
| `JWT_EXPIRES_IN`| JWT expiry duration                  | `7d`                                         |
| `NODE_ENV`      | Environment (`development`/`production`) | `development`                            |

### 3. Seed the database (optional)
```bash
node seed.js
```
To clear and re-seed:
```bash
node seed.js --clear
```

Test credentials after seeding:
- **Admin:** `admin@example.com` / `admin123`
- **Host:** `jane@example.com` / `password321`
- **User:** `john@example.com` / `password123`

### 4. Start the server
```bash
# Development (with nodemon auto-reload)
npm run dev

# Production
npm start
```

---

## Project Structure

```
airbnb-backend/
├── config/
│   └── db.js                  # MongoDB connection
├── controllers/
│   ├── authController.js      # Register, login, getMe
│   ├── accommodationController.js  # CRUD for listings
│   └── reservationController.js   # CRUD for reservations
├── middleware/
│   ├── auth.js                # JWT protect + authorize
│   └── errorHandler.js        # Global error handler
├── models/
│   ├── User.js                # User schema (bcrypt hashed passwords)
│   ├── Accommodation.js       # Listing schema
│   └── Reservation.js         # Booking schema
├── routes/
│   ├── auth.js
│   ├── accommodations.js
│   └── reservations.js
├── seed.js                    # Database seeder
├── server.js                  # App entry point
├── .env                       # Environment variables (not committed)
└── .env.example               # Environment template
```

---

## API Reference

All endpoints are prefixed with `/api`.

### Authentication

#### POST `/api/auth/register`
Create a new user account.

**Body:**
```json
{
  "username": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "user"
}
```

**Response `201`:**
```json
{
  "success": true,
  "token": "<jwt>",
  "user": { "id": "...", "username": "John Doe", "email": "...", "role": "user" }
}
```

---

#### POST `/api/auth/login`
Log in and receive a JWT.

**Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response `200`:**
```json
{
  "success": true,
  "token": "<jwt>",
  "user": { "id": "...", "username": "John Doe", "email": "...", "role": "user" }
}
```

---

#### GET `/api/auth/me` 🔒
Get currently authenticated user.

**Headers:** `Authorization: Bearer <token>`

---

### Accommodations

#### GET `/api/accommodations`
Get all listings. Filter by location with query string.

**Query params:** `?location=New York`

**Response `200`:**
```json
{ "success": true, "count": 3, "data": [ ... ] }
```

---

#### GET `/api/accommodations/:id`
Get a single listing by ID.

---

#### POST `/api/accommodations` 🔒
Create a new listing (requires login).

**Body:** All accommodation fields (see model).

---

#### PUT `/api/accommodations/:id` 🔒
Update a listing (requires login).

---

#### DELETE `/api/accommodations/:id` 🔒
Delete a listing (requires login).

---

### Reservations

#### GET `/api/reservations` 🔒
Get all reservations (admin view).

#### GET `/api/reservations/:id` 🔒
Get a single reservation.

#### POST `/api/reservations`
Create a booking (public — no login required).

**Body:**
```json
{
  "accommodationId": "...",
  "checkIn": "2024-08-01",
  "checkOut": "2024-08-08",
  "guests": 2,
  "guestName": "John Doe",
  "guestEmail": "john@example.com"
}
```

**Response `201`:**
```json
{
  "success": true,
  "data": {
    "totalNights": 7,
    "totalCost": 2390,
    ...
  }
}
```

#### DELETE `/api/reservations/:id` 🔒
Cancel a reservation.

---

## Error Responses

All errors return consistent JSON:
```json
{ "success": false, "message": "Descriptive error message" }
```

| Status | Meaning                    |
|--------|----------------------------|
| `400`  | Bad request / validation   |
| `401`  | Unauthorized / bad token   |
| `403`  | Forbidden / wrong role     |
| `404`  | Resource not found         |
| `500`  | Internal server error      |

---

## Security
- Passwords are hashed with **bcryptjs** (salt rounds: 10)
- JWTs are signed with **HS256** and expire after 7 days
- Password field is excluded from all queries by default (`select: false`)
- Protected routes require a valid `Authorization: Bearer <token>` header