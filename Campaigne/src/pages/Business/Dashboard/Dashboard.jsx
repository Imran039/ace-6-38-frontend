/**
 * Business Dashboard - Main dashboard for business users
 */

import { Link } from "react-router-dom";
import ArgonBox from "components/ArgonBox";
import ArgonTypography from "components/ArgonTypography";
import ArgonButton from "components/ArgonButton";
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";
import Footer from "components/Footer";
import Grid from "@mui/material/Grid";
import Icon from "@mui/material/Icon";
import MiniStatisticsCard from "examples/Cards/StatisticsCards/MiniStatisticsCard";
import { useCampaigns } from "hooks/useCampaigns";

function Dashboard() {
  const { campaigns, loading } = useCampaigns();

  const totalCampaigns = campaigns?.length || 0;
  const publishedCampaigns = campaigns?.filter((c) => c.published).length || 0;
  const totalBudget = campaigns?.reduce((sum, c) => sum + (c.budget || 0), 0) || 0;
  const totalRewards = campaigns?.reduce((sum, c) => sum + (c.rewards?.length || 0), 0) || 0;

  return (
    <DashboardLayout bgColor="dark">
      <DashboardNavbar />
      <ArgonBox py={3} sx={{ backgroundColor: "var(--bg, #051139)", minHeight: "100vh" }}>
        <Grid container spacing={3}>
          <Grid item xs={12}>
            <ArgonBox display="flex" justifyContent="space-between" alignItems="center" mb={3}>
              <ArgonTypography variant="h4" fontWeight="bold" color="white">
                Dashboard
              </ArgonTypography>
              <ArgonButton
                component={Link}
                to="/business/campaigns/new"
                variant="gradient"
                color="info"
              >
                <Icon sx={{ color: "var(--icon-primary, #ffffff)" }}>add</Icon>
                &nbsp;New Campaign
              </ArgonButton>
            </ArgonBox>
          </Grid>

          <Grid item xs={12} sm={6} lg={3}>
            <MiniStatisticsCard
              title={{ text: "Total Campaigns" }}
              count={totalCampaigns}
              percentage={{ color: "success", text: "" }}
              icon={{ color: "info", component: "campaign" }}
            />
          </Grid>

          <Grid item xs={12} sm={6} lg={3}>
            <MiniStatisticsCard
              title={{ text: "Published" }}
              count={publishedCampaigns}
              percentage={{ color: "success", text: "" }}
              icon={{ color: "success", component: "check_circle" }}
            />
          </Grid>

          <Grid item xs={12} sm={6} lg={3}>
            <MiniStatisticsCard
              title={{ text: "Total Budget" }}
              count={`$${(totalBudget / 1000).toFixed(0)}k`}
              percentage={{ color: "success", text: "" }}
              icon={{ color: "warning", component: "attach_money" }}
            />
          </Grid>

          <Grid item xs={12} sm={6} lg={3}>
            <MiniStatisticsCard
              title={{ text: "Reward Types" }}
              count={totalRewards}
              percentage={{ color: "success", text: "" }}
              icon={{ color: "error", component: "card_giftcard" }}
            />
          </Grid>

          <Grid item xs={12}>
            <ArgonBox
              p={3}
              borderRadius="lg"
              bgcolor="rgba(255, 255, 255, 0.05)"
              sx={{
                boxShadow: "0 2px 4px rgba(0,0,0,0.3)",
                border: "1px solid rgba(255, 255, 255, 0.1)",
              }}
            >
              <ArgonBox display="flex" justifyContent="space-between" alignItems="center" mb={3}>
                <ArgonTypography variant="h5" fontWeight="bold" color="white">
                  Recent Campaigns
                </ArgonTypography>
                <ArgonButton
                  component={Link}
                  to="/business/campaigns"
                  variant="text"
                  color="info"
                  size="small"
                >
                  View All
                  <Icon sx={{ ml: 1, color: "var(--icon-primary, #ffffff)" }}>arrow_forward</Icon>
                </ArgonButton>
              </ArgonBox>

              {loading ? (
                <ArgonBox textAlign="center" py={4}>
                  <ArgonTypography variant="body2" color="white" sx={{ opacity: 0.8 }}>
                    Loading campaigns...
                  </ArgonTypography>
                </ArgonBox>
              ) : campaigns && campaigns.length > 0 ? (
                <ArgonBox>
                  {campaigns.slice(0, 5).map((campaign) => (
                    <ArgonBox
                      key={campaign.id}
                      p={2}
                      mb={2}
                      borderRadius="lg"
                      bgcolor="rgba(255, 255, 255, 0.05)"
                      display="flex"
                      justifyContent="space-between"
                      alignItems="center"
                      sx={{ border: "1px solid rgba(255, 255, 255, 0.1)" }}
                    >
                      <ArgonBox>
                        <ArgonTypography variant="h6" fontWeight="medium" color="white">
                          {campaign.title}
                        </ArgonTypography>
                        <ArgonTypography variant="caption" color="white" sx={{ opacity: 0.7 }}>
                          {new Date(campaign.startDate).toLocaleDateString()} -{" "}
                          {new Date(campaign.endDate).toLocaleDateString()}
                        </ArgonTypography>
                      </ArgonBox>
                      <ArgonButton
                        component={Link}
                        to={`/business/campaigns/${campaign.id}/view`}
                        variant="text"
                        color="info"
                        size="small"
                      >
                        View
                      </ArgonButton>
                    </ArgonBox>
                  ))}
                </ArgonBox>
              ) : (
                <ArgonBox textAlign="center" py={4}>
                  <ArgonTypography variant="body2" color="white" mb={2} sx={{ opacity: 0.9 }}>
                    No campaigns yet. Create your first campaign to get started!
                  </ArgonTypography>
                  <ArgonButton
                    component={Link}
                    to="/business/campaigns/new"
                    variant="gradient"
                    color="info"
                  >
                    <Icon sx={{ color: "white" }}>add</Icon>
                    &nbsp;Create Campaign
                  </ArgonButton>
                </ArgonBox>
              )}
            </ArgonBox>
          </Grid>
        </Grid>
      </ArgonBox>
      <Footer />
    </DashboardLayout>
  );
}

export default Dashboard;
