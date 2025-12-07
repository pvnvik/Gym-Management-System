import React, { useState, useEffect } from 'react';
import { userAPI, trainerAPI, exerciseAPI, bookingAPI, paymentAPI } from '../services/api';
import Card from '../components/Card';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalTrainers: 0,
    totalExercises: 0,
    totalBookings: 0,
    totalRevenue: 0
  });
  const [recentBookings, setRecentBookings] = useState([]);
  const [recentPayments, setRecentPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [users, trainers, exercises, bookings, payments] = await Promise.all([
        userAPI.getAll(),
        trainerAPI.getAll(),
        exerciseAPI.getAll(),
        bookingAPI.getAll(),
        paymentAPI.getAll()
      ]);

      const totalRevenue = payments.data
        .filter(p => p.status === 'completed')
        .reduce((sum, p) => sum + p.amount, 0);

      setStats({
        totalUsers: users.data.length,
        totalTrainers: trainers.data.length,
        totalExercises: exercises.data.length,
        totalBookings: bookings.data.length,
        totalRevenue: totalRevenue.toFixed(2)
      });

      setRecentBookings(bookings.data.slice(0, 5));
      setRecentPayments(payments.data.slice(0, 5));
      setLoading(false);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading dashboard...</div>;

  return (
    <div className="admin-dashboard">
      <h1>Admin Dashboard</h1>

      <div className="stats-grid">
        <Card className="stat-card">
          <div className="stat-icon">👥</div>
          <div className="stat-info">
            <h3>Total Users</h3>
            <p className="stat-number">{stats.totalUsers}</p>
          </div>
        </Card>

        <Card className="stat-card">
          <div className="stat-icon">🏋️</div>
          <div className="stat-info">
            <h3>Total Trainers</h3>
            <p className="stat-number">{stats.totalTrainers}</p>
          </div>
        </Card>

        <Card className="stat-card">
          <div className="stat-icon">💪</div>
          <div className="stat-info">
            <h3>Total Exercises</h3>
            <p className="stat-number">{stats.totalExercises}</p>
          </div>
        </Card>

        <Card className="stat-card">
          <div className="stat-icon">📅</div>
          <div className="stat-info">
            <h3>Total Bookings</h3>
            <p className="stat-number">{stats.totalBookings}</p>
          </div>
        </Card>

        <Card className="stat-card">
          <div className="stat-icon">💰</div>
          <div className="stat-info">
            <h3>Total Revenue</h3>
            <p className="stat-number">${stats.totalRevenue}</p>
          </div>
        </Card>
      </div>

      <div className="dashboard-tables">
        <div className="dashboard-section">
          <h2>Recent Bookings</h2>
          {recentBookings.length === 0 ? (
            <p>No bookings yet.</p>
          ) : (
            <table className="dashboard-table">
              <thead>
                <tr>
                  <th>User</th>
                  <th>Trainer</th>
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentBookings.map((booking) => (
                  <tr key={booking._id}>
                    <td>{booking.user.name}</td>
                    <td>{booking.trainer.name}</td>
                    <td>{new Date(booking.date).toLocaleDateString()}</td>
                    <td>
                      <span className={`status-badge ${booking.status}`}>
                        {booking.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        <div className="dashboard-section">
          <h2>Recent Payments</h2>
          {recentPayments.length === 0 ? (
            <p>No payments yet.</p>
          ) : (
            <table className="dashboard-table">
              <thead>
                <tr>
                  <th>User</th>
                  <th>Amount</th>
                  <th>Type</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentPayments.map((payment) => (
                  <tr key={payment._id}>
                    <td>{payment.user.name}</td>
                    <td>${payment.amount}</td>
                    <td>{payment.paymentType}</td>
                    <td>
                      <span className={`status-badge ${payment.status}`}>
                        {payment.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
