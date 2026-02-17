import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function Profile() {
  const { user, logout } = useContext(AuthContext);

  return (
  <div className="profile-container">
  <div className="profile-card">
    <h2>Profile</h2>
    <p>Email: {user?.email}</p>
    <button onClick={logout}>logout</button>
  </div>
</div>

  );
}

export default Profile;
