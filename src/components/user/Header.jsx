// import React from "react";
// import "bootstrap/dist/css/bootstrap.min.css";

// export default function Header() {
//   return (
//     <header className=" text-white py-3 shadow-sm">
//       <div className="container d-flex align-items-center justify-content-center gap-3">
//         <img
//           src="/logohead.png"
//           alt="DAV University Logo"
//           width="50"
//           height="50"
//           className=" border border-light"
//         />
//        <h2 className="mb-0 fw-bolder" style={{ fontSize: "66px" }}>
//           <span className="text-danger">DAV </span>
//           <span className="text-dark">UNIVERSITY</span>
//         </h2>
//       </div>
// <div
//   className="breadcrumb-section position-relative text-white d-flex align-items-center"
//   style={{
//     backgroundImage: "url('/back1.jpg')",
//     backgroundSize: "cover",
//     backgroundPosition: "center",
//     height: "300px",
//   }}
// >
//   <div
//     className="position-absolute top-0 start-0 w-100 h-100"
//     style={{
//       backgroundColor: "rgba(0, 0, 0, 0.5)",
//     }}
//   ></div>
//   <div className="container position-relative text-center">
//     <nav aria-label="breadcrumb">
//       <ol className="breadcrumb justify-content-center mb-0">
//         <li className="breadcrumb-item">
//           <a href="/" className="text-decoration-none text-light fw-semibold">
//             <i className="bi bi-house-door-fill"></i> Home
//           </a>
//         </li>
//         <li className="breadcrumb-item">
//           <a href="/reports" className="text-decoration-none text-light fw-semibold">
//             <i className="bi bi-folder2-open"></i> Reports
//           </a>
//         </li>
//         <li
//           className="breadcrumb-item active text-light fw-bold"
//           aria-current="page"
//         >
//           <i className="bi bi-file-earmark-text"></i> Activity Report
//         </li>
//       </ol>
//     </nav>
//   </div>
// </div>
//     </header>
//   );
// }
// import React from "react";
// import { Link } from "react-router-dom";
// import "bootstrap/dist/css/bootstrap.min.css";

// export default function Header() {
//   return (
//     <header className="text-white shadow-sm">

//       {/* Top Logo Section */}
//       <div className="container d-flex align-items-center justify-content-center gap-3 py-3">
//         <img
//           src="/logohead.png"
//           alt="DAV University Logo"
//           width="50"
//           height="50"
//           className="border border-light"
//         />
//         <h2 className="mb-0 fw-bolder" style={{ fontSize: "66px" }}>
//           <span className="text-danger">DAV </span>
//           <span className="text-dark">UNIVERSITY</span>
//         </h2>
//       </div>

//       {/* Navigation Bar Added */}
//       <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
//         <div className="container justify-content-center">
//           <ul className="navbar-nav gap-4">
//             <li className="nav-item">
//               <Link to="/" className="nav-link fw-semibold">
//                 Home
//               </Link>
//             </li>
//             <li className="nav-item">
//               <Link to="/about" className="nav-link fw-semibold">
//                 About
//               </Link>
//             </li>
//             <li className="nav-item">
//               <Link
//                 to="/activityreportgenerator"
//                 className="nav-link fw-semibold"
//               >
//                 Generate Report
//               </Link>
//             </li>
//           </ul>
//         </div>
//       </nav>

//       {/* Banner Section - unchanged */}
//       <div
//         className="breadcrumb-section position-relative text-white d-flex align-items-center"
//         style={{
//           backgroundImage: "url('/back1.jpg')",
//           backgroundSize: "cover",
//           backgroundPosition: "center",
//           height: "300px",
//         }}
//       >
//         <div
//           className="position-absolute top-0 start-0 w-100 h-100"
//           style={{
//             backgroundColor: "rgba(0, 0, 0, 0.5)",
//           }}
//         ></div>

//         <div className="container position-relative text-center">
//           <nav aria-label="breadcrumb">
//             <ol className="breadcrumb justify-content-center mb-0">
//               <li className="breadcrumb-item">
//                 <a
//                   href="/"
//                   className="text-decoration-none text-light fw-semibold"
//                 >
//                   <i className="bi bi-house-door-fill"></i> Home
//                 </a>
//               </li>
//               <li className="breadcrumb-item">
//                 <a
//                   href="/reports"
//                   className="text-decoration-none text-light fw-semibold"
//                 >
//                   <i className="bi bi-folder2-open"></i> Reports
//                 </a>
//               </li>
//               <li
//                 className="breadcrumb-item active text-light fw-bold"
//                 aria-current="page"
//               >
//                 <i className="bi bi-file-earmark-text"></i> Activity Report
//               </li>
//             </ol>
//           </nav>
//         </div>
//       </div>
//     </header>
//   );
// }
// import React, { useState } from "react";
// import { Link } from "react-router-dom";

