import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function LeadEdit() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [lead, setLead] = useState(state?.lead || {});
  const [saving, setSaving] = useState(false);
  const [updateDescription, setUpdateDescription] = useState("");
  const [updateType, setUpdateType] = useState("call");
  const [nextDue, setNextDue] = useState("");
  const [nextDueDescription, setNextDueDescription] = useState("");
  const [nextUpdateType, setNextUpdateType] = useState("call");
  const [addingUpdate, setAddingUpdate] = useState(false);

  if (!state?.lead) {
    return <h3 style={{ textAlign: "center", marginTop: 50 }}>No Lead Data — Please open from Lead List</h3>;
  }

  const handleChange = (e) => {
    setLead({ ...lead, [e.target.name]: e.target.value });
  };

  const updateLead = async () => {
    setSaving(true);
    try {
      const token = localStorage.getItem("authToken");
      const res = await fetch("https://partner.digigini.com/api/leads/edit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          ...(token && { Authorization: `Bearer ${token}` })
        },
        body: JSON.stringify({ ...lead, id: lead.id })
      });
      const data = await res.json();
      if (data.status === "success") {
        alert("Lead Updated Successfully");
        navigate(-1);
      } else {
        alert(data.message || "Update Failed");
      }
    } catch (err) {
      console.error(err);
      alert("Server Error — Try Again");
    } finally {
      setSaving(false);
    }
  };

  const addUpdate = async () => {
    if (!updateDescription) {
      alert("Please enter update description");
      return;
    }

    setAddingUpdate(true);

    try {
      const token = localStorage.getItem("authToken");
      const res = await fetch("https://partner.digigini.com/api/leads/updates/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          ...(token && { Authorization: `Bearer ${token}` })
        },
        body: JSON.stringify({
          lead_id: lead.id,
          update_description: updateDescription,
          update_type: updateType,
          next_due: nextDue,
          next_due_description: nextDueDescription,
          next_update_type: nextUpdateType
        })
      });
      const data = await res.json();
      console.log("ADD UPDATE RESPONSE =", data);

      if (data.status === "success") {
        alert("Update added successfully!");
        setUpdateDescription("");
        setUpdateType("call");
        setNextDue("");
        setNextDueDescription("");
        setNextUpdateType("call");
      } else {
        alert(data.message || "Failed to add update");
      }
    } catch (err) {
      console.error(err);
      alert("Server Error — Try Again");
    } finally {
      setAddingUpdate(false);
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "#f4f5fb", padding: "30px 20px" }}>
      <div
        style={{
          maxWidth: 600,
          margin: "auto",
          background: "#fff",
          borderRadius: 20,
          padding: 24,
          boxShadow: "0 15px 30px rgba(0,0,0,0.1)"
        }}
      >
        <h2 style={{ marginBottom: 12, color: "#4a4a8a" }}>{lead.name}</h2>

        <span
          style={{
            display: "inline-block",
            background: "#4a4a8a",
            color: "#fff",
            padding: "6px 14px",
            borderRadius: 12,
            fontSize: 13,
            fontWeight: 600,
            marginBottom: 20
          }}
        >
          {lead.lead_status?.toUpperCase() || "FRESH"}
        </span>

        <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
          <a href={`tel:${lead.mobile_no}`} style={btnStyle}>📞 Call</a>
          <a href={`https://wa.me/${lead.mobile_no}`} target="_blank" rel="noreferrer" style={btnStyle}>💬 WhatsApp</a>
          <a href={`mailto:${lead.email}`} style={btnStyle}>✉️ Email</a>
        </div>

        <div style={{ display: "grid", gap: 12, marginBottom: 20 }}>
          <input name="name" value={lead.name || ""} onChange={handleChange} placeholder="Name" style={inputStyle} />
          <input name="mobile_no" value={lead.mobile_no || ""} onChange={handleChange} placeholder="Mobile" style={inputStyle} />
          <input name="email" value={lead.email || ""} onChange={handleChange} placeholder="Email" style={inputStyle} />
          <input name="city" value={lead.city || ""} onChange={handleChange} placeholder="City" style={inputStyle} />
          <input name="state" value={lead.state || ""} onChange={handleChange} placeholder="State" style={inputStyle} />
          <input name="plan" value={lead.plan || ""} onChange={handleChange} placeholder="Plan" style={inputStyle} />
          <input name="amount_paid" value={lead.amount_paid || ""} onChange={handleChange} placeholder="Amount Paid" style={inputStyle} />
          <textarea name="description" value={lead.description || ""} onChange={handleChange} placeholder="Description / Notes" style={{ ...inputStyle, minHeight: 80, resize: "vertical" }} />
        </div>

        <button
          onClick={updateLead}
          disabled={saving}
          style={{ ...btnStyle, width: "100%", background: "#6a1b9a" }}
        >
          {saving ? "Saving..." : "Update Lead"}
        </button>

        <button
          onClick={addUpdate}
          disabled={addingUpdate}
          style={{ ...btnStyle, width: "100%", background: "#8e24aa", marginTop: 10 }}
        >
          {addingUpdate ? "Adding..." : "Add Update"}
        </button>

        <button
          onClick={() => navigate(-1)}
          style={{ ...btnStyle, width: "100%", background: "#5b3b9cff", marginTop: 12 }}
        >
          ⬅ Back
        </button>
      </div>
    </div>
  );
}

const btnStyle = {
  padding: "10px 14px",
  borderRadius: 12,
  border: "none",
  background: "#4a4a8a",
  color: "#fff",
  fontWeight: 600,
  cursor: "pointer",
  textAlign: "center",
  textDecoration: "none",
};

const inputStyle = {
  padding: "10px 14px",
  borderRadius: 10,
  border: "1px solid #ccc",
  fontSize: 15,
  width: "100%",
  outline: "none",
};

 


