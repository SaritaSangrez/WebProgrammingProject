import React, { useEffect, useState } from "react";
import { getProfile, updateProfile } from "../../services/profileService";

const Profile = () => {
  const [profile, setProfile] = useState({ name: "", email: "" });
  const [password, setPassword] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      const data = await getProfile();
      setProfile(data);
    };
    fetchProfile();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await updateProfile({ ...profile, password });
    alert("Profile updated");
    setPassword("");
  };

  return (
    <div style={{ padding: "30px" }}>
      <h2>Profile</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={profile.name}
          placeholder="Name"
          onChange={(e) => setProfile({ ...profile, name: e.target.value })}
        />
        <input
          type="email"
          value={profile.email}
          placeholder="Email"
          onChange={(e) => setProfile({ ...profile, email: e.target.value })}
        />
        <input
          type="password"
          value={password}
          placeholder="New Password"
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit">Update Profile</button>
      </form>
    </div>
  );
};

export default Profile;
