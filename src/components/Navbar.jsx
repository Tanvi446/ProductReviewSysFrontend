import { useNavigate } from "react-router-dom";
import "../styles/navbar.css";

function Navbar({ showBackButton = false }) {

  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  const handleBack = () => {
    navigate("/dashboard");
  };

  return (

    <div className="navbar">

      <h2 className="navbar-title"> ABC Ltd </h2>

      <div className="navbar-buttons">

        {
          showBackButton && (

            <button
              onClick={handleBack}
              style={{
                marginRight: "10px"
              }}
            >
              Back
            </button>

          )
        }

        <button
          onClick={handleLogout}
        >
          Logout
        </button>

      </div>

    </div>

  );
}

export default Navbar;