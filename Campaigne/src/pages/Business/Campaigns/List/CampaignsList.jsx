/**
 * Business Campaigns List - List all campaigns for business users
 */

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import ArgonBox from "components/ArgonBox";
import ArgonTypography from "components/ArgonTypography";
import ArgonButton from "components/ArgonButton";
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";
import Footer from "components/Footer";
import Icon from "@mui/material/Icon";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import DialogContentText from "@mui/material/DialogContentText";
import { useCampaigns } from "hooks/useCampaigns";
import { useBusinessCampaigns } from "hooks/useBusinessCampaigns";
import CampaignList from "components/CampaignList";

function CampaignsList() {
  const navigate = useNavigate();
  const { campaigns, loading, error, refetch } = useCampaigns();
  const { deleteCampaign, loading: deleting } = useBusinessCampaigns();
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const handleDelete = async (id) => {
    setDeleteConfirm(id);
  };

  const confirmDelete = async () => {
    if (deleteConfirm) {
      const result = await deleteCampaign(deleteConfirm);
      if (result.success) {
        setDeleteConfirm(null);
        refetch();
      }
    }
  };

  return (
    <DashboardLayout>
      <DashboardNavbar />
      <ArgonBox py={3}>
        <ArgonBox display="flex" justifyContent="space-between" alignItems="center" mb={3}>
          <ArgonTypography variant="h4" fontWeight="bold" color="white">
            Campaigns
          </ArgonTypography>
          <ArgonButton
            variant="gradient"
            color="info"
            onClick={() => navigate("/business/campaigns/new")}
          >
            <Icon sx={{ color: "var(--icon-primary, #ffffff)" }}>add</Icon>
            &nbsp;New Campaign
          </ArgonButton>
        </ArgonBox>

        <CampaignList
          campaigns={campaigns}
          loading={loading}
          error={error}
          onDelete={handleDelete}
          showActions={true}
          emptyMessage="No campaigns found. Create your first campaign to get started!"
        />
      </ArgonBox>

      <Footer />

      {/* Delete Confirmation Dialog */}
      <Dialog
        open={!!deleteConfirm}
        onClose={() => setDeleteConfirm(null)}
        PaperProps={{
          sx: {
            backgroundColor: "var(--bg-card, rgba(255, 255, 255, 0.08))",
            color: "var(--text-primary, #ffffff)",
            border: "1px solid var(--border-primary, rgba(255, 255, 255, 0.1))",
          },
        }}
      >
        <DialogTitle sx={{ color: "var(--text-primary, #ffffff)" }}>Delete Campaign</DialogTitle>
        <DialogContent>
          <DialogContentText sx={{ color: "var(--text-secondary, rgba(255, 255, 255, 0.9))" }}>
            Are you sure you want to delete this campaign? This action cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <ArgonButton onClick={() => setDeleteConfirm(null)} color="secondary">
            Cancel
          </ArgonButton>
          <ArgonButton onClick={confirmDelete} color="error" variant="gradient" disabled={deleting}>
            {deleting ? "Deleting..." : "Delete"}
          </ArgonButton>
        </DialogActions>
      </Dialog>
    </DashboardLayout>
  );
}

export default CampaignsList;
