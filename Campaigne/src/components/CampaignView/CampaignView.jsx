/**
 * CampaignView - Component for viewing a single campaign in detail
 */

import { useState } from "react";
import PropTypes from "prop-types";
import ArgonBox from "components/ArgonBox";
import ArgonTypography from "components/ArgonTypography";
import ArgonButton from "components/ArgonButton";
import ArgonBadge from "components/ArgonBadge";
import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CircularProgress from "@mui/material/CircularProgress";
import Icon from "@mui/material/Icon";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import LinearProgress from "@mui/material/LinearProgress";

function CampaignView({ campaign, loading, error, onClaimReward, isPublic = false }) {
  const [claiming, setClaiming] = useState(null);

  if (loading) {
    return (
      <ArgonBox display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <CircularProgress />
      </ArgonBox>
    );
  }

  if (error) {
    return (
      <ArgonBox p={3} borderRadius="lg" bgColor="error" color="white" textAlign="center">
        <ArgonTypography variant="h6">Error loading campaign</ArgonTypography>
        <ArgonTypography variant="body2">{error}</ArgonTypography>
      </ArgonBox>
    );
  }

  if (!campaign) {
    return (
      <ArgonBox
        p={3}
        borderRadius="lg"
        bgcolor="rgba(255, 255, 255, 0.05)"
        textAlign="center"
        sx={{ border: "1px solid rgba(255, 255, 255, 0.1)" }}
      >
        <ArgonTypography variant="h6" color="white" sx={{ opacity: 0.9 }}>
          Campaign not found
        </ArgonTypography>
      </ArgonBox>
    );
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const handleClaim = async (rewardId) => {
    setClaiming(rewardId);
    try {
      if (onClaimReward) {
        await onClaimReward(campaign.id, rewardId);
      }
    } finally {
      setClaiming(null);
    }
  };

  return (
    <Grid container spacing={3}>
      <Grid item xs={12}>
        <Card>
          {campaign.asset?.src && (
            <ArgonBox
              position="relative"
              height="400px"
              borderRadius="lg"
              overflow="hidden"
              mb={3}
              className={campaign.asset.type === "video" ? "video-overlay" : ""}
            >
              {campaign.asset.type === "image" ? (
                <img
                  src={campaign.asset.src}
                  alt={campaign.title}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                  }}
                />
              ) : (
                <video
                  src={campaign.asset.src}
                  controls
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                  }}
                />
              )}
              {isPublic && campaign.asset.type === "video" && (
                <ArgonBox
                  className="video-overlay-content"
                  p={3}
                  position="absolute"
                  bottom={0}
                  left={0}
                  right={0}
                >
                  <ArgonTypography variant="h4" color="white" fontWeight="bold">
                    {campaign.title}
                  </ArgonTypography>
                </ArgonBox>
              )}
            </ArgonBox>
          )}

          <CardContent>
            <ArgonBox display="flex" justifyContent="space-between" alignItems="flex-start" mb={2}>
              <ArgonTypography variant="h3" fontWeight="bold" color="white">
                {campaign.title}
              </ArgonTypography>
              {!isPublic && (
                <ArgonBadge
                  variant="contained"
                  color={campaign.published ? "success" : "warning"}
                  badgeContent={campaign.published ? "Published" : "Draft"}
                />
              )}
            </ArgonBox>

            {campaign.description && (
              <ArgonTypography variant="body1" color="white" mb={3} sx={{ opacity: 0.9 }}>
                {campaign.description}
              </ArgonTypography>
            )}

            <Grid container spacing={2} mb={3}>
              <Grid item xs={12} sm={6} md={3}>
                <ArgonTypography
                  variant="caption"
                  color="white"
                  fontWeight="medium"
                  sx={{ opacity: 0.8 }}
                >
                  Start Date
                </ArgonTypography>
                <ArgonTypography variant="body2" color="white">
                  {formatDate(campaign.startDate)}
                </ArgonTypography>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <ArgonTypography
                  variant="caption"
                  color="white"
                  fontWeight="medium"
                  sx={{ opacity: 0.8 }}
                >
                  End Date
                </ArgonTypography>
                <ArgonTypography variant="body2" color="white">
                  {formatDate(campaign.endDate)}
                </ArgonTypography>
              </Grid>
              {campaign.budget && (
                <Grid item xs={12} sm={6} md={3}>
                  <ArgonTypography
                    variant="caption"
                    color="white"
                    fontWeight="medium"
                    sx={{ opacity: 0.8 }}
                  >
                    Budget
                  </ArgonTypography>
                  <ArgonTypography variant="body2" color="white">
                    ${campaign.budget.toLocaleString()}
                  </ArgonTypography>
                </Grid>
              )}
            </Grid>
          </CardContent>
        </Card>
      </Grid>

      <Grid item xs={12}>
        <Card>
          <CardContent>
            <ArgonTypography variant="h5" fontWeight="bold" mb={3} color="white">
              Rewards
            </ArgonTypography>

            {!campaign.rewards || campaign.rewards.length === 0 ? (
              <ArgonBox
                p={3}
                textAlign="center"
                bgcolor="rgba(255, 255, 255, 0.05)"
                borderRadius="lg"
                sx={{ border: "1px solid rgba(255, 255, 255, 0.1)" }}
              >
                <ArgonTypography variant="body2" color="white" sx={{ opacity: 0.9 }}>
                  No rewards configured for this campaign.
                </ArgonTypography>
              </ArgonBox>
            ) : (
              <Paper sx={{ overflow: "hidden", p: 0 }}>
                {/* Header Row */}
                <ArgonBox
                  sx={{
                    display: "grid",
                    gridTemplateColumns: isPublic ? "25% 20% 15% 25% 15%" : "25% 20% 15% 40%",
                    width: "100%",
                    backgroundColor: "rgba(255, 255, 255, 0.05)",
                    borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
                  }}
                >
                  <ArgonBox
                    sx={{
                      padding: "16px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "left",
                    }}
                  >
                    <ArgonTypography variant="body2" fontWeight="bold" color="white">
                      Trigger
                    </ArgonTypography>
                  </ArgonBox>
                  <ArgonBox
                    sx={{
                      padding: "16px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <ArgonTypography variant="body2" fontWeight="bold" color="white">
                      Reward
                    </ArgonTypography>
                  </ArgonBox>
                  <ArgonBox
                    sx={{
                      padding: "16px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <ArgonTypography variant="body2" fontWeight="bold" color="white">
                      Amount
                    </ArgonTypography>
                  </ArgonBox>
                  <ArgonBox
                    sx={{
                      padding: "16px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "right",
                    }}
                  >
                    <ArgonTypography variant="body2" fontWeight="bold" color="white">
                      Progress
                    </ArgonTypography>
                  </ArgonBox>
                  {isPublic && (
                    <ArgonBox
                      sx={{
                        padding: "16px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <ArgonTypography variant="body2" fontWeight="bold" color="white">
                        Action
                      </ArgonTypography>
                    </ArgonBox>
                  )}
                </ArgonBox>

                {/* Body Rows */}
                {campaign.rewards.map((reward) => {
                  const progress = reward.limit > 0 ? (reward.claimed / reward.limit) * 100 : 0;
                  const isAvailable = reward.claimed < reward.limit;
                  const isClaiming = claiming === reward.id;

                  return (
                    <ArgonBox
                      key={reward.id}
                      sx={{
                        display: "grid",
                        gridTemplateColumns: isPublic ? "25% 20% 15% 25% 15%" : "25% 20% 15% 40%",
                        width: "100%",
                        borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
                        "&:last-child": {
                          borderBottom: "none",
                        },
                      }}
                    >
                      <ArgonBox
                        sx={{
                          padding: "16px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "left",
                        }}
                      >
                        <ArgonTypography variant="body2" fontWeight="medium" color="white">
                          {reward.label}
                        </ArgonTypography>
                      </ArgonBox>
                      <ArgonBox
                        sx={{
                          padding: "16px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <ArgonTypography variant="body2" color="white" sx={{ opacity: 0.8 }}>
                          {reward.trigger}
                        </ArgonTypography>
                      </ArgonBox>
                      <ArgonBox
                        sx={{
                          padding: "16px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <ArgonTypography variant="body2" fontWeight="bold" color="success">
                          ${reward.amount}
                        </ArgonTypography>
                      </ArgonBox>
                      <ArgonBox
                        sx={{
                          padding: "16px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "right",
                        }}
                      >
                        <ArgonBox>
                          <ArgonTypography variant="caption" color="white" sx={{ opacity: 0.8 }}>
                            {reward.claimed} / {reward.limit} claimed
                          </ArgonTypography>
                          <LinearProgress variant="determinate" value={progress} sx={{ mt: 0.5 }} />
                        </ArgonBox>
                      </ArgonBox>
                      {isPublic && (
                        <ArgonBox
                          sx={{
                            padding: "16px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <ArgonButton
                            variant="gradient"
                            color="success"
                            size="small"
                            onClick={() => handleClaim(reward.id)}
                            disabled={!isAvailable || isClaiming}
                          >
                            {isClaiming ? (
                              <>
                                <CircularProgress size={16} sx={{ mr: 1 }} />
                                Claiming...
                              </>
                            ) : (
                              <>
                                <Icon fontSize="small" sx={{ color: "white" }}>
                                  card_giftcard
                                </Icon>
                                &nbsp;Claim
                              </>
                            )}
                          </ArgonButton>
                        </ArgonBox>
                      )}
                    </ArgonBox>
                  );
                })}
              </Paper>
            )}
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
}

CampaignView.propTypes = {
  campaign: PropTypes.object,
  loading: PropTypes.bool,
  error: PropTypes.string,
  onClaimReward: PropTypes.func,
  isPublic: PropTypes.bool,
};

export default CampaignView;
