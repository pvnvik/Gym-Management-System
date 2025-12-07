import React, { useState, useEffect } from 'react';
import { trainerAPI, bookingAPI } from '../services/api';
import './BookingPage.css';

const BookingPage = () => {
  const [trainers, setTrainers] = useState([]);
  const [myBookings, setMyBookings] = useState([]);
  const [formData, setFormData] = useState({
    trainer: '',
    date: '',
    startTime: '',
    endTime: '',
    notes: ''
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    fetchTrainers();
    fetchMyBookings();
  }, []);

  const fetchTrainers = async () => {
    try {
      const response = await trainerAPI.getAll();
      setTrainers(response.data);
    } catch (error) {
      console.error('Error fetching trainers:', error);
    }
  };

  const fetchMyBookings = async () => {
    try {
      const response = await bookingAPI.getMyBookings();
      setMyBookings(response.data);
    } catch (error) {
      console.error('Error fetching bookings:', error);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      await bookingAPI.create({
        trainer: formData.trainer,
        date: formData.date,
        timeSlot: {
          startTime: formData.startTime,
          endTime: formData.endTime
        },
        notes: formData.notes
      });

      setMessage({ type: 'success', text: 'Booking created successfully!' });
      setFormData({
        trainer: '',
        date: '',
        startTime: '',
        endTime: '',
        notes: ''
      });
      fetchMyBookings();
    } catch (error) {
      setMessage({ 
        type: 'error', 
        text: error.response?.data?.message || 'Error creating booking' 
      });
    }
    
    setLoading(false);
  };

  const handleCancelBooking = async (bookingId) => {
    if (window.confirm('Are you sure you want to cancel this booking?')) {
      try {
        await bookingAPI.update(bookingId, { status: 'cancelled' });
        setMessage({ type: 'success', text: 'Booking cancelled successfully!' });
        fetchMyBookings();
      } catch (error) {
        setMessage({ type: 'error', text: 'Error cancelling booking' });
      }
    }
  };

  return (
    <div className="booking-page">
      <h1>Book a Training Session</h1>

      {message.text && (
        <div className={`message ${message.type}`}>{message.text}</div>
      )}

      <div className="booking-container">
        <div className="booking-form-section">
          <h2>New Booking</h2>
          <form onSubmit={handleSubmit} className="booking-form">
            <div className="form-group">
              <label htmlFor="trainer">Select Trainer</label>
              <select
                id="trainer"
                name="trainer"
                value={formData.trainer}
                onChange={handleChange}
                required
              >
                <option value="">Choose a trainer...</option>
                {trainers.map((trainer) => (
                  <option key={trainer._id} value={trainer._id}>
                    {trainer.name} - {trainer.specialization.join(', ')}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="date">Date</label>
              <input
                type="date"
                id="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                min={new Date().toISOString().split('T')[0]}
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="startTime">Start Time</label>
                <input
                  type="time"
                  id="startTime"
                  name="startTime"
                  value={formData.startTime}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="endTime">End Time</label>
                <input
                  type="time"
                  id="endTime"
                  name="endTime"
                  value={formData.endTime}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="notes">Notes (Optional)</label>
              <textarea
                id="notes"
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                rows="3"
                placeholder="Any special requirements or goals..."
              />
            </div>

            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Booking...' : 'Book Session'}
            </button>
          </form>
        </div>

        <div className="my-bookings-section">
          <h2>My Bookings</h2>
          {myBookings.length === 0 ? (
            <p>You don't have any bookings yet.</p>
          ) : (
            <div className="bookings-list">
              {myBookings.map((booking) => (
                <div key={booking._id} className={`booking-item status-${booking.status}`}>
                  <h3>{booking.trainer.name}</h3>
                  <p>📅 {new Date(booking.date).toLocaleDateString()}</p>
                  <p>🕐 {booking.timeSlot.startTime} - {booking.timeSlot.endTime}</p>
                  <p className="booking-status">Status: {booking.status}</p>
                  {booking.notes && <p className="booking-notes">Notes: {booking.notes}</p>}
                  {booking.status === 'pending' && (
                    <button 
                      onClick={() => handleCancelBooking(booking._id)}
                      className="btn btn-danger btn-small"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookingPage;
