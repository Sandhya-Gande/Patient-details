import "./PatientProfile.css";

export default function PatientProfile({ patient }) {
  return (
    <div className="profile-card">
      <img
        src={patient.profile_picture}
        alt={patient.name}
        className="profile-img"
      />

      <h2>{patient.name}</h2>

      <div className="info">

        <div className="item">
          <strong>Date of Birth</strong>
          <span>{patient.date_of_birth}</span>
        </div>

        <div className="item">
          <strong>Gender</strong>
          <span>{patient.gender}</span>
        </div>

        <div className="item">
          <strong>Age</strong>
          <span>{patient.age}</span>
        </div>

        <div className="item">
          <strong>Phone</strong>
          <span>{patient.phone_number}</span>
        </div>

        <div className="item">
          <strong>Emergency</strong>
          <span>{patient.emergency_contact}</span>
        </div>

        <div className="item">
          <strong>Insurance</strong>
          <span>{patient.insurance_type}</span>
        </div>

      </div>

      <button className="profile-btn">
        Show All Information
      </button>
    </div>
  );
}