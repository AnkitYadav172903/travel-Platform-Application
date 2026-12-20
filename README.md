# Travel Booking Platform

A hotel booking application with a React frontend and an Express, Node.js, and MongoDB backend. The API supports user registration and login, hotel listings, authenticated bookings, admin management, image uploads through Cloudinary, and Razorpay payment orders and verification.

## Project structure

```text
.
├── backend/
│   ├── config/         # MongoDB and Cloudinary configuration
│   ├── controllers/    # API request handlers
│   ├── middleware/     # Authentication and admin access
│   ├── model/          # Mongoose models
│   ├── routes/         # Express API routes
│   ├── uploads/        # Temporary uploaded files (ignored by Git)
│   └── index.js        # API server entry point
├── frontend/           # Frontend package manifest and lockfile
└── postman/            # Postman workspace variables
```

## Requirements

- Node.js and npm
- A MongoDB database
- Cloudinary credentials for hotel image uploads
- Razorpay credentials for payment endpoints

## Configure the backend

Create `backend/.env` with the values for your environment:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/travelbooking
JWT_SECRET=replace_with_a_long_random_secret
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
```

The backend loads environment variables with `dotenv`. Keep real credentials in `.env` and out of source control.

## Run the backend

```bash
cd backend
npm install
npm run dev
```

For a regular start, run `npm start` from `backend/`. The API uses port `5000` by default, or the port set in `PORT`. The root endpoint at `http://localhost:5000/` returns a server status message.

## API routes

All routes below are prefixed with `http://localhost:5000` by default.

| Method | Endpoint | Access | Purpose |
| --- | --- | --- | --- |
| `POST` | `/api/auth/register` | Public | Register a user |
| `POST` | `/api/auth/login` | Public | Log in and receive a JWT |
| `GET` | `/api/auth/users` | Admin | List users |
| `GET` | `/api/hotels` | Public | List hotels |
| `GET` | `/api/hotels/:id` | Public | Get a hotel |
| `POST` | `/api/hotels` | Admin | Create a hotel, with optional `image` file |
| `PUT` | `/api/hotels/:id` | Admin | Update a hotel, with optional `image` file |
| `DELETE` | `/api/hotels/:id` | Admin | Delete a hotel |
| `POST` | `/api/bookings` | Authenticated | Create a booking |
| `GET` | `/api/bookings/mybookings` | Authenticated | List the current user's bookings |
| `GET` | `/api/bookings` | Admin | List all bookings |
| `PUT` | `/api/bookings/:id` | Admin | Update booking status |
| `DELETE` | `/api/bookings/:id` | Admin | Delete a booking |
| `POST` | `/api/payments/booking` | Authenticated | Create a Razorpay order |
| `POST` | `/api/payments/verify` | Authenticated | Verify a Razorpay payment signature |
| `GET` | `/api/admin` | Admin | Get booking, user, hotel, and revenue totals |

For protected endpoints, send the login or registration token in the request header:

```text
Authorization: Bearer YOUR_JWT_TOKEN
```

Hotel creation and updates use `multipart/form-data` when uploading an image. Booking and payment endpoints accept JSON.

## Frontend

The `frontend/` directory currently contains a package manifest and lockfile with React ecosystem dependencies. Install its dependencies from that directory with `npm install` when setting up the frontend.
