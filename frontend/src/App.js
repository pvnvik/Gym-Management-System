import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import PrivateRoute from './components/PrivateRoute';
import AdminRoute from './components/AdminRoute';

// Pages
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ExerciseListPage from './pages/ExerciseListPage';
import TrainerListPage from './pages/TrainerListPage';
import BookingPage from './pages/BookingPage';
import PaymentPage from './pages/PaymentPage';
import NutritionPage from './pages/NutritionPage';
import AdminDashboard from './pages/AdminDashboard';
import UserListPage from './pages/UserListPage';

import './App.css';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Navbar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/exercises" element={<ExerciseListPage />} />
              <Route path="/trainers" element={<TrainerListPage />} />
              <Route path="/nutrition" element={<NutritionPage />} />
              
              {/* Protected Routes */}
              <Route path="/booking" element={<PrivateRoute><BookingPage /></PrivateRoute>} />
              <Route path="/payment" element={<PrivateRoute><PaymentPage /></PrivateRoute>} />
              
              {/* Admin Routes */}
              <Route path="/admin" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
              <Route path="/admin/users" element={<AdminRoute><UserListPage /></AdminRoute>} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
