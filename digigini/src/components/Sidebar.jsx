import { useNavigate } from "react-router-dom";

export default function Sidebar() {
  const navigate = useNavigate();

  return (
    <div style={styles.sidebar}>
      <h2 style={styles.logo}>DigiGini</h2>

      <p style={styles.link} onClick={() => navigate("/dashboard")}>Dashboard</p>
      <p style={styles.link} onClick={() => navigate("/referrals")}>Referrals</p>
      <p style={styles.link} onClick={() => navigate("/earnings")}>Earnings</p>
      <p style={styles.link} onClick={() => navigate("/media")}>Media</p>
      <p style={styles.link} onClick={() => navigate("/profile")}>Profile</p>
    </div>
  );
}

const styles = {
  sidebar: {
    width: "220px",
    background: "#1f2937",
    color: "white",
    minHeight: "100vh",
    padding: "20px"
  },
  logo: {
    marginBottom: "30px"
  },
  link: {
    marginBottom: "15px",
    cursor: "pointer"
  }
};
