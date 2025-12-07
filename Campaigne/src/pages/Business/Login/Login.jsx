/**
 * Business Login Page
 */

import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import ArgonBox from "components/ArgonBox";
import ArgonTypography from "components/ArgonTypography";
import ArgonButton from "components/ArgonButton";
import ArgonInput from "components/ArgonInput";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Icon from "@mui/material/Icon";
import { useAuth } from "context/AuthContext";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const result = login(email, password);
    setLoading(false);

    if (result.success) {
      navigate("/business");
    } else {
      setError(result.error || "Invalid credentials");
    }
  };

  return (
    <ArgonBox
      minHeight="100vh"
      display="flex"
      alignItems="center"
      justifyContent="center"
      p={3}
      sx={{
        backgroundColor: "var(--bg-primary, #051139)",
      }}
    >
      <Card
        data-login-page
        sx={{
          maxWidth: 450,
          width: "100%",
          backgroundColor: "var(--bg-card, rgba(255, 255, 255, 0.08))",
          border: "1px solid var(--border-primary, rgba(255, 255, 255, 0.1))",
          boxShadow: "0 8px 32px rgba(0, 0, 0, 0.3)",
          "& .MuiInputBase-root": {
            backgroundColor: "transparent !important",
            background: "transparent !important",
          },
        }}
      >
        <CardContent>
          <ArgonBox textAlign="center" mb={4}>
            <Icon sx={{ fontSize: 64, color: "var(--icon-primary, #ffffff)", mb: 2 }}>
              business
            </Icon>
            <ArgonTypography variant="h4" fontWeight="bold" mb={1} color="white">
              Business Login
            </ArgonTypography>
            <ArgonTypography variant="body2" color="white" sx={{ opacity: 0.9 }}>
              Sign in to manage your campaigns
            </ArgonTypography>
          </ArgonBox>

          <form onSubmit={handleSubmit}>
            <ArgonBox mb={2}>
              <ArgonInput
                label="Email"
                type="email"
                placeholder="business@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                fullWidth
                required
                error={!!error}
                sx={{
                  backgroundColor: "transparent !important",
                  background: "transparent !important",
                  "&, & *": {
                    backgroundColor: "transparent !important",
                    background: "transparent !important",
                  },
                  "& .MuiInputBase-root": {
                    backgroundColor: "transparent !important",
                    background: "transparent !important",
                    backgroundImage: "none !important",
                    color: "var(--text-primary, #ffffff) !important",
                    borderColor: "var(--border-primary, rgba(255, 255, 255, 0.1)) !important",
                    "&::before": {
                      backgroundColor: "transparent !important",
                      background: "transparent !important",
                    },
                    "&::after": {
                      backgroundColor: "transparent !important",
                      background: "transparent !important",
                    },
                    "&:-webkit-autofill": {
                      backgroundColor: "transparent !important",
                      background: "transparent !important",
                      WebkitBoxShadow: "0 0 0 30px transparent inset !important",
                    },
                    "&:-webkit-autofill:hover": {
                      backgroundColor: "transparent !important",
                      background: "transparent !important",
                      WebkitBoxShadow: "0 0 0 30px transparent inset !important",
                    },
                    "&:-webkit-autofill:focus": {
                      backgroundColor: "transparent !important",
                      background: "transparent !important",
                      WebkitBoxShadow: "0 0 0 30px transparent inset !important",
                    },
                  },
                  "& .MuiInputBase-input": {
                    color: "var(--text-primary, #ffffff) !important",
                    backgroundColor: "transparent !important",
                    background: "transparent !important",
                    "&:-webkit-autofill": {
                      WebkitBoxShadow: "0 0 0 30px transparent inset !important",
                      WebkitTextFillColor: "var(--text-primary, #ffffff) !important",
                      backgroundColor: "transparent !important",
                      background: "transparent !important",
                      transition: "background-color 5000s ease-in-out 0s !important",
                    },
                    "&:-webkit-autofill:hover": {
                      WebkitBoxShadow: "0 0 0 30px transparent inset !important",
                      WebkitTextFillColor: "var(--text-primary, #ffffff) !important",
                      backgroundColor: "transparent !important",
                    },
                    "&:-webkit-autofill:focus": {
                      WebkitBoxShadow: "0 0 0 30px transparent inset !important",
                      WebkitTextFillColor: "var(--text-primary, #ffffff) !important",
                      backgroundColor: "transparent !important",
                    },
                    "&:-webkit-autofill:active": {
                      WebkitBoxShadow: "0 0 0 30px transparent inset !important",
                      WebkitTextFillColor: "var(--text-primary, #ffffff) !important",
                      backgroundColor: "transparent !important",
                    },
                  },
                  "& .MuiInputLabel-root": {
                    color: "var(--text-secondary, rgba(255, 255, 255, 0.9)) !important",
                  },
                  "& .MuiInputLabel-root.Mui-focused": {
                    color: "var(--input-border-focus, #5e72e4) !important",
                  },
                  "& .MuiInputBase-input::placeholder": {
                    color: "var(--input-placeholder, rgba(255, 255, 255, 0.5)) !important",
                    opacity: 1,
                  },
                }}
                style={{
                  backgroundColor: "transparent",
                  background: "transparent",
                }}
                autoComplete="off"
              />
            </ArgonBox>

            <ArgonBox mb={3}>
              <ArgonInput
                label="Password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                fullWidth
                required
                error={!!error}
                helperText={error || "Business login only: business@example.com / business123"}
                sx={{
                  backgroundColor: "transparent !important",
                  background: "transparent !important",
                  "&, & *": {
                    backgroundColor: "transparent !important",
                    background: "transparent !important",
                  },
                  "& .MuiInputBase-root": {
                    backgroundColor: "transparent !important",
                    background: "transparent !important",
                    backgroundImage: "none !important",
                    color: "var(--text-primary, #ffffff) !important",
                    borderColor: "var(--border-primary, rgba(255, 255, 255, 0.1)) !important",
                    "&::before": {
                      backgroundColor: "transparent !important",
                      background: "transparent !important",
                    },
                    "&::after": {
                      backgroundColor: "transparent !important",
                      background: "transparent !important",
                    },
                    "&:-webkit-autofill": {
                      backgroundColor: "transparent !important",
                      background: "transparent !important",
                      WebkitBoxShadow: "0 0 0 30px transparent inset !important",
                    },
                    "&:-webkit-autofill:hover": {
                      backgroundColor: "transparent !important",
                      background: "transparent !important",
                      WebkitBoxShadow: "0 0 0 30px transparent inset !important",
                    },
                    "&:-webkit-autofill:focus": {
                      backgroundColor: "transparent !important",
                      background: "transparent !important",
                      WebkitBoxShadow: "0 0 0 30px transparent inset !important",
                    },
                  },
                  "& .MuiInputBase-input": {
                    color: "var(--text-primary, #ffffff) !important",
                    backgroundColor: "transparent !important",
                    background: "transparent !important",
                    "&:-webkit-autofill": {
                      WebkitBoxShadow: "0 0 0 30px transparent inset !important",
                      WebkitTextFillColor: "var(--text-primary, #ffffff) !important",
                      backgroundColor: "transparent !important",
                      background: "transparent !important",
                      transition: "background-color 5000s ease-in-out 0s !important",
                    },
                    "&:-webkit-autofill:hover": {
                      WebkitBoxShadow: "0 0 0 30px transparent inset !important",
                      WebkitTextFillColor: "var(--text-primary, #ffffff) !important",
                      backgroundColor: "transparent !important",
                    },
                    "&:-webkit-autofill:focus": {
                      WebkitBoxShadow: "0 0 0 30px transparent inset !important",
                      WebkitTextFillColor: "var(--text-primary, #ffffff) !important",
                      backgroundColor: "transparent !important",
                    },
                    "&:-webkit-autofill:active": {
                      WebkitBoxShadow: "0 0 0 30px transparent inset !important",
                      WebkitTextFillColor: "var(--text-primary, #ffffff) !important",
                      backgroundColor: "transparent !important",
                    },
                  },
                  "& .MuiInputLabel-root": {
                    color: "var(--text-secondary, rgba(255, 255, 255, 0.9)) !important",
                  },
                  "& .MuiInputLabel-root.Mui-focused": {
                    color: "var(--input-border-focus, #5e72e4) !important",
                  },
                  "& .MuiInputBase-input::placeholder": {
                    color: "var(--input-placeholder, rgba(255, 255, 255, 0.5)) !important",
                    opacity: 1,
                  },
                }}
                style={{
                  backgroundColor: "transparent",
                  background: "transparent",
                }}
                autoComplete="off"
              />
            </ArgonBox>

            <ArgonButton
              type="submit"
              variant="gradient"
              color="info"
              fullWidth
              size="large"
              disabled={loading}
            >
              {loading ? "Signing in..." : "Sign In"}
            </ArgonButton>
          </form>

          <ArgonBox mt={3} textAlign="center">
            <ArgonTypography variant="body2" color="white" sx={{ opacity: 0.8, mb: 1 }}>
              Don't have an account?{" "}
              <Link
                to="/business/register"
                style={{ color: "var(--brand-1, #5e72e4)", textDecoration: "none" }}
              >
                Register
              </Link>
            </ArgonTypography>
            <Link to="/" style={{ textDecoration: "none" }}>
              <ArgonTypography
                variant="body2"
                color="white"
                sx={{ opacity: 0.8, "&:hover": { opacity: 1 } }}
              >
                ← Back to Home
              </ArgonTypography>
            </Link>
          </ArgonBox>
        </CardContent>
      </Card>
    </ArgonBox>
  );
}

export default Login;