// function CapsuleNavbar() {
//   const [hovered, setHovered] = useState(null);

//   const menuItems = ["HOME", "PAGES", "PORTFOLIO", "BLOG", "CONTACT"];

//   const navStyle = {
//     width: "100%",
//     background: "#f1f1f1",
//     display: "flex",
//     justifyContent: "center",
//     padding: "15px 0",
//   };

//   const capsuleContainer = {
//     background: "#ffffff",
//     padding: "12px 35px",
//     borderRadius: "50px",
//     display: "flex",
//     gap: "40px",
//     boxShadow: "0px 3px 10px rgba(0,0,0,0.08)",
//   };

//   const navItemStyle = (index) => ({
//     position: "relative",
//     fontWeight: "700",
//     fontSize: "15px",
//     letterSpacing: "1px",
//     color: "#000",
//     padding: "5px 0",
//     cursor: "pointer",
//     transition: "0.3s",
//     textDecoration: "none",
//     ...(hovered === index && {
//       transform: "scale(1.05)",
//     }),
//   });

//   const ovalStyle = (index) => ({
//     position: "absolute",
//     width: "130%",
//     height: "25px",
//     border: hovered === index ? "2px solid black" : "2px dashed transparent",
//     borderRadius: "50%",
//     top: "-3px",
//     left: "-15%",
//     transform: hovered === index ? "rotate(-7deg)" : "rotate(-5deg)",
//     transition: "0.35s ease-in-out",
//     pointerEvents: "none",
//   });

//   return (
//     <nav style={navStyle}>
//       <div style={capsuleContainer}>
//         {menuItems.map((item, index) => (
//           <div
//             key={index}
//             onMouseEnter={() => setHovered(index)}
//             onMouseLeave={() => setHovered(null)}
//             style={{ position: "relative" }}
//           >
//             <span style={ovalStyle(index)}></span>
//             <Link to="/" style={navItemStyle(index)}>
//               {item}
//             </Link>
//           </div>
//         ))}
//       </div>
//     </nav>
//   );
// }

// export default CapsuleNavbar;
// import React, { useState } from "react";
// import { Link } from "react-router-dom";
// import "bootstrap/dist/css/bootstrap.min.css";

// export default function Header({child}) {
//   const [hovered, setHovered] = useState(null);

//   const menuItems = [
//     { label: "Home", link: "/" },
//     { label: "About", link: "/about" },
//     { label: "Generate Report", link: "/activityreportgenerator" },
//   ];

//   const capsuleContainer = {
//     background: "#ffffff",
//     padding: "14px 40px",
//     borderRadius: "50px",
//     display: "flex",
//     gap: "45px",
//     boxShadow: "0px 4px 14px rgba(0,0,0,0.15)",
//   };

//   const navItemStyle = (index) => ({
//     fontWeight: "700",
//     fontSize: "17px",
//     color: hovered === index ? "#d30000" : "#000",
//     cursor: "pointer",
//     textDecoration: "none",
//     transition: "0.3s",
//   });

//   const ovalStyle = (index) => ({
//     position: "absolute",
//     width: "150%",
//     height: "35px",
//     border: hovered === index ? "2.5px solid #000" : "2.5px dashed transparent",
//     borderRadius: "50%",
//     top: "-6px",
//     left: "-22%",
//     transform: hovered === index ? "rotate(-10deg)" : "rotate(-5deg)",
//     transition: "0.35s ease-in-out",
//     pointerEvents: "none",
//   });

//   return (
//     <header>
//       {/* Logo Section */}
//        <div className="container d-flex align-items-center justify-content-center gap-3 py-3">
//          <img
//            src="/logohead.png"
//            alt="DAV Logo"
//            width="50"
//            height="50"
//            className="border border-light"
//          />
//          <h2 className="mb-0 fw-bolder" style={{ fontSize: "66px" }}>
//            <span className="text-danger">DAV </span>
//            <span className="text-dark">UNIVERSITY</span>
//          </h2>
//        </div>
//       {/* Banner Section with Background + Navbar */}
//       <div
//         className="position-relative text-white d-flex align-items-center flex-column"
//         style={{
//           backgroundImage: "url('/back1.jpg')",
//           backgroundSize: "cover",
//           backgroundPosition: "center",
//           height: "380px",
//           justifyContent: "center",
//         }}
//       >
//         {/* Overlay */}
//         <div
//           className="position-absolute top-0 start-0 w-100 h-100"
//           style={{ backgroundColor: "rgba(0,0,0,0.4)" }}
//         ></div>

