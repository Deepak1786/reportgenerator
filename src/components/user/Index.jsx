import React from "react";
import { Link } from "react-router-dom";
import Header from "./Header";

function Home() {
  return (
    <>
      <style>{`
        .hero-section {
          background: linear-gradient(135deg, #004aad, #0077ff);
          color: white;
          padding: 80px 15px;
          text-align: center;
          border-bottom-left-radius: 40px;
          border-bottom-right-radius: 40px;
        }
        .hero-title {
          font-size: 2.5rem;
          font-weight: 700;
        }
        @media (max-width: 768px) {
          .hero-title { font-size: 1.8rem; }
        }
        .hero-subtitle {
          font-size: 1.1rem;
          opacity: 0.95;
          margin-top: 12px;
        }
        .hero-btn {
          margin-top: 25px;
          padding: 10px 22px;
          font-size: 1rem;
          border-radius: 10px;
        }

        .section-title {
          font-size: 2rem;
          font-weight: bold;
          color: #004aad;
          text-align: center;
          margin-bottom: 35px;
        }

        .feature-card, .how-card, .user-card {
          background: #ffffff;
          border-radius: 15px;
          box-shadow: 0px 4px 12px rgba(0,0,0,0.1);
          padding: 25px;
          text-align: center;
          transition: 0.3s ease;
          height: 100%;
        }
        .feature-card:hover, .how-card:hover, .user-card:hover {
          transform: translateY(-6px);
        }
        .icon-style {
          font-size: 50px;
          color: #004aad;
          margin-bottom: 10px;
        }

        .testimonial-box {
          background: #f5f8ff;
          border-left: 6px solid #004aad;
          padding: 22px;
          border-radius: 12px;
          font-style: italic;
        }
        .testimonial-author {
          font-weight: bold;
          margin-top: 12px;
          color: #004aad;
        }
      `}</style>

      <Header child="Home" />

     

      {/* FEATURES */}
      <div className="container my-5 py-3">
        <h2 className="section-title">Smart Features</h2>
        <div className="row g-4">
          <div className="col-lg-4 col-md-6">
            <div className="feature-card">
              <div className="icon-style">⚡</div>
              <h5>Fast & Automated</h5>
              <p>Generate formatted MS Word reports instantly.</p>
            </div>
          </div>

          <div className="col-lg-4 col-md-6">
            <div className="feature-card">
              <div className="icon-style">📄</div>
              <h5>Professional Layout</h5>
              <p>University structured output with tables & headings.</p>
            </div>
          </div>

          <div className="col-lg-4 col-md-6">
            <div className="feature-card">
              <div className="icon-style">🖼️</div>
              <h5>Photo Support</h5>
              <p>Upload multiple activity photos auto formatted.</p>
            </div>
          </div>
        </div>
      </div>

      {/* HOW IT WORKS */}
      <div className="container my-5">
        <h2 className="section-title">How It Works?</h2>
        <div className="row g-4">
          {[
            { icon: "📝", text: "Fill activity details in form" },
            { icon: "👥", text: "Add groups & students" },
            { icon: "📷", text: "Upload activity/group images" },
            { icon: "⬇️", text: "Download Word (.docx)" },
          ].map((step, index) => (
            <div className="col-lg-3 col-md-6 col-sm-6" key={index}>
              <div className="how-card">
                <div className="icon-style">{step.icon}</div>
                <p>{step.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* WHO CAN USE */}
      <div className="container my-5">
        <h2 className="section-title">Who Can Use?</h2>
        <div className="row g-4">
          {[
            { icon: "👩‍🏫", text: "Faculty & Teachers" },
            { icon: "🏛️", text: "Academic Departments" },
            { icon: "🗂️", text: "Documentation Committees" },
          ].map((user, index) => (
            <div className="col-lg-4 col-md-6" key={index}>
              <div className="user-card">
                <div className="icon-style">{user.icon}</div>
                <p>{user.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* TESTIMONIAL */}
      <div className="container my-5">
        <h2 className="section-title">What Users Say</h2>
        <div className="testimonial-box">
          “This tool saves hours of manual formatting. Brilliant initiative!”
          <div className="testimonial-author">— Professor, DAV University</div>
        </div>
      </div>

      {/* CTA */}
      <div className="text-center my-5">
        <h3 className="mb-3" style={{ color: "#004aad" }}>
          Ready to generate your report?
        </h3>
        <Link to="/activityreportgenerator" className="btn btn-primary px-4 py-2 fw-bold">
          Generate Now 🚀
        </Link>
      </div>
    </>
  );
}

export default Home;
