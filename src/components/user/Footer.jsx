import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-dark text-white pt-5 pb-3 mt-5">
      <div className="container text-center text-md-start">
        <div className="row align-items-start">
          
          {/* 🧾 Project Info */}
          <div className="col-md-4 mb-4">
            <h4 className="fw-bold mb-3">
              <span className="text-danger">DAV</span> UNIVERSITY
            </h4>
            <p className="text-white-50">
              A web-based platform developed to simplify the process of creating,
              managing, and exporting activity reports with dynamic image and text
              inputs. Designed for students and faculty to automate report generation
              efficiently.
            </p>
          </div>

          {/* ⚙️ Technologies Used */}
          <div className="col-md-4 mb-4">
            <h6 className="fw-bold text-uppercase mb-3">Technologies Used</h6>
            <ul className="list-unstyled text-white-50">
              <li>⚛️ React.js for frontend development</li>
              <li>📄 DOCX library for report generation</li>
              <li>💾 FileSaver.js for exporting reports</li>
              <li>🎨 Bootstrap for responsive design</li>
              <li>🧠 JavaScript (ES6+) for logic & interactivity</li>
            </ul>
          </div>

          {/* 📍 About Developer / Contact */}
          <div className="col-md-4 mb-4">
            <h6 className="fw-bold text-uppercase mb-3">About Developer</h6>
            <p className="text-white-50 mb-1">
              Developed by <span className="fw-semibold text-white">Deepak Kumar</span>,
              a B.Tech CSE student at <span className="text-danger">DAV University</span>, Jalandhar.
            </p>
            <p className="text-white-50 mb-1">
              <i className="bi bi-envelope-fill text-danger"></i> deepakkumar2002786@gmail.com
            </p>
            <div className="mt-3">
              <a href="https://github.com/Deepak1786" className="text-white me-3 fs-5">
                <i className="bi bi-github"></i>
              </a>
              <a href="https://www.linkedin.com/in/deepak-kumar-369293265/" className="text-white me-3 fs-5">
                <i className="bi bi-linkedin"></i>
              </a>
              {/* <a href="#" className="text-white fs-5">
                <i className="bi bi-instagram"></i>
              </a> */}
            </div>
          </div>
        </div>
      </div>

      {/* 📜 Copyright */}
      <div className="text-center mt-4 border-top border-secondary pt-3">
        <p className="mb-0 text-white-50">
          © {new Date().getFullYear()} Activity Report Generator | Created by{" "}
          {/* <span className="text-danger fw-bold">Deepak Kumar</span> */}
          <span className="text-danger fw-bold">
  <Link to="https://deepakportfolio-mu.vercel.app/" target="_blank" rel="noopener noreferrer">
    Deepak Kumar
  </Link>
</span>

        </p>
      </div>
    </footer>
  );
}