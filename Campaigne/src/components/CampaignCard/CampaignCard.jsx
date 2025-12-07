/**
 * CampaignCard - Card component for displaying campaign information
 */

import { Link } from "react-router-dom";
import PropTypes from "prop-types";
import ArgonBox from "components/ArgonBox";
import ArgonTypography from "components/ArgonTypography";
import ArgonButton from "components/ArgonButton";
import ArgonBadge from "components/ArgonBadge";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Icon from "@mui/material/Icon";

function CampaignCard({ campaign, onDelete, showActions = false }) {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const totalRewards = campaign.rewards?.length || 0;
  const totalClaimed = campaign.rewards?.reduce((sum, r) => sum + (r.claimed || 0), 0) || 0;

  return (
    <Card
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        backgroundColor: "rgba(255, 255, 255, 0.05)",
        border: "1px solid rgba(255, 255, 255, 0.1)",
        transition: "transform 0.2s, box-shadow 0.2s",
        "&:hover": {
          transform: "translateY(-4px)",
          boxShadow: "0 8px 16px rgba(0, 0, 0, 0.3)",
          backgroundColor: "rgba(255, 255, 255, 0.08)",
        },
      }}
    >
      <CardMedia
        component="img"
        height="200"
        image={
          campaign.asset?.src ||
          "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80"
        }
        alt={campaign.title}
        sx={{
          objectFit: "cover",
          backgroundColor: "rgba(255, 255, 255, 0.1)",
        }}
      />

      <CardContent sx={{ flexGrow: 1, display: "flex", flexDirection: "column" }}>
        <ArgonBox display="flex" justifyContent="space-between" alignItems="flex-start" mb={1}>
          <ArgonTypography variant="h5" fontWeight="bold" color="white">
            {campaign.title}
          </ArgonTypography>
          {campaign.published ? (
            <ArgonBadge variant="contained" color="success" badgeContent="Published" />
          ) : (
            <ArgonBadge variant="contained" color="warning" badgeContent="Draft" />
          )}
        </ArgonBox>

        <ArgonTypography variant="body2" color="white" mb={2} sx={{ flexGrow: 1, opacity: 0.9 }}>
          {campaign.description || "No description provided."}
        </ArgonTypography>

        <ArgonBox mb={2}>
          <ArgonTypography
            variant="caption"
            color="white"
            fontWeight="medium"
            sx={{ opacity: 0.8 }}
          >
            Period: {formatDate(campaign.startDate)} - {formatDate(campaign.endDate)}
          </ArgonTypography>
          <br />
          <ArgonTypography
            variant="caption"
            color="white"
            fontWeight="medium"
            sx={{ opacity: 0.8 }}
          >
            Rewards: {totalRewards} types • {totalClaimed} claimed
          </ArgonTypography>
          {campaign.budget && (
            <>
              <br />
              <ArgonTypography
                variant="caption"
                color="white"
                fontWeight="medium"
                sx={{ opacity: 0.8 }}
              >
                Budget: ${campaign.budget.toLocaleString()}
              </ArgonTypography>
            </>
          )}
        </ArgonBox>

        {showActions && (
          <ArgonBox display="flex" gap={1} mt="auto">
            <ArgonButton
              component={Link}
              to={`/business/campaigns/${campaign.id}/view`}
              variant="outlined"
              color="info"
              size="small"
              fullWidth
            >
              <Icon fontSize="small" sx={{ color: "var(--icon-primary, #ffffff)" }}>
                visibility
              </Icon>
              &nbsp;View
            </ArgonButton>
            <ArgonButton
              component={Link}
              to={`/business/campaigns/${campaign.id}/edit`}
              variant="outlined"
              color="info"
              size="small"
              fullWidth
            >
              <Icon fontSize="small" sx={{ color: "var(--icon-primary, #ffffff)" }}>
                edit
              </Icon>
              &nbsp;Edit
            </ArgonButton>
            {onDelete && (
              <ArgonButton
                variant="outlined"
                color="error"
                size="small"
                onClick={() => onDelete(campaign.id)}
              >
                <Icon fontSize="small" sx={{ color: "var(--icon-error, #f5365c)" }}>
                  delete
                </Icon>
              </ArgonButton>
            )}
          </ArgonBox>
        )}

        {!showActions && (
          <ArgonButton
            component={Link}
            to={`/campaign/${campaign.id}`}
            variant="gradient"
            color="info"
            fullWidth
            sx={{ mt: "auto" }}
          >
            View Campaign
            <Icon sx={{ ml: 1, color: "white" }}>arrow_forward</Icon>
          </ArgonButton>
        )}
      </CardContent>
    </Card>
  );
}

CampaignCard.propTypes = {
  campaign: PropTypes.shape({
    id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    description: PropTypes.string,
    asset: PropTypes.shape({
      type: PropTypes.oneOf(["image", "video"]),
      src: PropTypes.string,
    }),
    startDate: PropTypes.string.isRequired,
    endDate: PropTypes.string.isRequired,
    rewards: PropTypes.arrayOf(
      PropTypes.shape({
        id: PropTypes.string,
        trigger: PropTypes.string,
        label: PropTypes.string,
        amount: PropTypes.number,
        limit: PropTypes.number,
        claimed: PropTypes.number,
      })
    ),
    budget: PropTypes.number,
    published: PropTypes.bool,
  }).isRequired,
  onDelete: PropTypes.func,
  showActions: PropTypes.bool,
};

export default CampaignCard;
