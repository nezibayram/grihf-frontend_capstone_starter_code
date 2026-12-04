import React, { useEffect, useState } from 'react';
import Navbar from '../Navbar/Navbar';
import './Notification.css';

const Notification = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const [doctorData, setDoctorData] = useState(null);
  const [appointmentData, setAppointmentData] = useState(null);
  const [showNotification, setShowNotification] = useState(false);

  useEffect(() => {
    const checkAppointmentStatus = () => {
      const storedUsername = sessionStorage.getItem('email');
      const storedDoctorData = JSON.parse(localStorage.getItem('doctorData'));
      const storedAppointmentData = storedDoctorData 
        ? JSON.parse(localStorage.getItem(storedDoctorData.name)) 
        : null;

      if (storedUsername) {
        setIsLoggedIn(true);
        setUsername(storedUsername);
      } else {
        setIsLoggedIn(false);
        setUsername("");
      }

      if (storedDoctorData) {
        setDoctorData(storedDoctorData);
      } else {
        setDoctorData(null);
      }

      if (storedAppointmentData) {
        setAppointmentData(storedAppointmentData);
        setShowNotification(true);
      } else {
        setAppointmentData(null);
        setShowNotification(false);
      }
    };

    checkAppointmentStatus();

    const interval = setInterval(checkAppointmentStatus, 500);
    window.addEventListener('storage', checkAppointmentStatus);

    return () => {
      clearInterval(interval);
      window.removeEventListener('storage', checkAppointmentStatus);
    };
  }, []);

  return (
    <div>
      <Navbar />
      {children}
      {isLoggedIn && showNotification && appointmentData && (
        <div className="appointment-card">
          <div className="appointment-card__content">
            <h3 className="appointment-card__title">Appointment Details</h3>
            <p className="appointment-card__message">
              <strong>Doctor:</strong> {doctorData?.name}
            </p>
            <p className="appointment-card__message">
              <strong>Speciality:</strong> {doctorData?.speciality}
            </p>
            <p className="appointment-card__message">
              <strong>Name:</strong> {appointmentData?.name}
            </p>
            <p className="appointment-card__message">
              <strong>Phone Number:</strong> {appointmentData?.phoneNumber}
            </p>
            <p className="appointment-card__message">
              <strong>Date of Appointment:</strong> {appointmentData?.date}
            </p>
            <p className="appointment-card__message">
              <strong>Time Slot:</strong> {appointmentData?.time}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Notification;
