import React, { useState } from "react";
import "../style/RoleSelection.css";
import businessIcon from "../assets/icons/business.jpg";
import shopperIcon from "../assets/icons/shopper.jpg";
import senderIcon from "../assets/icons/sender.jpg";
import transportIcon from "../assets/icons/transport.jpg";
import courierIcon from "../assets/icons/courier.jpg";
import logo from "../assets/logo.png";


const roles = [
  { id: 1, title: "Business Owner", icon: businessIcon },
  { id: 2, title: "Shopper", icon: shopperIcon },
  { id: 3, title: "Sender", icon: senderIcon },
  { id: 4, title: "Transporter", icon: transportIcon },
  { id: 5, title: "Courier", icon: courierIcon }
];


const RoleSelection = () => {
  const [selectedRole, setSelectedRole] = useState(null);

  return (
    <div>
      {/* ---------------- NAVBAR ---------------- */}
      <div className="navbar">
        <div className="nav-left">
          <img src={logo} alt="Logo" className="logo" />

          <div className="search-boxes">
            <input
              type="text"
              className="search-input"
              placeholder="Search Location"
            />
            <input
              type="text"
              className="search-input"
              placeholder="Search for products or stores"
            />
            <button className="search-btn">Search</button>
          </div>
        </div>

        <div className="nav-right">
          <button className="login-btn">Log In</button>
          <button className="signup-btn">Sign Up</button>
        </div>
      </div>

      {/* ---------------- ROLE SELECTION SECTION ---------------- */}
      <div className="role-container">

        <h2 className="title">Select Your Role</h2>

        <div className="role-grid">
          {roles.map((role) => (
            <div
              key={role.id}
              className={`role-card ${selectedRole === role.id ? "active" : ""}`}
              onClick={() => setSelectedRole(role.id)}
            >
              <img src={role.icon} alt={role.title} className="role-icon" />
              <p>{role.title}</p>
            </div>
          ))}
        </div>

        <div className="role-buttons">
          <button className="home-btn">Home</button>
          <button className="continue-btn">Continue</button>
        </div>
      </div>
    </div>
  );
};

export default RoleSelection;