//         {/* 🔥 Capsule Navbar Over Image */}
//         <nav
//   className="position-relative"
//   style={{
//     marginTop: "5px", // 5px from top of the image
//     zIndex: 2 // make sure it stays on top of overlay
//   }}
// >
//   <div style={capsuleContainer}>
//     {menuItems.map((item, index) => (
//       <div
//         key={index}
//         onMouseEnter={() => setHovered(index)}
//         onMouseLeave={() => setHovered(null)}
//         style={{ position: "relative" }}
//       >
//         <span style={ovalStyle(index)}></span>
//         <Link to={item.link} style={navItemStyle(index)}>
//           {item.label}
//         </Link>
//       </div>
//     ))}
//   </div>
// </nav>

//         {/* Breadcrumb */}
//         <div
//   className="position-relative text-center d-flex align-items-center justify-content-center"
//   style={{ height: "100%" }}
// >
//   <nav aria-label="breadcrumb">
//     <ol className="breadcrumb justify-content-center mb-0">
//       <li className="breadcrumb-item">
//         <Link to="/" className="text-light fw-semibold text-decoration-none">
//           Home
//         </Link>
//       </li>
//       <li className="breadcrumb-item">
//         <Link
//           to="/reports"
//           className="text-light fw-semibold text-decoration-none"
//         >
//           Reports
//         </Link>
//       </li>
//       <li
//         className="breadcrumb-item active text-light fw-bold"
//         aria-current="page"
//       >
//         {child}
//       </li>
//     </ol>
//   </nav>
// </div>
//       </div>
//     </header>
//   );
// }
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Header({ child }) {
  const [hovered, setHovered] = useState(null);

  const menuItems = [
    { label: "Home", link: "/" },
    { label: "About", link: "/about" },
    { label: "Generate Report", link: "/activityreportgenerator" },
  ];

  const capsuleContainer = {
    background: "#ffffff",
    padding: "10px 25px",
    borderRadius: "50px",
    display: "flex",
    gap: "25px",
    overflowX: "auto",
    whiteSpace: "nowrap",
    boxShadow: "0px 4px 14px rgba(0,0,0,0.15)",
  };

  const navItemStyle = (index) => ({
    fontWeight: "700",
    fontSize: "15px",
    color: hovered === index ? "#d30000" : "#000",
    cursor: "pointer",
    textDecoration: "none",
    transition: "0.3s",
  });

  const ovalStyle = (index) => ({
    position: "absolute",
    width: "150%",
    height: "28px",
    border: hovered === index ? "2.5px solid #000" : "2.5px dashed transparent",
    borderRadius: "50%",
    top: "-4px",
    left: "-22%",
    transform: hovered === index ? "rotate(-10deg)" : "rotate(-5deg)",
    transition: "0.35s ease-in-out",
    pointerEvents: "none",
  });

  return (
    <header>
      {/* Logo Section Responsive */}
      <div className="container d-flex flex-wrap align-items-center justify-content-center gap-2 py-3 text-center">
        <img
          src="/logohead.png"
          alt="DAV Logo"
          width="45"
          height="45"
          className="border border-light"
        />
        <h2 className="mb-0 fw-bolder" style={{ fontSize: "clamp(32px, 6vw, 66px)" }}>
          <span className="text-danger">DAV </span>
          <span className="text-dark">UNIVERSITY</span>
        </h2>
      </div>

{/* Banner */}
<div
  className="position-relative w-100 d-flex align-items-center flex-column text-white"
  style={{
    backgroundImage: "url('/back1.jpg')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    minHeight: "250px",
    justifyContent: "center",
  }}
>
  {/* Overlay */}
  <div
    className="position-absolute top-0 start-0 w-100 h-100"
    style={{ backgroundColor: "rgba(0,0,0,0.4)" }}
  ></div>

  {/* Responsive Capsule Navbar */}
<nav
  className="position-absolute start-50 translate-middle-x w-100 d-flex justify-content-center px-3"
  style={{
    top: "10px", // 10px from top of the image
    zIndex: 3,
  }}
>
  <div
    className="d-flex justify-content-center align-items-center flex-wrap py-2 px-3"
    style={{
      background: "#ffffff",
      borderRadius: "50px",
      boxShadow: "0px 4px 14px rgba(0,0,0,0.15)",
      gap: "20px",
      maxWidth: "90%",
    }}
  >
    {menuItems.map((item, index) => (
      <div
        key={index}
        className="position-relative"
        onMouseEnter={() => setHovered(index)}
        onMouseLeave={() => setHovered(null)}
      >
        <span
          style={{
            position: "absolute",
            width: "150%",
            height: "35px",
            border:
              hovered === index ? "2.5px solid #000" : "2.5px dashed transparent",
            borderRadius: "50%",
            top: "-6px",
            left: "-22%",
            transform: hovered === index ? "rotate(-10deg)" : "rotate(-5deg)",
            transition: "0.35s ease-in-out",
            pointerEvents: "none",
          }}
        ></span>

        <Link
          to={item.link}
          className="fw-bold text-decoration-none"
          style={{
            fontSize: "16px",
            color: hovered === index ? "#d30000" : "#000",
            transition: "0.3s",
          }}
        >
          {item.label}
        </Link>
      </div>
    ))}
  </div>
</nav>

  {/* Breadcrumb Center */}
  <nav aria-label="breadcrumb" className="position-relative mt-3" style={{ zIndex: 2 }}>
    <ol className="breadcrumb justify-content-center mb-0">
      <li className="breadcrumb-item">
        <Link to="/" className="text-light fw-semibold text-decoration-none">
          Home
        </Link>
      </li>
      <li className="breadcrumb-item">
        <Link to="#" className="text-light fw-semibold text-decoration-none">
          Reports
        </Link>
      </li>
      <li className="breadcrumb-item active text-light fw-bold" aria-current="page">
        {child}
      </li>
    </ol>
  </nav>
</div>

    </header>
  );
}

