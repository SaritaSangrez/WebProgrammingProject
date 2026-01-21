import React from "react";

const Profile = () => {
  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  return (
    <div style={{ padding: "30px" }}>
      <h2>My Profile</h2>
      <p>Email: (Fetched from backend later)</p>
      <button onClick={logout}>Logout</button>
    </div>
  );
};

export default Profile;
