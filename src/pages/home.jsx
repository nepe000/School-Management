import { AuthContext } from "../context/authcontext";
import Header from "../header/header";
import { useNavigate } from "react-router";
import { useContext } from "react";

function Home() {
  const navigate = useNavigate();
  const { isAuthenticated } = useContext(AuthContext);

  return (
    <>
      {" "}
      <Header />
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
    </>
  );
}

export default Home;
