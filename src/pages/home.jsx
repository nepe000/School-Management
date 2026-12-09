import { AuthContext } from "../context/authcontext";
import Header from "../header/header";
import { useNavigate } from "react-router";
import { useContext } from "react";
import schoolImage from "../assets/school-management.webp";
import clockImage from "../assets/clock.png";
import digiImage from "../assets/digi.png";
import messImage from "../assets/mess.png";
import revenueImage from "../assets/image-4.png";
import Footer from "../components/footer";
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
        <div className="card-section">
          <div className="card savetime">
            <img src={clockImage} alt="" />
            <h2>Save Time</h2>
            <p>Save 80 hours on admin work</p>
            <p>for your school a month</p>
          </div>
          <div className="card digitisedop">
            <img src={digiImage} alt="" />
            <h2>Digitalised operations</h2>
            <p>Stay in control of your schools's</p>
            <p>operations anywhere, anytime.</p>
          </div>
          <div className="card enhanceworkflow">
            <img src={messImage} alt="" />
            <h2>Enhance workflow</h2>
            <p>Streamline tasks and improve</p>
            <p>collaboration with parents.</p>
          </div>
          <div className="card increaserev">
            <img src={revenueImage} alt="" />
            <h2>Increase Revenue</h2>
            <p>Better resources for children</p>
            <p>lead to increased revenue.</p>
          </div>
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
      <Footer />
    </>
  );
}

export default Home;
