import "./Sidebar.css";

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <h2 className="logo">Tech.Care</h2>

      <ul className="menu">
        <li className="active">🏠 Overview</li>
        <li>👨‍⚕️ Patients</li>
        <li>📅 Schedule</li>
        <li>💬 Message</li>
        <li>💳 Transactions</li>
      </ul>

      <div className="doctor">
        <img
          src="https://i.pravatar.cc/60"
          alt="Doctor"
        />

        <div>
          <h4>Dr. Emily</h4>
          <p>General Practitioner</p>
        </div>
      </div>
    </aside>
  );
}