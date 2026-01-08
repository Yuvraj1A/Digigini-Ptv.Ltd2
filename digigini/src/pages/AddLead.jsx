import React, { useState } from "react";
export default function AddLead() {
  const [loading, setLoading] = useState(false);
  const [pinLoading, setPinLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    mobile_no: "",
   
   
   
    email: "",
    business_name: "",
    address: "",
   
    city: "",
    state: "",
    pincode: "",
    description: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const fetchPincodeDetails = async () => {
    if (form.pincode.length !== 6) {
      alert("Please enter valid 6-digit pincode");
      return;
    }

    try {
      setPinLoading(true);

      const res = await fetch(
        `https://api.postalpincode.in/pincode/${form.pincode}`
      );

      const data = await res.json();

      if (data[0].Status !== "Success") {
        alert("Invalid pincode");
        return;
      }
const post = data[0].PostOffice[0];

      setForm({
        ...form,
        city: post.Name,
        state: post.State,
        address: post.District
      });

      alert("Pincode verified");
    } catch (err) {
      alert("Failed to fetch pincode data");
      console.log(err);
    } finally {
      setPinLoading(false);
    }
  };

  const submitLead = async (e) => {
    e.preventDefault();

    if (
      !form.name ||
      !form.mobile_no ||
      !form.pincode ||
      !form.city ||
      !form.state ||
      !form.address
    ) {
      alert("Please fill all required fields before submitting");
      return;
    }

    const token = localStorage.getItem("authToken");
    if (!token) {
      alert("Login first — token missing");
      return;
    }

    const payload = {
      name: form.name,
  mobile_no: form.mobile_no,
      email: form.email || "",
      business_name: form.business_name || "",
      address: form.address || "",
      city: form.city || "",
      state: form.state || "",
      pincode: form.pincode || "",
      app_download: "no",
      subscription_status: "no",
      plan_taken: "no",
      amount_paid: "0.0",
      description: form.description || "interested",
      lead_status: "fresh"
    };

    try {
      setLoading(true);

      const res = await fetch(
        "https://partner.digigini.com/api/leads/register",
        {
          method: "POST",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify(payload)
        }
      );

      const contentType = res.headers.get("content-type") || "";
      let data;

      if (contentType.includes("application/json")) {
        data = await res.json();
      } else {
        const html = await res.text();
        console.log("HTML ERROR RESPONSE =>", html);
        alert("Server returned HTML error page — API failed");
        return;
      }

      if (!res.ok) {
        alert(data.message || "Request failed");
        return;
      }

      if (data.status === "success") {
        alert("Lead added successfully 🎉");

        setForm({
          name: "",
          mobile_no: "",
          email: "",
          business_name: "",
          address: "",
          city: "",
          state: "",
          pincode: "",
          description: "interested"
        });
      } else {
        alert(data.message || "Lead add failed");
      }
    } catch (err) {
      console.error("REQUEST ERROR =>", err);
      alert("Network / Server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h3 style={styles.heading}>Personal Information</h3>

        <form onSubmit={submitLead} style={styles.form}>
          <div style={styles.row}>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Lead Name *"
              style={styles.input}
              required
            />

<input
              name="mobile_no"
              value={form.mobile_no}
              onChange={handleChange}
              placeholder="Mobile *"
              style={styles.input}
              required
            />
          </div>

<div style={styles.row}>
            <input
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Email"
              style={styles.input}
            />

            <input
              name="business_name"
              value={form.business_name}
              onChange={handleChange}
              placeholder="Business Name"
              style={styles.input}
            />
</div>

          <h3 style={styles.heading}>Location Details</h3>

<div style={styles.row}>
            <input
              name="pincode"
              value={form.pincode}
              onChange={handleChange}
              placeholder="Pincode *"
              style={styles.input}
              required
            />

 <button
              type="button"
              onClick={fetchPincodeDetails}
              style={styles.verifyBtn}
              disabled={pinLoading}
            >
              {pinLoading ? "Checking..." : "Verify"}
            </button>
          </div>

 <div style={styles.row}>
            <input
              name="city"
              value={form.city}
              onChange={handleChange}
              placeholder="City"
              style={styles.input}
              readOnly
            />

<input
              name="state"
              value={form.state}
              onChange={handleChange}
              placeholder="State"
              style={styles.input}
              readOnly
            />
</div>

          <input
            name="address"
            value={form.address}
            onChange={handleChange}
            placeholder="Address"
            style={styles.input}
            readOnly
          />

          <h3 style={styles.heading}>Additional Information</h3>

          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Description"
            style={styles.textarea}
          />

          <button type="submit" style={styles.submit} disabled={loading}>
            {loading ? "Submitting..." : "Submit Lead"}
          </button>
        </form>
      </div>
    </div>
  );
}

const styles = {
  page: {
    background: "#f6f0ff",
    minHeight: "100vh",
    padding: "10px"
  },
  container: {
    background: "#fff",
    borderRadius: "18px",
    padding: "16px",
    marginTop: "5px"
  },
  heading: {
    fontSize: "14px",
    margin: "10px 0",
    fontWeight: 700
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "10px"
  },
  row: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "10px"
  },
  input: {
    padding: "12px",
    borderRadius: "14px",
    border: "1px solid #d3cfea",
    background: "#faf8ff"
  },
  textarea: {
    padding: "12px",
    borderRadius: "14px",
    border: "1px solid #d3cfea",
    minHeight: "90px",
    background: "#faf8ff"
  },
  verifyBtn: {
    borderRadius: "14px",
    border: "none",
    background: "#5b3b9c",
    color: "#fff",
    fontWeight: 600,
    cursor: "pointer"
  },
  submit: {
    marginTop: "6px",
    padding: "14px",
    borderRadius: "18px",
    border: "none",
    background: "#4b2d83",
    color: "#fff",
    fontWeight: 700,
    cursor: "pointer"
  }
};
