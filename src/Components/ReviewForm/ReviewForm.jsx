import React, { useState } from 'react';
import './ReviewForm.css';

const ReviewForm = () => {
  const [doctors, setDoctors] = useState([
    { id: 1, name: 'Dr. John Doe', speciality: 'Cardiology', reviewGiven: '', rating: 0, submitted: false },
    { id: 2, name: 'Dr. Jane Smith', speciality: 'Dermatology', reviewGiven: '', rating: 0, submitted: false },
  ]);

  const [selectedDoctorId, setSelectedDoctorId] = useState(null);
  const [showWarning, setShowWarning] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    review: '',
    rating: 0,
  });

  const handleOpenForm = (doctorId) => {
    setSelectedDoctorId(doctorId);
    setShowWarning(false);
    setFormData({ name: '', review: '', rating: 0 });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRatingClick = (ratingValue) => {
    setFormData({ ...formData, rating: ratingValue });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.review && formData.rating > 0) {
      setShowWarning(false);
      setDoctors((prevDoctors) =>
        prevDoctors.map((doc) =>
          doc.id === selectedDoctorId
            ? {
                ...doc,
                reviewGiven: `${formData.review} (${formData.rating}/5 ★) - ${formData.name}`,
                rating: formData.rating,
                submitted: true,
              }
            : doc
        )
      );
      setSelectedDoctorId(null);
      setFormData({ name: '', review: '', rating: 0 });
    } else {
      setShowWarning(true);
    }
  };

  return (
    <div className="reviews-container">
      <h1>Reviews</h1>
      <table className="reviews-table">
        <thead>
          <tr>
            <th>Serial Number</th>
            <th>Doctor Name</th>
            <th>Doctor Speciality</th>
            <th>Provide feedback</th>
            <th>Review Given</th>
          </tr>
        </thead>
        <tbody>
          {doctors.map((doctor, index) => (
            <tr key={doctor.id}>
              <td>{index + 1}</td>
              <td>{doctor.name}</td>
              <td>{doctor.speciality}</td>
              <td>
                <button
                  className="feedback-btn"
                  onClick={() => handleOpenForm(doctor.id)}
                  disabled={doctor.submitted}
                >
                  {doctor.submitted ? 'Review Submitted' : 'Click Here'}
                </button>
              </td>
              <td>{doctor.reviewGiven}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {selectedDoctorId && (
        <div className="review-modal-overlay">
          <div className="review-form-card">
            <h2>Give Your Review</h2>
            {showWarning && <p className="warning-msg">Please fill out all fields and select a rating.</p>}
            <form onSubmit={handleSubmit}>
              <div className="review-form-group">
                <label htmlFor="name">Name:</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                />
              </div>

              <div className="review-form-group">
                <label htmlFor="review">Review:</label>
                <textarea
                  id="review"
                  name="review"
                  rows="4"
                  value={formData.review}
                  onChange={handleChange}
                />
              </div>

              <div className="review-form-group">
                <label>Rating:</label>
                <div className="star-rating">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <span
                      key={star}
                      className={`star ${formData.rating >= star ? 'selected' : ''}`}
                      onClick={() => handleRatingClick(star)}
                    >
                      ★
                    </span>
                  ))}
                </div>
              </div>

              <button type="submit" className="submit-review-btn">
                Submit
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReviewForm;