// import React, { useState } from "react";
// import { Link } from "react-router-dom";
// import "bootstrap/dist/css/bootstrap.min.css";

// export default function Header() {
//   const [hovered, setHovered] = useState(null);

//   const menuItems = [
//     { label: "Home", link: "/" },
//     { label: "About", link: "/about" },
//     { label: "Generate Report", link: "/activityreportgenerator" },
//   ];

//   const navStyle = {
//     width: "100%",
//     background: "#f1f1f1",
//     display: "flex",
//     justifyContent: "center",
//     padding: "15px 0",
//   };

//   const capsuleContainer = {
//     background: "#ffffff",
//     padding: "12px 35px",
//     borderRadius: "50px",
//     display: "flex",
//     gap: "40px",
//     boxShadow: "0px 3px 10px rgba(0,0,0,0.08)",
//   };

//   const navItemStyle = (index) => ({
//     fontWeight: "700",
//     fontSize: "16px",
//     color: "#000",
//     cursor: "pointer",
//     textDecoration: "none",
//     position: "relative",
//     transition: "0.3s",
//     ...(hovered === index && { transform: "scale(1.08)" }),
//   });

//   const ovalStyle = (index) => ({
//     position: "absolute",
//     width: "140%",
//     height: "30px",
//     border: hovered === index ? "2px solid black" : "2px dashed transparent",
//     borderRadius: "50%",
//     top: "-6px",
//     left: "-18%",
//     transform: hovered === index ? "rotate(-7deg)" : "rotate(-5deg)",
//     transition: "0.35s ease-in-out",
//     pointerEvents: "none",
//   });

//   return (
//     <header className="text-white shadow-sm">

//       {/* Logo Section */}
//       <div className="container d-flex align-items-center justify-content-center gap-3 py-3">
//         <img
//           src="/logohead.png"
//           alt="DAV Logo"
//           width="50"
//           height="50"
//           className="border border-light"
//         />
//         <h2 className="mb-0 fw-bolder" style={{ fontSize: "66px" }}>
//           <span className="text-danger">DAV </span>
//           <span className="text-dark">UNIVERSITY</span>
//         </h2>
//       </div>

//       {/* 🔥 New Capsule Navbar */}
//       <nav style={navStyle}>
//         <div style={capsuleContainer}>
//           {menuItems.map((item, index) => (
//             <div
//               key={index}
//               onMouseEnter={() => setHovered(index)}
//               onMouseLeave={() => setHovered(null)}
//               style={{ position: "relative" }}
//             >
//               <span style={ovalStyle(index)}></span>
//               <Link to={item.link} style={navItemStyle(index)}>
//                 {item.label}
//               </Link>
//             </div>
//           ))}
//         </div>
//       </nav>

//       {/* Banner Section */}
//       <div
//         className="breadcrumb-section position-relative text-white d-flex align-items-center"
//         style={{
//           backgroundImage: "url('/back1.jpg')",
//           backgroundSize: "cover",
//           backgroundPosition: "center",
//           height: "300px",
//         }}
//       >
//         <div
//           className="position-absolute top-0 start-0 w-100 h-100"
//           style={{ backgroundColor: "rgba(0, 0, 0, 0.5)" }}
//         ></div>

