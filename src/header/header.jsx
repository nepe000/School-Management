import { Link } from "react-router";
import { CgLogOut } from "react-icons/cg";
import { MdOutlineLogin } from "react-icons/md";
import { AuthContext } from "../context/authcontext";
import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { FaHome } from "react-icons/fa";
import { MdSchool } from "react-icons/md";
const Header = () => {
  const navigate = useNavigate();
  const { logout, isAuthenticated } = useContext(AuthContext);

  return (
    <>
      <div className="header">
        <div className="main-header">
          <div className="header-icons-div">
            <div className="header-logo">
              <MdSchool className="side-icon" />
              <span>SM Info.</span>
            </div>

            <div className="home-div">
              <Link to="/home">
                <FaHome />
              </Link>
            </div>
          </div>

          <div className="header-buttons">
            {!isAuthenticated && (
              <button
                onClick={() => navigate("/login")}
                className="login-button"
              >
                <span>Login</span>
                <MdOutlineLogin className="actual-icon" />
              </button>
            )}

            {isAuthenticated && (
              <button onClick={logout} className="logout-button">
                <span>Logout</span>
                <CgLogOut className="actual-icon" />
              </button>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
