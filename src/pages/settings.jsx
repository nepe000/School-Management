import { useContext, useState } from "react";
import { AuthContext } from "../context/authcontext";
import { FaEye, FaEyeSlash } from "react-icons/fa";

function Settings() {
  const { mockUser, setMockUser } = useContext(AuthContext);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    const formData = new FormData(e.target);

    const currentPassword = formData.get("currentPassword");
    const newPassword = formData.get("newPassword");
    const confirmPassword = formData.get("confirmPassword");

    if (currentPassword !== mockUser.password) {
      return setError("Current password is incorrect!");
    }

    if (newPassword === currentPassword) {
      return setError(
        "New password must be different from the current password.",
      );
    }

    const regex =
      /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/;

    if (!regex.test(newPassword)) {
      return setError(
        "Password must contain at least 8 characters, an uppercase letter, a lowercase letter, a number, and a special character.",
      );
    }

    if (newPassword !== confirmPassword) {
      return setError("The passwords do not match!");
    }

    setMockUser({
      ...mockUser,
      password: newPassword,
    });

    e.target.reset();

    setSuccess("Password updated successfully!");
  };

  return (
    <div className="initial-div">
      <h2>Settings</h2>

      <div className="password-change-form">
        <form onSubmit={handleSubmit}>
          <label htmlFor="currentPassword">Current Password</label>
          <div className="password-wrapper">
            <input
              type={showCurrentPassword ? "text" : "password"}
              name="currentPassword"
              id="currentPassword"
              required
            />

            <button
              type="button"
              className="toggle-button"
              aria-label={
                showCurrentPassword
                  ? "Hide current password"
                  : "Show current password"
              }
              onClick={() => setShowCurrentPassword(!showCurrentPassword)}
            >
              {showCurrentPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>

          <label htmlFor="newPassword">New Password</label>
          <div className="password-wrapper">
            <input
              type={showNewPassword ? "text" : "password"}
              name="newPassword"
              id="newPassword"
              required
            />

            <button
              type="button"
              className="toggle-button"
              aria-label={
                showNewPassword ? "Hide new password" : "Show new password"
              }
              onClick={() => setShowNewPassword(!showNewPassword)}
            >
              {showNewPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>

          <label htmlFor="confirmPassword">Confirm New Password</label>
          <div className="password-wrapper">
            <input
              type={showConfirmPassword ? "text" : "password"}
              name="confirmPassword"
              id="confirmPassword"
              required
            />

            <button
              type="button"
              className="toggle-button"
              aria-label={
                showConfirmPassword
                  ? "Hide confirm password"
                  : "Show confirm password"
              }
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            >
              {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>
          {error && <p className="error-message">{error}</p>}
          {success && <p className="success-message">{success}</p>}
          <button type="submit">Submit</button>
        </form>
      </div>
    </div>
  );
}

export default Settings;
