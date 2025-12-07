/**
 * Public Campaign View - Public-facing campaign page for claiming rewards
 */

import { useParams, Link } from "react-router-dom";
import ArgonBox from "components/ArgonBox";
import ArgonTypography from "components/ArgonTypography";
import ArgonButton from "components/ArgonButton";
import Navbar from "components/Navbar";
import Footer from "components/Footer";
import Icon from "@mui/material/Icon";
import Container from "@mui/material/Container";
import { useCampaign } from "hooks/useCampaign";
import { useBusinessCampaigns } from "hooks/useBusinessCampaigns";
import CampaignView from "components/CampaignView";
import { useState } from "react";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";

function PublicCampaignView() {
  const { id } = useParams();
  const { campaign, loading, error } = useCampaign(id);
  const { claimReward } = useBusinessCampaigns();
  const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" });

  const handleClaimReward = async (campaignId, rewardId) => {
    const result = await claimReward(campaignId, rewardId);
    if (result.success) {
      setSnackbar({
        open: true,
        message: "Reward claimed successfully!",
        severity: "success",
      });
      // Refresh campaign data
      window.location.reload();
    } else {
      setSnackbar({
        open: true,
        message: result.error || "Failed to claim reward",
        severity: "error",
      });
    }
  };

  return (
    <ArgonBox
      display="flex"
      flexDirection="column"
      minHeight="100vh"
      sx={{ backgroundColor: "var(--bg, #ffffff)" }}
    >
      <Navbar />
      
      <ArgonBox flexGrow={1} py={4}>
        <Container maxWidth="lg">
          <ArgonBox mb={3}>
            <ArgonButton
              component={Link}
              to="/"
              variant="outlined"
              color="info"
              size="small"
            >
              <Icon>arrow_back</Icon>
              &nbsp;Back to Home
            </ArgonButton>
          </ArgonBox>

          <CampaignView
            campaign={campaign}
            loading={loading}
            error={error}
            onClaimReward={handleClaimReward}
            isPublic={true}
          />
        </Container>
      </ArgonBox>

      <Footer />

      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert severity={snackbar.severity} onClose={() => setSnackbar({ ...snackbar, open: false })}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </ArgonBox>
  );
}

export default PublicCampaignView;

