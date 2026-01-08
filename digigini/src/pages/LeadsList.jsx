 import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function LeadsList() {

  const [leads, setLeads] = useState([]);
  const [search, setSearch] = useState("");
  const [ ,setLoading] = useState(true);
const navigate = useNavigate();
  const handleEdit = (lead) => {
    navigate(`/lead-edit/${lead.id}`, { state: { lead } });
  };



  useEffect(() => {

    const payload = {
      name: "Leads",
      mobile_no: "7280012999",
      email: "",
      business_name: "",
      address: "",
      city: "",
      state: "",
      pincode: "",
      app_download: "no",
      subscription_status: "no",
      plan_taken: "no",
      amount_paid: "0.0",
      description: "interested",
      lead_status: "fresh"
    };

   
    const query = new URLSearchParams(payload).toString();

    const token = localStorage.getItem("authToken");

    async function fetchLeads() {
      try {

        const res = await fetch(
          `https://partner.digigini.com/api/leads/list?${query}`,
          {
            method: "GET",
            headers: {
              Accept: "application/json",
              ...(token && { Authorization: `Bearer ${token}` })
            }
          }
        );

        const text = await res.text();
        console.log("RAW RESPONSE =", text);

        if (text.startsWith("<")) {
          console.error("Server returned HTML");
          setLeads([]);
          setLoading(false);
          return;
        }

        const data = JSON.parse(text);
        console.log("FINAL JSON =", data);

        const list =
  Array.isArray(data?.leadList)
    ? data.leadList
    : [];


        setLeads(list);
      }

      catch (err) {
        console.error("API ERROR =", err);
        setLeads([]);
      }

      finally {
        setLoading(false);
      }
    }

    fetchLeads();

  }, []);


  const filteredLeads = Array.isArray(leads)
    ? leads.filter(l =>
        (l?.name || "").toLowerCase().includes(search.toLowerCase()) ||
        (l?.mobile_no || "").includes(search)
      )
    : [];


  return (
 <div
  style={{
    minHeight: "100vh",
    background: "#f4f5fb",
    padding: "30px 40px"
  }}
>
  <div
    style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 20
    }}
  >
    <h2 style={{ margin: 0 }}>Lead List</h2>
    <span
      style={{
        background: "#ecebff",
        color: "#4a4a8a",
        padding: "8px 14px",
        borderRadius: 16,
        fontWeight: 600
      }}
    >
      {filteredLeads.length} Leads
    </span>
  </div>

  <input
    type="text"
    placeholder="Search by name or mobile..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    style={{
      width: "100%",
      padding: "12px 14px",
      marginBottom: 18,
      borderRadius: 10,
      border: "1px solid #ccc",
      fontSize: 15
    }}
  />

  <div
    style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
      gap: 18
    }}
  >
    {filteredLeads.map((lead) => (
      <div
        key={lead.id}
        style={{
          background: "#fff",
          padding: 16,
          borderRadius: 16,
          boxShadow: "0 10px 20px rgba(0,0,0,.08)",
          border: "1px solid #eee",
          transition: "0.2s"
        }}
        onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-4px)")}
        onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
      >
      
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <span
            style={{
              background: "#f1f2ff",
              padding: "6px 12px",
              borderRadius: 10,
              fontSize: 12
            }}
          >
            #{lead.id}
          </span>

          <span
            style={{
              border: "1px solid #4a4a8a",
              padding: "4px 10px",
              borderRadius: 10,
              fontSize: 12,
              color: "#4a4a8a"
            }}
          >
            {lead.lead_status?.toUpperCase() || "FRESH"}
          </span>
        </div>

       
        <h3 style={{ marginTop: 10, marginBottom: 6 }}>{lead.name}</h3>

        <div style={{ display: "flex", alignItems: "center" }}>
          <span>📞 {lead.mobile_no}</span>
          <a
            href={`tel:${lead.mobile_no}`}
            style={{
              marginLeft: "auto",
              background: "#2ecc71",
              padding: "6px 10px",
              borderRadius: 10,
              color: "#fff",
              textDecoration: "none",
              fontWeight: 600
            }}
          >
            Call
          </a>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginTop: 8,
            opacity: 0.8,
            fontSize: 13
          }}
        >
          <span>📍 {lead.pincode || "—"}</span>
          <span>⏱ {lead.created_at?.split(" ")[0] || ""}</span>
        </div>

       
        <button
          onClick={() => handleEdit(lead)}
          style={{
            marginTop: 10,
            padding: "8px 12px",
            borderRadius: 8,
            border: "none",
            background: "#4a4a8a",
            color: "#fff",
            fontWeight: 600,
            cursor: "pointer"
          }}
        >
          Edit
        </button>
      </div>
    ))}
  </div>
</div>
  );
};
