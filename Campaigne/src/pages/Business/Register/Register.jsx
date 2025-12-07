/**
 * Business Register Page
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
import TextField from "@mui/material/TextField";
import Grid from "@mui/material/Grid";
import { useAuth } from "context/AuthContext";

function Register() {
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [description, setDescription] = useState("");
  const [businessImage, setBusinessImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    // Validation
    if (!displayName || !email || !password || !confirmPassword) {
      setError("All required fields must be filled");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    setLoading(true);

    const result = register({
      displayName,
      email,
      password,
      description: description || null,
      businessImage: imagePreview || null,
    });

    setLoading(false);

    if (result.success) {
      navigate("/business");
    } else {
      setError(result.error || "Registration failed");
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith("image/")) {
        setError("Please upload an image file");
        return;
      }
      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setError("Image size must be less than 5MB");
        return;
      }
      setBusinessImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
      setError("");
    }
  };

  const handleRemoveImage = () => {
    setBusinessImage(null);
    setImagePreview(null);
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
          maxWidth: 500,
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
              business_center
            </Icon>
            <ArgonTypography variant="h4" fontWeight="bold" mb={1} color="white">
              Business Registration
            </ArgonTypography>
            <ArgonTypography variant="body2" color="white" sx={{ opacity: 0.9 }}>
              Create your business account to manage campaigns
            </ArgonTypography>
          </ArgonBox>

          <form onSubmit={handleSubmit}>
            <ArgonBox mb={2}>
              <ArgonInput
                label="Business Name"
                type="text"
                placeholder="Enter your business name"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                fullWidth
                required
                error={!!error && !displayName}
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
              />
            </ArgonBox>

            <ArgonBox mb={2}>
              <ArgonInput
                label="Email"
                type="email"
                placeholder="business@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                fullWidth
                required
                error={!!error && !email}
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
              />
            </ArgonBox>

            <ArgonBox mb={2}>
              <ArgonInput
                label="Password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                fullWidth
                required
                error={!!error && !password}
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
              />
            </ArgonBox>

            <ArgonBox mb={2}>
              <ArgonInput
                label="Confirm Password"
                type="password"
                placeholder="Confirm your password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                fullWidth
                required
                error={!!error && password !== confirmPassword}
                helperText={error && password !== confirmPassword ? error : ""}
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
              />
            </ArgonBox>

            <ArgonBox mb={3}>
              <ArgonTypography variant="body2" fontWeight="medium" color="white" mb={1} sx={{ fontSize: "0.875rem" }}>
                Description (Optional)
              </ArgonTypography>
              <TextField
                multiline
                rows={3}
                placeholder="Brief description of your business"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                fullWidth
                variant="outlined"
                sx={{
                  "& .MuiInputBase-root": {
                    color: "var(--input-text, #ffffff) !important",
                    backgroundColor: "transparent !important",
                    background: "transparent !important",
                    backgroundImage: "none !important",
                    fontSize: "0.875rem !important",
                    "& fieldset": {
                      borderColor: "var(--input-border, rgba(255, 255, 255, 0.1)) !important",
                    },
                    "&:hover fieldset": {
                      borderColor: "var(--input-border, rgba(255, 255, 255, 0.2)) !important",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "var(--input-border-focus, #5e72e4) !important",
                    },
                    "&::before": {
                      backgroundColor: "transparent !important",
                      background: "transparent !important",
                    },
                    "&::after": {
                      backgroundColor: "transparent !important",
                      background: "transparent !important",
                    },
                  },
                  "& .MuiInputBase-input": {
                    color: "var(--input-text, #ffffff) !important",
                    backgroundColor: "transparent !important",
                    background: "transparent !important",
                    fontSize: "0.875rem !important",
                    lineHeight: "1.5 !important",
                  },
                  "& .MuiInputBase-inputMultiline": {
                    color: "var(--input-text, #ffffff) !important",
                    backgroundColor: "transparent !important",
                    background: "transparent !important",
                    fontSize: "0.875rem !important",
                    lineHeight: "1.5 !important",
                    padding: "10px 12px !important",
                    textAlign: "left !important",
                  },
                  "& .MuiInputBase-input::placeholder": {
                    color: "var(--input-placeholder, rgba(255, 255, 255, 0.5)) !important",
                    opacity: 1,
                    fontSize: "0.875rem !important",
                  },
                  "& .MuiInputBase-inputMultiline::placeholder": {
                    color: "var(--input-placeholder, rgba(255, 255, 255, 0.5)) !important",
                    opacity: 1,
                    fontSize: "0.875rem !important",
                    textAlign: "left !important",
                  },
                }}
                style={{
                  backgroundColor: "transparent",
                  background: "transparent",
                }}
              />
            </ArgonBox>

            <ArgonBox mb={3}>
              <ArgonTypography variant="body2" fontWeight="medium" color="white" mb={1}>
                Business Image (Optional)
              </ArgonTypography>
              <Grid container spacing={2}>
                <Grid item xs={12} md={imagePreview ? 6 : 12}>
                  <ArgonButton component="label" variant="outlined" color="info" fullWidth>
                    <Icon sx={{ color: "var(--icon-primary, #ffffff)" }}>upload</Icon>
                    &nbsp;{imagePreview ? "Change Image" : "Upload Business Image"}
                    <input
                      type="file"
                      hidden
                      accept="image/*"
                      onChange={handleImageChange}
                    />
                  </ArgonButton>
                </Grid>
                {imagePreview && (
                  <Grid item xs={12} md={6}>
                    <ArgonBox
                      position="relative"
                      borderRadius="lg"
                      overflow="hidden"
                      border="1px solid"
                      borderColor="var(--border-primary, rgba(255, 255, 255, 0.1))"
                      bgcolor="var(--bg-secondary, rgba(255, 255, 255, 0.05))"
                      sx={{
                        "& img": {
                          width: "100%",
                          height: "150px",
                          objectFit: "cover",
                        },
                      }}
                    >
                      <img src={imagePreview} alt="Business preview" />
                      <ArgonButton
                        variant="gradient"
                        color="error"
                        size="small"
                        onClick={handleRemoveImage}
                        sx={{
                          position: "absolute",
                          top: 8,
                          right: 8,
                          minWidth: "auto",
                          width: "32px",
                          height: "32px",
                          borderRadius: "50%",
                          p: 0,
                        }}
                      >
                        <Icon fontSize="small">close</Icon>
                      </ArgonButton>
                    </ArgonBox>
                  </Grid>
                )}
              </Grid>
            </ArgonBox>

            {error && (
              <ArgonBox mb={2}>
                <ArgonTypography variant="body2" color="error" sx={{ textAlign: "center" }}>
                  {error}
                </ArgonTypography>
              </ArgonBox>
            )}

            <ArgonButton
              type="submit"
              variant="gradient"
              color="info"
              fullWidth
              size="large"
              disabled={loading}
            >
              {loading ? "Registering..." : "Register"}
            </ArgonButton>
          </form>

          <ArgonBox mt={3} textAlign="center">
            <ArgonTypography variant="body2" color="white" sx={{ opacity: 0.8, mb: 1 }}>
              Already have an account?{" "}
              <Link to="/business/login" style={{ color: "var(--brand-1, #5e72e4)", textDecoration: "none" }}>
                Sign In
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

export default Register;

