import React, { useState, useEffect, useContext } from 'react';
import { paymentAPI } from '../services/api';
import { AuthContext } from '../context/AuthContext';
import './PaymentPage.css';

const PaymentPage = () => {
  const [myPayments, setMyPayments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const { user } = useContext(AuthContext);

  const membershipPlans = [
    { duration: 1, price: 49.99, name: 'Monthly' },
    { duration: 3, price: 129.99, name: '3 Months' },
    { duration: 6, price: 239.99, name: '6 Months' },
    { duration: 12, price: 449.99, name: 'Annual' }
  ];

  useEffect(() => {
    fetchMyPayments();
  }, []);

  const fetchMyPayments = async () => {
    try {
      const response = await paymentAPI.getMyPayments();
      setMyPayments(response.data);
    } catch (error) {
      console.error('Error fetching payments:', error);
    }
  };

  const handlePurchase = async (plan) => {
    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      const response = await paymentAPI.create({
        amount: plan.price,
        paymentType: 'membership',
        paymentMethod: 'card',
        membershipDuration: plan.duration,
        description: `${plan.name} Membership Plan`
      });

      // Simulate payment completion
      await paymentAPI.updateStatus(response.data._id, { status: 'completed' });
      
      setMessage({ 
        type: 'success', 
        text: `Successfully purchased ${plan.name} membership!` 
      });
      
      fetchMyPayments();
      
      // Reload page after 2 seconds to update user context
      setTimeout(() => {
        window.location.reload();
      }, 2000);
    } catch (error) {
      setMessage({ 
        type: 'error', 
        text: error.response?.data?.message || 'Error processing payment' 
      });
    }
    
    setLoading(false);
  };

  return (
    <div className="payment-page">
      <h1>Membership Plans</h1>

      {user?.membershipStatus === 'active' && (
        <div className="membership-status active">
          <h3>✅ Active Membership</h3>
          <p>Expires: {new Date(user.membershipExpiry).toLocaleDateString()}</p>
        </div>
      )}

      {message.text && (
        <div className={`message ${message.type}`}>{message.text}</div>
      )}

      <div className="plans-grid">
        {membershipPlans.map((plan, index) => (
          <div key={index} className="plan-card">
            <h3>{plan.name}</h3>
            <div className="plan-price">
              <span className="price">${plan.price}</span>
              <span className="duration">for {plan.duration} month{plan.duration > 1 ? 's' : ''}</span>
            </div>
            <ul className="plan-features">
              <li>✓ Unlimited gym access</li>
              <li>✓ All equipment available</li>
              <li>✓ Group classes included</li>
              <li>✓ Locker room access</li>
              {plan.duration >= 6 && <li>✓ 1 Free personal training session</li>}
              {plan.duration >= 12 && <li>✓ Nutrition consultation included</li>}
            </ul>
            <button 
              onClick={() => handlePurchase(plan)}
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? 'Processing...' : 'Purchase'}
            </button>
          </div>
        ))}
      </div>

      <div className="payment-history">
        <h2>Payment History</h2>
        {myPayments.length === 0 ? (
          <p>No payment history yet.</p>
        ) : (
          <div className="payments-list">
            {myPayments.map((payment) => (
              <div key={payment._id} className={`payment-item status-${payment.status}`}>
                <div className="payment-info">
                  <h4>{payment.description}</h4>
                  <p>Amount: ${payment.amount}</p>
                  <p>Date: {new Date(payment.createdAt).toLocaleDateString()}</p>
                  <p>Transaction ID: {payment.transactionId}</p>
                </div>
                <div className={`payment-status status-${payment.status}`}>
                  {payment.status}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default PaymentPage;
