import { Link } from "react-router-dom";
import {
  MdDashboard,
  MdAssignment,
  MdPeople,
  MdSettings,
} from "react-icons/md";

function SideBar() {
  return (
    <div className="side-bar">
      <div className="side-links">
        <Link to="/dashboard">
          <MdDashboard className="side-icon" />
          Dashboard
        </Link>
        <Link to="/assignments">
          <MdAssignment className="side-icon" />
          Assignments
        </Link>
        <Link to="/students">
          <MdPeople className="side-icon" />
          Students
        </Link>
      </div>

      <div className="side-bottom">
        <Link to="/settings">
          <MdSettings className="side-icon" />
          Settings
        </Link>
      </div>
    </div>
  );
}

export default SideBar;
