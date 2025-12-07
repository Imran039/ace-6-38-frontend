/**
 * Navbar - Navigation bar component
 */

import { Link, useNavigate } from "react-router-dom";
import PropTypes from "prop-types";
import ArgonBox from "components/ArgonBox";
import ArgonTypography from "components/ArgonTypography";
import ArgonButton from "components/ArgonButton";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Icon from "@mui/material/Icon";
import { useAuth } from "context/AuthContext";

function Navbar({ transparent = false }) {
  const { currentUser, logout, isBusiness } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <AppBar
      position="static"
      sx={{
        backgroundColor: transparent ? "transparent" : "rgba(5, 17, 57, 0.95)",
        boxShadow: transparent ? "none" : "0 2px 4px rgba(0,0,0,0.3)",
        backdropFilter: "blur(10px)",
      }}
    >
      <Toolbar>
        <ArgonBox
          component={Link}
          to="/"
          display="flex"
          alignItems="center"
          mr={3}
          sx={{ textDecoration: "none", color: "inherit" }}
        >
          <ArgonTypography variant="h5" fontWeight="bold" color="white" sx={{ opacity: 1 }}>
            Campaign Manager
          </ArgonTypography>
        </ArgonBox>

        <ArgonBox flexGrow={1} />

        <ArgonBox display="flex" gap={2} alignItems="center">
          {currentUser ? (
            <>
              {isBusiness && (
                <ArgonButton
                  component={Link}
                  to="/business"
                  variant="text"
                  color="white"
                  size="small"
                >
                  Dashboard
                </ArgonButton>
              )}
              <ArgonTypography variant="body2" color="white" sx={{ mr: 1 }}>
                {currentUser.name}
              </ArgonTypography>
              <ArgonButton variant="outlined" color="white" size="small" onClick={handleLogout}>
                Logout
              </ArgonButton>
            </>
          ) : (
            <>
              <ArgonButton component={Link} to="/" variant="text" color="white" size="small">
                Home
              </ArgonButton>
              <ArgonButton
                component={Link}
                to="/business"
                variant="outlined"
                color="white"
                size="small"
              >
                Business Login
              </ArgonButton>
            </>
          )}
        </ArgonBox>
      </Toolbar>
    </AppBar>
  );
}

Navbar.propTypes = {
  transparent: PropTypes.bool,
};

export default Navbar;
