/**
 * CampaignList - List component for displaying multiple campaigns
 */

import { useState } from "react";
import PropTypes from "prop-types";
import ArgonBox from "components/ArgonBox";
import ArgonTypography from "components/ArgonTypography";
import Grid from "@mui/material/Grid";
import CampaignCard from "components/CampaignCard";
import CircularProgress from "@mui/material/CircularProgress";

function CampaignList({
  campaigns,
  loading,
  error,
  onDelete,
  showActions = false,
  emptyMessage = "No campaigns found.",
}) {
  if (loading) {
    return (
      <ArgonBox display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <CircularProgress sx={{ color: "var(--icon-primary, #ffffff)" }} />
      </ArgonBox>
    );
  }

  if (error) {
    return (
      <ArgonBox
        p={3}
        borderRadius="lg"
        bgcolor="rgba(245, 54, 92, 0.2)"
        color="white"
        textAlign="center"
        sx={{ border: "1px solid rgba(245, 54, 92, 0.5)" }}
      >
        <ArgonTypography variant="h6" color="white">
          Error loading campaigns
        </ArgonTypography>
        <ArgonTypography variant="body2" color="white" sx={{ opacity: 0.9 }}>
          {error}
        </ArgonTypography>
      </ArgonBox>
    );
  }

  if (!campaigns || campaigns.length === 0) {
    return (
      <ArgonBox
        p={4}
        borderRadius="lg"
        bgcolor="rgba(255, 255, 255, 0.05)"
        textAlign="center"
        sx={{ border: "1px solid rgba(255, 255, 255, 0.1)" }}
      >
        <ArgonTypography variant="h6" color="white" sx={{ opacity: 0.9 }}>
          {emptyMessage}
        </ArgonTypography>
      </ArgonBox>
    );
  }

  return (
    <Grid container spacing={3}>
      {campaigns.map((campaign) => (
        <Grid item xs={12} sm={6} md={4} key={campaign.id}>
          <CampaignCard campaign={campaign} onDelete={onDelete} showActions={showActions} />
        </Grid>
      ))}
    </Grid>
  );
}

CampaignList.propTypes = {
  campaigns: PropTypes.arrayOf(PropTypes.object),
  loading: PropTypes.bool,
  error: PropTypes.string,
  onDelete: PropTypes.func,
  showActions: PropTypes.bool,
  emptyMessage: PropTypes.string,
};

export default CampaignList;
