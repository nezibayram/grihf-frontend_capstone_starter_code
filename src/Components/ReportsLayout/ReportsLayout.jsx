import React from 'react';
import './ReportsLayout.css';

const ReportsLayout = () => {
  const reports = [
    {
      id: 1,
      doctorName: 'Dr. John Doe',
      speciality: 'Cardiology',
      reportUrl: '/patient_report.pdf',
    },
    {
      id: 2,
      doctorName: 'Dr. Jane Smith',
      speciality: 'Dermatology',
      reportUrl: '/patient_report.pdf',
    },
  ];

  const handleViewReport = (report) => {
    const reportWindow = window.open('', '_blank');
    if (reportWindow) {
      reportWindow.document.write(`
        <html>
          <head><title>Medical Report - ${report.doctorName}</title></head>
          <body style="font-family: Arial, sans-serif; padding: 40px;">
            <h1>StayHealthy - Medical Consultation Report</h1>
            <hr />
            <p><strong>Doctor Name:</strong> ${report.doctorName}</p>
            <p><strong>Speciality:</strong> ${report.speciality}</p>
            <p><strong>Patient Name:</strong> ${sessionStorage.getItem('name') || 'Patient'}</p>
            <p><strong>Patient Email:</strong> ${sessionStorage.getItem('email') || ''}</p>
            <h3>Diagnosis & Prescription</h3>
            <p>Routine checkup completed. Vitals are normal. Follow-up recommended in 6 months.</p>
          </body>
        </html>
      `);
      reportWindow.document.close();
    }
  };

  const handleDownloadReport = (report) => {
    const content = `StayHealthy - Medical Consultation Report\n----------------------------------------\nDoctor Name: ${report.doctorName}\nSpeciality: ${report.speciality}\nPatient Name: ${sessionStorage.getItem('name') || 'Patient'}\nPatient Email: ${sessionStorage.getItem('email') || ''}\n\nDiagnosis & Prescription:\nRoutine checkup completed. Vitals are normal. Follow-up recommended in 6 months.`;
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Report_${report.doctorName.replace(/\s+/g, '_')}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="reports-container">
      <h1>Reports</h1>
      <table className="reports-table">
        <thead>
          <tr>
            <th>Serial Number</th>
            <th>Doctor Name</th>
            <th>Doctor Speciality</th>
            <th>View Report</th>
            <th>Download Report</th>
          </tr>
        </thead>
        <tbody>
          {reports.map((report, index) => (
            <tr key={report.id}>
              <td>{index + 1}</td>
              <td>{report.doctorName}</td>
              <td>{report.speciality}</td>
              <td>
                <button
                  className="report-btn"
                  onClick={() => handleViewReport(report)}
                >
                  View Report
                </button>
              </td>
              <td>
                <button
                  className="report-btn"
                  onClick={() => handleDownloadReport(report)}
                >
                  Download Report
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ReportsLayout;
