# Gym Management System

A comprehensive gym management system built with the MERN stack (MongoDB, Express.js, React, Node.js).

## Features

### User Features
- **User Registration & Authentication**: Secure login and signup with JWT
- **Homepage**: Attractive landing page with gym features
- **About Page**: Information about the gym
- **Exercise Library**: Browse exercises by category and difficulty
- **Trainer Directory**: View all available trainers with their specializations
- **Session Booking**: Book training sessions with preferred trainers
- **Membership Management**: Purchase and manage gym memberships
- **Payment System**: Integrated payment processing

### Admin Features
- **Admin Dashboard**: Overview of gym statistics and metrics
- **User Management**: View and manage all registered users
- **Trainer Management**: Add, update, and remove trainers
- **Exercise Management**: Manage exercise library
- **Booking Management**: View and manage all bookings
- **Payment Tracking**: Monitor all payments and revenue

## Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT for authentication
- Bcrypt.js for password hashing
- Stripe for payment processing

### Frontend
- React.js
- React Router for navigation
- Axios for API calls
- Context API for state management
- CSS3 for styling

## Project Structure

```
gym-system/
├── backend/
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── userController.js
│   │   ├── trainerController.js
│   │   ├── exerciseController.js
│   │   ├── bookingController.js
│   │   └── paymentController.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Trainer.js
│   │   ├── Exercise.js
│   │   ├── Booking.js
│   │   └── Payment.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── userRoutes.js
│   │   ├── trainerRoutes.js
│   │   ├── exerciseRoutes.js
│   │   ├── bookingRoutes.js
│   │   └── paymentRoutes.js
│   ├── middleware/
│   │   └── auth.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
│
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.js
    │   │   ├── Footer.js
    │   │   ├── Card.js
    │   │   ├── PrivateRoute.js
    │   │   └── AdminRoute.js
    │   ├── pages/
    │   │   ├── HomePage.js
    │   │   ├── AboutPage.js
    │   │   ├── LoginPage.js
    │   │   ├── RegisterPage.js
    │   │   ├── ExerciseListPage.js
    │   │   ├── TrainerListPage.js
    │   │   ├── BookingPage.js
    │   │   ├── PaymentPage.js
    │   │   ├── AdminDashboard.js
    │   │   └── UserListPage.js
    │   ├── context/
    │   │   └── AuthContext.js
    │   ├── services/
    │   │   └── api.js
    │   ├── App.js
    │   └── index.js
    ├── package.json
    └── .env.example
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file from `.env.example`:
   ```bash
   cp .env.example .env
   ```

4. Update the `.env` file with your configurations:
   ```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/gym-system
   JWT_SECRET=your_jwt_secret_key_here
   STRIPE_SECRET_KEY=your_stripe_secret_key_here
   NODE_ENV=development
   ```

5. Start the backend server:
   ```bash
   npm run dev
   ```

   The backend server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file from `.env.example`:
   ```bash
   cp .env.example .env
   ```

4. Update the `.env` file:
   ```
   REACT_APP_API_URL=http://localhost:5000/api
   REACT_APP_STRIPE_PUBLIC_KEY=your_stripe_public_key_here
   ```

5. Start the React development server:
   ```bash
   npm start
   ```

   The frontend will run on `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (Protected)

### Users
- `GET /api/users` - Get all users (Admin)
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user (Admin)

### Trainers
- `GET /api/trainers` - Get all trainers
- `GET /api/trainers/:id` - Get trainer by ID
- `POST /api/trainers` - Create trainer (Admin)
- `PUT /api/trainers/:id` - Update trainer (Admin)
- `DELETE /api/trainers/:id` - Delete trainer (Admin)

### Exercises
- `GET /api/exercises` - Get all exercises
- `GET /api/exercises/:id` - Get exercise by ID
- `POST /api/exercises` - Create exercise (Admin)
- `PUT /api/exercises/:id` - Update exercise (Admin)
- `DELETE /api/exercises/:id` - Delete exercise (Admin)

### Bookings
- `GET /api/bookings` - Get all bookings (Admin)
- `GET /api/bookings/my-bookings` - Get user's bookings
- `GET /api/bookings/:id` - Get booking by ID
- `POST /api/bookings` - Create booking
- `PUT /api/bookings/:id` - Update booking
- `DELETE /api/bookings/:id` - Delete booking

### Payments
- `GET /api/payments` - Get all payments (Admin)
- `GET /api/payments/my-payments` - Get user's payments
- `GET /api/payments/:id` - Get payment by ID
- `POST /api/payments` - Create payment
- `POST /api/payments/stripe` - Process Stripe payment
- `PUT /api/payments/:id` - Update payment status

## Default Admin Account

To create an admin user, you can either:
1. Register a user and manually update the role to 'admin' in the database
2. Use MongoDB Compass or Studio 3T to modify the user document

## Features in Detail

### User Authentication
- JWT-based authentication
- Password hashing with bcrypt
- Protected routes for authenticated users
- Role-based access control (User/Admin)

### Booking System
- Book training sessions with trainers
- Select date and time slots
- View booking history
- Cancel bookings
- Status tracking (pending, confirmed, cancelled, completed)

### Payment System
- Multiple membership plans (Monthly, 3 Months, 6 Months, Annual)
- Stripe integration for card payments
- Payment history tracking
- Automatic membership activation

### Admin Dashboard
- User statistics
- Trainer management
- Exercise management
- Booking overview
- Revenue tracking

## Future Enhancements

- Email notifications
- Advanced booking calendar
- Trainer availability management
- Workout plan builder
- Progress tracking
- Mobile app
- Social features (comments, ratings)
- Real-time chat with trainers

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the ISC License.

## Support

For support, email info@gymsystem.com or open an issue in the repository.