//         <div className="container position-relative text-center">
//           <nav aria-label="breadcrumb">
//             <ol className="breadcrumb justify-content-center mb-0">
//               <li className="breadcrumb-item">
//                 <a href="/" className="text-decoration-none text-light fw-semibold">
//                   <i className="bi bi-house-door-fill"></i> Home
//                 </a>
//               </li>
//               <li className="breadcrumb-item">
//                 <a href="/reports" className="text-decoration-none text-light fw-semibold">
//                   <i className="bi bi-folder2-open"></i> Reports
//                 </a>
//               </li>
//               <li className="breadcrumb-item active text-light fw-bold" aria-current="page">
//                 <i className="bi bi-file-earmark-text"></i> Activity Report
//               </li>
//             </ol>
//           </nav>
//         </div>
//       </div>
//     </header>
//   );
// }

// import React, { useState } from "react";
// import { Link } from "react-router-dom";

// function StudioNavbar() {
//   const [hovered, setHovered] = useState(null);

//   const navItemStyle = (index) => ({
//     margin: "0 25px",
//     fontWeight: "700",
//     fontSize: "17px",
//     position: "relative",
//     cursor: "pointer",
//     letterSpacing: "1px",
//     color: "#000",
//     padding: "8px 0",
//     ...(hovered === index && {
//       transform: "scale(1.05)",
//       transition: "0.3s",
//     }),
//   });

//   const ovalStyle = (index) => ({
//     position: "absolute",
//     width: "120%",
//     height: "28px",
//     border: hovered === index ? "2px solid #000" : "2px dashed transparent",
//     borderRadius: "50%",
//     top: "-3px",
//     left: "-10%",
//     transform:
//       hovered === index ? "rotate(-6deg) scale(1.1)" : "rotate(-6deg) scale(1)",
//     transition: "0.35s ease-in-out",
//   });

//   return (
//     <nav
//       style={{
//         width: "100%",
//         background: "#EEEEEE",
//         padding: "15px 0",
//         display: "flex",
//         justifyContent: "center",
//         borderBottom: "2px solid black",
//       }}
//     >
//       {/* Navbar Container */}
//       <div
//         style={{
//           width: "90%",
//           display: "flex",
//           justifyContent: "space-between",
//           alignItems: "center",
//         }}
//       >
//         {/* LOGO */}
//         <div
//           style={{
//             display: "flex",
//             alignItems: "center",
//             gap: "12px",
//             fontWeight: "900",
//             fontSize: "20px",
//           }}
//         >
//           <div
//             style={{
//               width: "35px",
//               height: "35px",
//               border: "3px solid black",
//               borderRadius: "5px",
//             }}
//           ></div>
//           <div>
//             <span style={{ fontSize: "13px", letterSpacing: "2px" }}>
//               THE STUDIO
//             </span>
//             <br />
//             <span style={{ fontSize: "26px" }}>FIFTY</span>
//           </div>
//         </div>

//         {/* NAV MENU */}
//         <ul
//           style={{
//             display: "flex",
//             listStyle: "none",
//           }}
//         >
//           {["HOME", "PAGES", "PORTFOLIO", "BLOG", "CONTACT"].map(
//             (item, index) => (
//               <li
//                 key={index}
//                 style={navItemStyle(index)}
//                 onMouseEnter={() => setHovered(index)}
//                 onMouseLeave={() => setHovered(null)}
//               >
//                 <span style={ovalStyle(index)}></span>
//                 <Link
//                   to={item === "HOME" ? "/" : `/${item.toLowerCase()}`}
//                   style={{ textDecoration: "none", color: "#000" }}
//                 >
//                   {item}
//                 </Link>
//               </li>
//             )
//           )}
//         </ul>

//         {/* RIGHT ICON */}
//         <div
//           style={{
//             width: "22px",
//             height: "22px",
//             border: "2px solid black",
//             borderRadius: "50%",
//             cursor: "pointer",
//             position: "relative",
//           }}
//         >
//           {[...Array(4)].map((_, i) => (
//             <span
//               key={i}
//               style={{
//                 width: "6px",
//                 height: "6px",
//                 backgroundColor: "black",
//                 borderRadius: "50%",
//                 position: "absolute",
//                 top: i < 2 ? "2px" : "12px",
//                 left: i % 2 === 0 ? "2px" : "12px",
//               }}
//             ></span>
//           ))}
//         </div>
//       </div>
//     </nav>
//   );
// }

// export default StudioNavbar;
