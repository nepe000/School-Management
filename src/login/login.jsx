import { useState } from "react";
import { useContext } from "react";
import { AuthContext } from "../context/authcontext";
import { Link, useNavigate } from "react-router-dom";
import { FaGraduationCap, FaEye, FaEyeSlash } from "react-icons/fa";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const auth = useContext(AuthContext);
  const { login } = auth;

  const navigate = useNavigate();

  const handleEmailChange = (e) => {
    setEmail(e.target.value);
  };
  const handlePasswordChange = (e) => {
    setPassword(e.target.value);
  };

  const mockUser = {
    email: "nsujal806@gmail.com",
    password: "12345!Aa",
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    debugger;
    if (!isPasswordValid) {
      return setError(
        "Invalid Password, Password must be at least 8 characters long and include an uppercase letter, a lowercase letter, a number, and a special character",
      );
    }
    if (mockUser.email !== email) {
      return setError("This users email  isnt recognized");
    }
    if (mockUser.password !== password) {
      return setError("This users password  isnt recognized");
    }

    setError("");
    const mockToken = "mock-jwt-token-123";

    login({ token: mockToken });

    navigate("/assignments");
  };

  const regex =
    /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/;
  const isPasswordValid = regex.test(password);
  return (
    <>
      <div className="login-form-main">
        <Link to="/" className="logo">
          <FaGraduationCap />
        </Link>
        <div className="main-heading">
          <h1>Welcome Back</h1>
        </div>
        <div className="sub-heading">
          <p>Sign in with school management account</p>
        </div>
        <form onSubmit={handleSubmit} className="main-form">
          <div className="inner-form">
            <h1>Sign In</h1>
            <p>Enter your credentials to access your account</p>
          </div>
          <div className="main-email">
            <label htmlFor="email">Email</label>
            <input
              onChange={handleEmailChange}
              value={email}
              type="email"
              id="email"
              name="email"
            />
          </div>
          <div className="main-password">
            <label htmlFor="password">Password</label>
            <div></div>
            <div className="password-wrapper">
              <input
                onChange={handlePasswordChange}
                value={password}
                type={showPassword ? "text" : "password"}
                id="password"
                name="password"
              />
              <button
                className="toggle-button"
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
            {error && <p className="error-message">{error}</p>}
          </div>
          <div className="fyp-section">
            <a href="">Forgot your password?</a>
          </div>
          <div className="button">
            <button type="submit">Sign In</button>
          </div>
        </form>
      </div>
    </>
  );
};

export default Login;
