import React, { useState, useRef, useEffect } from "react";
import InputBox from "../components/InputBox";
import Button from "../components/Button";

export default function Profile() {

  const token = localStorage.getItem("authToken");  

  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  const otpInputRef = useRef(null);

  useEffect(() => {
    if (step === 2 && otpInputRef.current) {
      otpInputRef.current.focus();
    }
  }, [step]);


  const handleSendOtp = async () => {
    const clean = mobile.replace(/\D/g, "");
    if (clean.length !== 10) {
      alert("Please enter valid 10-digit mobile number");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(
        "https://partner.digigini.com/api/generate_partner_login_otp",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ mobile_no: clean })
        }
      );

      const data = await res.json();

      if (res.ok && String(data.status).toLowerCase() === "success") {
        alert("OTP sent successfully 🎯");
        setStep(2);
      } else {
        alert(data.message || "OTP send failed");
      }
    } catch {
      alert("Failed to send OTP");
    }

    setLoading(false);
  };



  const handleVerifyOtp = async () => {
    if (otp.trim().length !== 4) {
      alert("Enter valid 4-digit OTP");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(
        "https://partner.digigini.com/api/partner_login",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            mobile_no: mobile.replace(/\D/g, ""),
            otp: otp.trim()
          })
        }
      );

      const data = await res.json();

    
      const token =
        data?.token ||
        data?.data?.token ||
        data?.access_token ||
        data?.partner_token;

      if (!token) {
        alert("Login success — but token missing");
        console.log("TOKEN NOT FOUND", data);
        return;
      }

      localStorage.setItem("authToken", token);

      alert("OTP Verified — Logged in successfully ✅");
      window.location.reload();   
    } catch {
      alert("Login failed");
    }

    setLoading(false);
  };


 
  if (token) {
    return (
      <div style={styles.card}>
        <h2 style={styles.title}>👤 Profile</h2>

        <p><b>Status :</b> Logged In</p>

        <p>
          <b>Token Stored :</b><br />
          <span style={styles.tokenBox}>
            {token.slice(0, 25)}...
          </span>
        </p>

        <Button
          text="Logout"
          onClick={() => {
            localStorage.removeItem("authToken");
            window.location.reload();
          }}
          style={{ backgroundColor: "#ef4444" }}
        />
      </div>
    );
  }



  return (
    <div style={styles.card}>
      <h2 style={styles.title}>🔐 Verify Mobile</h2>

      <InputBox
        placeholder="Mobile Number"
        icon="📱"
        value={mobile}
        onChange={(e) => setMobile(e.target.value)}
        disabled={step === 2}
      />

      {step === 2 && (
        <InputBox
          placeholder="Enter OTP"
          icon="🔑"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          ref={otpInputRef}
        />
      )}

      {step === 1 ? (
        <Button
          text={loading ? "Sending..." : "Send OTP"}
          onClick={handleSendOtp}
          disabled={loading}
        />
      ) : (
        <Button
          text={loading ? "Verifying..." : "Verify OTP"}
          onClick={handleVerifyOtp}
          disabled={loading}
        />
      )}
    </div>
  );
}


const styles = {
  card: {
    maxWidth: "420px",
    margin: "40px auto",
    padding: "20px",
    borderRadius: "18px",
    background: "#ffffff",
    boxShadow: "0 10px 25px rgba(0,0,0,0.12)"
  },
  title: {
    textAlign: "center",
    marginBottom: 15
  },
  tokenBox: {
    display: "inline-block",
    marginTop: 8,
    padding: "6px 10px",
    background: "#eef3ff",
    borderRadius: "8px",
    fontSize: "12px"
  }
};

