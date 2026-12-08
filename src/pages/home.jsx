import { AuthContext } from "../context/authcontext";
import Header from "../header/header";
import { useNavigate } from "react-router";
import { useContext } from "react";
import schoolImage from "../assets/school-management.webp";
import trustedByLogo from "../assets/logonew.png";
function Home() {
  const navigate = useNavigate();
  const { isAuthenticated } = useContext(AuthContext);

  return (
    <>
      <Header />
      <div className="homepage">
        <div className="homepage-top">
          <div className="organization-intro">
            <div className="intro-text">
              <p>Welcome to School Management System</p>
              <h1>Simplify your</h1>
              <h1>School operations.</h1>
              <h3>
                Empowering schools and families to focus on what's important –
              </h3>
              <h3>nurturing children, with less paperwork.</h3>
            </div>
            <div className="intro-img">
              <img src={schoolImage} alt="Smiling lady and kid" />
            </div>
          </div>
        </div>
        <div className="support-tag">
          <img src={trustedByLogo} alt="Logo" />
          <h1> 200,000+ children, 2000+ schools, 10+ countries</h1>
        </div>

        <div className="initial-div">
          {isAuthenticated && (
            <button
              onClick={() => navigate("/dashboard")}
              className="navigate-button"
            >
              Return to Dashboard
            </button>
          )}
        </div>
      </div>
    </>
  );
}

export default Home;
