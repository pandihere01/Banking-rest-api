import React, { useEffect, useState } from "react";
import API from "../../Services/api";
import "../../Styles/User/profile.css";

const Profile = () => {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    API.get("/api/user/profile")
      .then(res => setProfile(res.data))
      .catch(err => console.error(err));
  }, []);

  if (!profile) return <h3 className="loading">Loading profile...</h3>;

  return (
    <div className="profile-container">
      <h2 className="profile-title">My Profile</h2>

      <div className="profile-card">
        <div className="profile-row">
          <span>Username</span>
          <span>{profile.username}</span>
        </div>

        <div className="profile-row">
          <span>Role</span>
          <span className="badge role">{profile.role}</span>
        </div>

        <div className="profile-row">
          <span>Account Number</span>
          <span>{profile.accountNumber}</span>
        </div>

        <div className="profile-row">
          <span>Account Type</span>
          <span className="badge type">{profile.accountType}</span>
        </div>

        <div className="profile-row">
          <span>Balance</span>
          <span className="balance">₹ {profile.balance}</span>
        </div>

        <div className="profile-row">
          <span>Status</span>
          <span className={`badge ${profile.status === "ACTIVE" ? "active" : "blocked"}`}>
            {profile.status}
          </span>
        </div>
      </div>
    </div>
  );
};

export default Profile;
