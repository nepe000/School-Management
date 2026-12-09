import { Link } from "react-router-dom";
// import { useContext } from "react";
// import { AuthContext } from "../context/authcontext";
function Footer() {
  //   const { isAuthenticated } = useContext(AuthContext);
  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-about">
          <h2>
            School<span>Management</span>
          </h2>
          <p>
            Simplifying school management through smarter digital solutions.
            Helping schools, teachers, students, and parents stay connected.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>

          <Link to="/dashboard">Dashboard</Link>
          <Link to="/students">Students</Link>
          <Link to="/assignments">Assignments</Link>
        </div>

        <div className="footer-contact">
          <h3>Get in Touch</h3>
          <p>Email: schoolmanagement@gmail.com</p>
          <p>Phone: +977 6767676767</p>
          <p>Location: Kathmandu, Nepal</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} SchoolSphere. All rights reserved.</p>

        <div className="footer-bottom-links">
          <a href="#privacy">Privacy Policy</a>
          <a href="#terms">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
