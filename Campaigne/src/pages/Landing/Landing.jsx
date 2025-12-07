/**
 * Landing - Public landing page
 */

import { Link, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import ArgonBox from "components/ArgonBox";
import ArgonTypography from "components/ArgonTypography";
import ArgonButton from "components/ArgonButton";
import Navbar from "components/Navbar";
import Footer from "components/Footer";
import Grid from "@mui/material/Grid";
import Container from "@mui/material/Container";
import Icon from "@mui/material/Icon";
import { useCampaigns } from "hooks/useCampaigns";
import { useAuth } from "context/AuthContext";
import CampaignList from "components/CampaignList";

function Landing() {
  const { campaigns, loading } = useCampaigns({ published: true });
  const { isAuthenticated, isBusiness } = useAuth();
  const navigate = useNavigate();

  // Redirect business users to dashboard
  useEffect(() => {
    if (isAuthenticated && isBusiness) {
      navigate("/business");
    }
  }, [isAuthenticated, isBusiness, navigate]);

  if (isAuthenticated && isBusiness) {
    return null;
  }

  return (
    <ArgonBox
      display="flex"
      flexDirection="column"
      minHeight="100vh"
      sx={{
        backgroundColor: "var(--bg, #051139)",
        color: "var(--text, #ffffffcc)",
      }}
    >
      <Navbar transparent />

      <ArgonBox flexGrow={1}>
        {/* Hero Section */}
        <ArgonBox
          py={8}
          sx={{
            background:
              "linear-gradient(135deg, var(--brand-1, #5e72e4) 0%, var(--brand-2, #667eea) 100%)",
            color: "white",
          }}
        >
          <Container maxWidth="lg">
            <Grid container spacing={4} alignItems="center">
              <Grid item xs={12} md={6}>
                <ArgonTypography variant="h2" fontWeight="bold" color="white" mb={2}>
                  Campaign Management Made Simple
                </ArgonTypography>
                <ArgonTypography variant="h5" color="white" mb={4} opacity={0.9}>
                  Create, manage, and track marketing campaigns with reward incentives. Engage your
                  audience with QR codes, videos, and interactive experiences.
                </ArgonTypography>
                <ArgonBox display="flex" gap={2} flexWrap="wrap">
                  <ArgonButton
                    component={Link}
                    to="/business"
                    variant="contained"
                    color="white"
                    size="large"
                  >
                    Get Started
                  </ArgonButton>
                  <ArgonButton
                    component={Link}
                    to="/scan"
                    variant="outlined"
                    color="white"
                    size="large"
                  >
                    <Icon>qr_code_scanner</Icon>
                    &nbsp;Scan Code
                  </ArgonButton>
                </ArgonBox>
              </Grid>
              <Grid item xs={12} md={6}>
                <ArgonBox
                  borderRadius="lg"
                  overflow="hidden"
                  height="400px"
                  display="flex"
                  alignItems="center"
                  justifyContent="center"
                  bgcolor="rgba(255,255,255,0.1)"
                  sx={{
                    backgroundImage:
                      "url('https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80')",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    position: "relative",
                    "&::before": {
                      content: '""',
                      position: "absolute",
                      top: 0,
                      left: 0,
                      right: 0,
                      bottom: 0,
                      background:
                        "linear-gradient(135deg, rgba(94, 114, 228, 0.3) 0%, rgba(102, 126, 234, 0.3) 100%)",
                    },
                  }}
                >
                  <Icon sx={{ fontSize: 120, color: "rgba(255,255,255,0.3)", zIndex: 1 }}>
                    campaign
                  </Icon>
                </ArgonBox>
              </Grid>
            </Grid>
          </Container>
        </ArgonBox>

        {/* For Businesses Section */}
        <ArgonBox py={8} sx={{ backgroundColor: "var(--bg-secondary, #111c44)" }}>
          <Container maxWidth="lg">
            <ArgonBox textAlign="center" mb={6}>
              <ArgonTypography variant="h3" fontWeight="bold" color="white" mb={2}>
                For Businesses
              </ArgonTypography>
              <ArgonTypography
                variant="body1"
                color="white"
                maxWidth="600px"
                mx="auto"
                sx={{ opacity: 0.8 }}
              >
                Powerful campaign management tools to create, track, and optimize your marketing
                campaigns.
              </ArgonTypography>
            </ArgonBox>

            <Grid container spacing={4}>
              {[
                {
                  icon: "campaign",
                  title: "Create Campaigns",
                  description: "Set up campaigns with custom rewards, targeting, and assets.",
                },
                {
                  icon: "analytics",
                  title: "Track Performance",
                  description: "Monitor campaign metrics, reward claims, and engagement rates.",
                },
                {
                  icon: "qr_code",
                  title: "QR Code Integration",
                  description: "Generate and manage QR codes for easy campaign access.",
                },
                {
                  icon: "video_library",
                  title: "Video & Media",
                  description: "Upload videos and images to create engaging campaign experiences.",
                },
              ].map((feature, index) => (
                <Grid item xs={12} sm={6} md={3} key={index}>
                  <ArgonBox
                    p={3}
                    borderRadius="lg"
                    bgcolor="rgba(255, 255, 255, 0.05)"
                    textAlign="center"
                    height="100%"
                    sx={{
                      boxShadow: "var(--shadow-light, 0 2px 4px rgba(0,0,0,0.3))",
                      transition: "transform 0.2s",
                      border: "1px solid rgba(255, 255, 255, 0.1)",
                      "&:hover": {
                        transform: "translateY(-4px)",
                        bgcolor: "rgba(255, 255, 255, 0.08)",
                      },
                    }}
                  >
                    <Icon
                      sx={{
                        fontSize: 48,
                        color: "var(--brand-1, #5e72e4)",
                        mb: 2,
                        filter: "brightness(1.2)",
                      }}
                    >
                      {feature.icon}
                    </Icon>
                    <ArgonTypography variant="h6" fontWeight="bold" color="white" mb={1}>
                      {feature.title}
                    </ArgonTypography>
                    <ArgonTypography variant="body2" color="white" sx={{ opacity: 0.8 }}>
                      {feature.description}
                    </ArgonTypography>
                  </ArgonBox>
                </Grid>
              ))}
            </Grid>
          </Container>
        </ArgonBox>

        {/* For Users Section */}
        <ArgonBox py={8} sx={{ backgroundColor: "var(--bg, #051139)" }}>
          <Container maxWidth="lg">
            <ArgonBox textAlign="center" mb={6}>
              <ArgonTypography variant="h3" fontWeight="bold" color="white" mb={2}>
                For Users
              </ArgonTypography>
              <ArgonTypography
                variant="body1"
                color="white"
                maxWidth="600px"
                mx="auto"
                sx={{ opacity: 0.8 }}
              >
                Discover campaigns, scan QR codes, and claim rewards easily.
              </ArgonTypography>
            </ArgonBox>

            <Grid container spacing={4} alignItems="center">
              <Grid item xs={12} md={6}>
                <ArgonBox
                  borderRadius="lg"
                  overflow="hidden"
                  height="300px"
                  display="flex"
                  alignItems="center"
                  justifyContent="center"
                  sx={{
                    backgroundImage:
                      "url('https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&q=80')",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    position: "relative",
                    "&::before": {
                      content: '""',
                      position: "absolute",
                      top: 0,
                      left: 0,
                      right: 0,
                      bottom: 0,
                      background: "rgba(5, 17, 57, 0.7)",
                    },
                  }}
                >
                  <Icon sx={{ fontSize: 80, color: "rgba(255,255,255,0.4)", zIndex: 1 }}>
                    qr_code_scanner
                  </Icon>
                </ArgonBox>
              </Grid>
              <Grid item xs={12} md={6}>
                <ArgonTypography variant="h5" fontWeight="bold" color="white" mb={2}>
                  How It Works
                </ArgonTypography>
                {[
                  "Scan a QR code or enter a campaign code",
                  "Watch videos, fill forms, or complete actions",
                  "Claim your rewards instantly",
                ].map((step, index) => (
                  <ArgonBox display="flex" alignItems="center" mb={2} key={index}>
                    <ArgonBox
                      width="40px"
                      height="40px"
                      borderRadius="50%"
                      bgcolor="var(--brand-1, #5e72e4)"
                      color="white"
                      display="flex"
                      alignItems="center"
                      justifyContent="center"
                      mr={2}
                    >
                      <ArgonTypography variant="body2" fontWeight="bold">
                        {index + 1}
                      </ArgonTypography>
                    </ArgonBox>
                    <ArgonTypography variant="body1" color="white" sx={{ opacity: 0.9 }}>
                      {step}
                    </ArgonTypography>
                  </ArgonBox>
                ))}
                <ArgonButton
                  component={Link}
                  to="/scan"
                  variant="gradient"
                  color="info"
                  size="large"
                  sx={{ mt: 3 }}
                >
                  <Icon>qr_code_scanner</Icon>
                  &nbsp;Try It Now
                </ArgonButton>
              </Grid>
            </Grid>
          </Container>
        </ArgonBox>

        {/* Featured Campaigns */}
        {!loading && campaigns && campaigns.length > 0 && (
          <ArgonBox py={8} sx={{ backgroundColor: "var(--bg-secondary, #111c44)" }}>
            <Container maxWidth="lg">
              <ArgonBox textAlign="center" mb={6}>
                <ArgonTypography variant="h3" fontWeight="bold" color="white" mb={2}>
                  Featured Campaigns
                </ArgonTypography>
                <ArgonTypography variant="body1" color="white" sx={{ opacity: 0.8 }}>
                  Explore active campaigns and claim rewards
                </ArgonTypography>
              </ArgonBox>
              <CampaignList campaigns={campaigns.slice(0, 3)} loading={false} />
            </Container>
          </ArgonBox>
        )}
      </ArgonBox>

      <Footer />
    </ArgonBox>
  );
}

export default Landing;
