import React from "react";
import Header from "./Header";

export default function About() {
  return (
    
   <>
   <Header child={"About"}/>
    <div style={styles.container}>
      <h1 style={styles.heading}>
        About <span style={{ color: "#d30000" }}>DAV University</span> Portal
      </h1>

      <p style={styles.text}>
        The DAV University Activity Report Generation Portal is designed to make
        academic report handling easier, faster, and more accurate. This system
        allows teachers to collect, organize, and generate student activity
        reports with just a few clicks — eliminating the hassle of manual paperwork.
      </p>

      <div style={styles.section}>
        <h2 style={styles.subheading}>🎯 Our Mission</h2>
        <p style={styles.text}>
          To support faculty members by providing a smart, paperless, and efficient
          platform that improves departmental workflow and maintains a professional
          reporting structure.
        </p>
      </div>

      <div style={styles.section}>
        <h2 style={styles.subheading}>🚀 Why This Portal is Beneficial for Teachers</h2>
        <ul style={styles.list}>
          <li>Automatically formats activity reports as per department standards</li>
          <li>Removes repetitive paperwork and saves valuable time</li>
          <li>Reduces errors with structured and guided data entry</li>
          <li>Stores reports digitally for future reference and records</li>
          <li>Easy submission process — directly shared with department</li>
        </ul>
      </div>

      <div style={styles.section}>
        <h2 style={styles.subheading}>✨ Key Functionalities</h2>
        <ul style={styles.list}>
          <li>Faculty can manage multiple students’ reports in one dashboard</li>
          <li>Instant PDF and formatted report generation</li>
          <li>Cloud-based accessibility anytime, anywhere</li>
          <li>Secure database ensures privacy and data protection</li>
        </ul>
      </div>

      <div style={styles.section}>
        <h2 style={styles.subheading}>🏫 About DAV University</h2>
        <p style={styles.text}>
          DAV University is committed to academic excellence and digital
          innovation. With skilled faculty and modern infrastructure, the
          university promotes research, discipline, and holistic development.
          This portal is a contribution toward building a digitally empowered
          education ecosystem.
        </p>
      </div>

     
    </div>
   </>
  );
}

// Internal CSS
const styles = {
  container: {
    padding: "50px 15px",
    maxWidth: "900px",
    margin: "0 auto",
    lineHeight: "1.75",
  },
  heading: {
    fontSize: "34px",
    fontWeight: "800",
    textAlign: "center",
    marginBottom: "22px",
  },
  subheading: {
    fontSize: "22px",
    fontWeight: "700",
    marginBottom: "12px",
    color: "#222",
  },
  text: {
    fontSize: "17px",
    color: "#333",
    marginBottom: "15px",
    textAlign: "justify",
  },
  list: {
    fontSize: "17px",
    marginLeft: "20px",
    marginBottom: "22px",
  },
  section: {
    marginTop: "35px",
  },
  footer: {
    marginTop: "50px",
    textAlign: "center",
    fontWeight: "600",
    color: "#555",
  },
};
