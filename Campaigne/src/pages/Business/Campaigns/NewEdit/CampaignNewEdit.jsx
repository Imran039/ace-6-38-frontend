/**
 * Campaign New/Edit - Create or edit a campaign
 */

import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import ArgonBox from "components/ArgonBox";
import ArgonTypography from "components/ArgonTypography";
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";
import Footer from "components/Footer";
import { useCampaign } from "hooks/useCampaign";
import { useBusinessCampaigns } from "hooks/useBusinessCampaigns";
import CampaignForm from "components/CampaignForm";

function CampaignNewEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = !!id;
  const { campaign, loading: loadingCampaign } = useCampaign(id);
  const { createCampaign, updateCampaign, loading } = useBusinessCampaigns();
  const [autoSaveTimer, setAutoSaveTimer] = useState(null);

  useEffect(() => {
    return () => {
      if (autoSaveTimer) {
        clearTimeout(autoSaveTimer);
      }
    };
  }, [autoSaveTimer]);

  const handleSubmit = async (formData) => {
    let result;
    if (isEdit) {
      result = await updateCampaign(id, formData);
    } else {
      result = await createCampaign(formData);
    }

    if (result.success) {
      navigate("/business/campaigns");
    }
  };

  const handleCancel = () => {
    navigate("/business/campaigns");
  };

  const handleAutoSave = (formData) => {
    if (autoSaveTimer) {
      clearTimeout(autoSaveTimer);
    }

    const timer = setTimeout(async () => {
      if (isEdit && campaign) {
        await updateCampaign(id, { ...formData, published: false });
      }
    }, 2000);

    setAutoSaveTimer(timer);
  };

  if (isEdit && loadingCampaign) {
    return (
      <DashboardLayout>
        <DashboardNavbar />
        <ArgonBox py={3} textAlign="center">
          <ArgonTypography variant="body1" color="white" sx={{ opacity: 0.9 }}>
            Loading campaign...
          </ArgonTypography>
        </ArgonBox>
        <Footer />
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <DashboardNavbar />
      <ArgonBox py={3}>
        <ArgonTypography variant="h4" fontWeight="bold" color="white" mb={3}>
          {isEdit ? "Edit Campaign" : "Create New Campaign"}
        </ArgonTypography>

        <CampaignForm
          campaign={campaign}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          loading={loading}
        />
      </ArgonBox>
      <Footer />
    </DashboardLayout>
  );
}

export default CampaignNewEdit;
