/**
 * Business Campaign View - View campaign details for business users
 */

import { useParams, Link } from "react-router-dom";
import ArgonBox from "components/ArgonBox";
import ArgonTypography from "components/ArgonTypography";
import ArgonButton from "components/ArgonButton";
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";
import Footer from "components/Footer";
import Icon from "@mui/material/Icon";
import { useCampaign } from "hooks/useCampaign";
import CampaignView from "components/CampaignView";

function CampaignViewPage() {
  const { id } = useParams();
  const { campaign, loading, error } = useCampaign(id);

  return (
    <DashboardLayout>
      <DashboardNavbar />
      <ArgonBox py={3}>
        <ArgonBox display="flex" justifyContent="space-between" alignItems="center" mb={3}>
          <ArgonButton
            component={Link}
            to="/business/campaigns"
            variant="outlined"
            color="info"
            size="small"
          >
            <Icon sx={{ color: "var(--icon-primary, #ffffff)" }}>arrow_back</Icon>
            &nbsp;Back to Campaigns
          </ArgonButton>
          {campaign && (
            <ArgonButton
              component={Link}
              to={`/business/campaigns/${id}/edit`}
              variant="gradient"
              color="info"
            >
              <Icon sx={{ color: "var(--icon-primary, #ffffff)" }}>edit</Icon>
              &nbsp;Edit Campaign
            </ArgonButton>
          )}
        </ArgonBox>

        <CampaignView campaign={campaign} loading={loading} error={error} />
      </ArgonBox>
      <Footer />
    </DashboardLayout>
  );
}

export default CampaignViewPage;
