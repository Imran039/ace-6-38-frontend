/**
 * CampaignForm - Form component for creating/editing campaigns
 */

import { useState, useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import PropTypes from "prop-types";
import ArgonBox from "components/ArgonBox";
import ArgonTypography from "components/ArgonTypography";
import ArgonButton from "components/ArgonButton";
import ArgonInput from "components/ArgonInput";
import Grid from "@mui/material/Grid";
import Icon from "@mui/material/Icon";
import IconButton from "@mui/material/IconButton";
import TextField from "@mui/material/TextField";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import { ArrowDropDown } from "@mui/icons-material";
import FormControlLabel from "@mui/material/FormControlLabel";
import Switch from "@mui/material/Switch";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";

const rewardSchema = yup.object().shape({
  trigger: yup.string().required("Trigger is required"),
  label: yup.string().required("Label is required"),
  amount: yup.number().positive("Amount must be positive").required("Amount is required"),
  limit: yup.number().positive("Limit must be positive").required("Limit is required"),
});

const campaignSchema = yup.object().shape({
  title: yup.string().required("Title is required").min(3, "Title must be at least 3 characters"),
  description: yup.string(),
  startDate: yup.string().required("Start date is required"),
  endDate: yup.string().required("End date is required"),
  budget: yup.number().positive("Budget must be positive"),
  published: yup.boolean(),
  rewards: yup.array().of(rewardSchema).min(1, "At least one reward is required"),
});

const TRIGGER_OPTIONS = [
  { value: "scan", label: "QR Code Scan" },
  { value: "video_watched", label: "Video Watched (>75%)" },
  { value: "form_submitted", label: "Form Submission" },
  { value: "webinar_attended", label: "Webinar Attendance" },
  { value: "referral_sent", label: "Referral Sent" },
  { value: "referral_converted", label: "Referral Converted" },
];

function CampaignForm({ campaign, onSubmit, onCancel, loading = false }) {
  const [assetPreview, setAssetPreview] = useState(null);
  const [assetType, setAssetType] = useState("image");
  const [rewards, setRewards] = useState([]);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
    setValue,
    watch,
  } = useForm({
    resolver: yupResolver(campaignSchema),
    defaultValues: campaign || {
      title: "",
      description: "",
      startDate: "",
      endDate: "",
      budget: 0,
      published: false,
      rewards: [],
    },
  });

  const published = watch("published");

  useEffect(() => {
    if (campaign) {
      setValue("title", campaign.title);
      setValue("description", campaign.description);
      setValue("startDate", campaign.startDate);
      setValue("endDate", campaign.endDate);
      setValue("budget", campaign.budget || 0);
      setValue("published", campaign.published || false);
      if (campaign.asset) {
        setAssetType(campaign.asset.type);
        setAssetPreview(campaign.asset.src);
      }
      if (campaign.rewards) {
        setRewards(campaign.rewards);
      }
    }
  }, [campaign, setValue]);

  const handleAssetChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAssetPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAssetTypeChange = (e) => {
    setAssetType(e.target.value);
    setAssetPreview(null);
  };

  const addReward = () => {
    const newReward = {
      id: `r${Date.now()}`,
      trigger: "form_submitted",
      label: "",
      amount: 0,
      limit: 0,
      claimed: 0,
      formFields: [],
    };
    setRewards([...rewards, newReward]);
  };

  const removeReward = (index) => {
    setRewards(rewards.filter((_, i) => i !== index));
  };

  const updateReward = (index, field, value) => {
    const updated = [...rewards];
    updated[index] = { ...updated[index], [field]: value };
    // If trigger changes to form_submitted, initialize formFields if not exists
    if (field === "trigger" && value === "form_submitted" && !updated[index].formFields) {
      updated[index].formFields = [];
    }
    setRewards(updated);
  };

  const addFormField = (rewardIndex) => {
    const updated = [...rewards];
    if (!updated[rewardIndex].formFields) {
      updated[rewardIndex].formFields = [];
    }
    updated[rewardIndex].formFields.push({
      id: `field_${Date.now()}`,
      label: "",
      type: "text",
      required: false,
    });
    setRewards(updated);
  };

  const updateFormField = (rewardIndex, fieldIndex, field, value) => {
    const updated = [...rewards];
    if (updated[rewardIndex].formFields) {
      updated[rewardIndex].formFields[fieldIndex] = {
        ...updated[rewardIndex].formFields[fieldIndex],
        [field]: value,
      };
      setRewards(updated);
    }
  };

  const removeFormField = (rewardIndex, fieldIndex) => {
    const updated = [...rewards];
    if (updated[rewardIndex].formFields) {
      updated[rewardIndex].formFields = updated[rewardIndex].formFields.filter(
        (_, i) => i !== fieldIndex
      );
      setRewards(updated);
    }
  };

  const onSubmitForm = (data) => {
    const formData = {
      ...data,
      asset: assetPreview
        ? {
            type: assetType,
            src: assetPreview.startsWith("data:") ? assetPreview : assetPreview,
          }
        : null,
      rewards: rewards.map((r) => ({
        ...r,
        amount: Number(r.amount),
        limit: Number(r.limit),
      })),
    };
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit(onSubmitForm)}>
      <Grid container spacing={3}>
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <ArgonTypography variant="h5" fontWeight="bold" mb={3}>
                Campaign Details
              </ArgonTypography>

              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <ArgonInput
                    {...register("title")}
                    label="Campaign Title"
                    placeholder="e.g., Q3 Lead Gen Campaign"
                    error={!!errors.title}
                    helperText={errors.title?.message}
                    fullWidth
                  />
                </Grid>

                <Grid item xs={12}>
                  <TextField
                    {...register("description")}
                    label="Description"
                    placeholder="Brief internal description"
                    multiline
                    rows={4}
                    error={!!errors.description}
                    helperText={errors.description?.message}
                    fullWidth
                    sx={{
                      "& .MuiInputBase-root": {
                        color: "var(--input-text, #ffffff) !important",
                        backgroundColor: "var(--input-bg, rgba(255, 255, 255, 0.05)) !important",
                        "& fieldset": {
                          borderColor: "var(--input-border, rgba(255, 255, 255, 0.1))",
                        },
                        "&:hover fieldset": {
                          borderColor: "var(--input-border, rgba(255, 255, 255, 0.2))",
                        },
                        "&.Mui-focused fieldset": {
                          borderColor: "var(--input-border-focus, #5e72e4)",
                        },
                      },
                      "& .MuiInputBase-input": {
                        color: "var(--input-text, #ffffff) !important",
                        backgroundColor: "transparent !important",
                      },
                      "& .MuiInputLabel-root": {
                        color: "var(--text-secondary, rgba(255, 255, 255, 0.9))",
                      },
                      "& .MuiInputLabel-root.Mui-focused": {
                        color: "var(--input-border-focus, #5e72e4)",
                      },
                      "& .MuiInputBase-input::placeholder": {
                        color: "var(--input-placeholder, rgba(255, 255, 255, 0.5)) !important",
                        opacity: 1,
                      },
                    }}
                  />
                </Grid>

                <Grid item xs={12} md={6}>
                  <ArgonBox position="relative">
                    <ArgonInput
                      {...register("startDate")}
                      type="date"
                      label="Start Date"
                      error={!!errors.startDate}
                      helperText={errors.startDate?.message}
                      fullWidth
                      InputLabelProps={{ shrink: true }}
                    />
                    <Icon
                      sx={{
                        position: "absolute",
                        right: "12px",
                        top: "50%",
                        transform: "translateY(-50%)",
                        color: "var(--icon-primary, #ffffff)",
                        pointerEvents: "none",
                        fontSize: "20px",
                      }}
                    >
                      calendar_today
                    </Icon>
                  </ArgonBox>
                </Grid>

                <Grid item xs={12} md={6}>
                  <ArgonBox position="relative">
                    <ArgonInput
                      {...register("endDate")}
                      type="date"
                      label="End Date"
                      error={!!errors.endDate}
                      helperText={errors.endDate?.message}
                      fullWidth
                      InputLabelProps={{ shrink: true }}
                    />
                    <Icon
                      sx={{
                        position: "absolute",
                        right: "12px",
                        top: "50%",
                        transform: "translateY(-50%)",
                        color: "var(--icon-primary, #ffffff)",
                        pointerEvents: "none",
                        fontSize: "20px",
                      }}
                    >
                      calendar_today
                    </Icon>
                  </ArgonBox>
                </Grid>

                <Grid item xs={12} md={6}>
                  <ArgonInput
                    {...register("budget", { valueAsNumber: true })}
                    type="number"
                    label="Budget ($)"
                    placeholder="0"
                    error={!!errors.budget}
                    helperText={errors.budget?.message}
                    fullWidth
                  />
                </Grid>

                <Grid item xs={12} md={6}>
                  <FormControlLabel
                    control={
                      <Controller
                        name="published"
                        control={control}
                        render={({ field }) => <Switch {...field} checked={field.value} />}
                      />
                    }
                    label="Published"
                  />
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12}>
          <Card>
            <CardContent>
              <ArgonTypography variant="h5" fontWeight="bold" mb={3} color="white">
                Campaign Asset
              </ArgonTypography>

              <Grid container spacing={2} alignItems="center">
                <Grid item xs={12} md={4}>
                  <Grid container spacing={2} alignItems="center">
                    <Grid item xs="auto">
                      <ArgonTypography
                        variant="body2"
                        fontWeight="medium"
                        color="white"
                        sx={{ whiteSpace: "nowrap" }}
                      >
                        Asset Type
                      </ArgonTypography>
                    </Grid>
                    <Grid item xs>
                      <TextField
                        select
                        value={assetType}
                        onChange={handleAssetTypeChange}
                        fullWidth
                        SelectProps={{
                          IconComponent: ArrowDropDown,
                          MenuProps: {
                            PaperProps: {
                              sx: {
                                backgroundColor: "rgba(30, 30, 30, 0.95)",
                                color: "#ffffff",
                                zIndex: 1300,
                              },
                            },
                            anchorOrigin: {
                              vertical: "bottom",
                              horizontal: "left",
                            },
                            transformOrigin: {
                              vertical: "top",
                              horizontal: "left",
                            },
                          },
                        }}
                        sx={{
                          "& .MuiInputBase-root": {
                            color: "var(--input-text, #ffffff) !important",
                            backgroundColor:
                              "var(--input-bg, rgba(255, 255, 255, 0.05)) !important",
                            cursor: "pointer",
                            position: "relative",
                            "& fieldset": {
                              borderColor: "var(--input-border, rgba(255, 255, 255, 0.1))",
                              pointerEvents: "none",
                            },
                            "&:hover fieldset": {
                              borderColor: "var(--input-border, rgba(255, 255, 255, 0.2))",
                            },
                            "&.Mui-focused fieldset": {
                              borderColor: "var(--input-border-focus, #5e72e4)",
                            },
                          },
                          "& .MuiInputBase-input": {
                            color: "var(--input-text, #ffffff) !important",
                            whiteSpace: "nowrap !important",
                            overflow: "hidden !important",
                            textOverflow: "ellipsis !important",
                            textAlign: "left !important",
                            cursor: "pointer",
                            width: "100%",
                          },
                          "& .MuiSelect-select": {
                            color: "var(--input-text, #ffffff) !important",
                            paddingRight: "32px !important",
                            whiteSpace: "nowrap !important",
                            overflow: "hidden !important",
                            textOverflow: "ellipsis !important",
                            textAlign: "left !important",
                            cursor: "pointer",
                            width: "100%",
                            boxSizing: "border-box",
                          },
                          "& .MuiSelect-icon": {
                            color: "var(--icon-primary, #ffffff) !important",
                            right: "8px",
                            opacity: "1 !important",
                            display: "block !important",
                            pointerEvents: "none",
                            position: "absolute",
                          },
                          "& .MuiSvgIcon-root": {
                            color: "var(--icon-primary, #ffffff) !important",
                            opacity: "1 !important",
                            display: "block !important",
                            fontSize: "1.5rem",
                            pointerEvents: "none",
                          },
                          "& .MuiSelect-iconOpen": {
                            color: "var(--icon-primary, #ffffff) !important",
                          },
                          "& .MuiSelect-root": {
                            width: "100%",
                          },
                          "& .MuiOutlinedInput-notchedOutline": {
                            pointerEvents: "none",
                          },
                        }}
                      >
                        <MenuItem value="image" sx={{ color: "var(--text-primary, #ffffff)" }}>
                          Image
                        </MenuItem>
                        <MenuItem value="video" sx={{ color: "var(--text-primary, #ffffff)" }}>
                          Video
                        </MenuItem>
                      </TextField>
                    </Grid>
                  </Grid>
                </Grid>

                <Grid item xs={12} md={8}>
                  <ArgonButton component="label" variant="outlined" color="info" fullWidth>
                    <Icon sx={{ color: "var(--icon-primary, #ffffff)" }}>upload</Icon>
                    &nbsp;Upload {assetType === "image" ? "Image" : "Video"}
                    <input
                      type="file"
                      hidden
                      accept={assetType === "image" ? "image/*" : "video/*"}
                      onChange={handleAssetChange}
                    />
                  </ArgonButton>
                </Grid>

                {assetPreview && (
                  <Grid item xs={12}>
                    <ArgonBox
                      borderRadius="lg"
                      overflow="hidden"
                      border="1px solid"
                      borderColor="var(--border-primary, rgba(255, 255, 255, 0.1))"
                      maxHeight="400px"
                      display="flex"
                      justifyContent="center"
                      alignItems="center"
                      bgcolor="var(--bg-secondary, rgba(255, 255, 255, 0.05))"
                      sx={{
                        "& img, & video": {
                          maxWidth: "100%",
                          maxHeight: "400px",
                          objectFit: "contain",
                        },
                      }}
                    >
                      {assetType === "image" ? (
                        <img
                          src={assetPreview}
                          alt="Preview"
                          style={{ maxWidth: "100%", maxHeight: "400px", objectFit: "contain" }}
                        />
                      ) : (
                        <video
                          src={assetPreview}
                          controls
                          style={{ maxWidth: "100%", maxHeight: "400px" }}
                        />
                      )}
                    </ArgonBox>
                  </Grid>
                )}
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12}>
          <Card>
            <CardContent>
              <ArgonBox display="flex" justifyContent="space-between" alignItems="center" mb={3}>
                <ArgonTypography variant="h5" fontWeight="bold" color="white">
                  Rewards
                </ArgonTypography>
                <ArgonButton variant="outlined" color="info" size="small" onClick={addReward}>
                  <Icon sx={{ color: "var(--icon-primary, #ffffff)" }}>add</Icon>
                  &nbsp;Add Reward
                </ArgonButton>
              </ArgonBox>

              {rewards.length === 0 ? (
                <ArgonBox
                  p={3}
                  textAlign="center"
                  bgcolor="rgba(255, 255, 255, 0.05)"
                  borderRadius="lg"
                  sx={{ border: "1px solid rgba(255, 255, 255, 0.1)" }}
                >
                  <ArgonTypography variant="body2" color="white" sx={{ opacity: 0.9 }}>
                    No rewards added. Click &quot;Add Reward&quot; to create one.
                  </ArgonTypography>
                </ArgonBox>
              ) : (
                <Paper sx={{ overflow: "hidden", p: 0 }}>
                  {/* Header Row */}
                  <ArgonBox
                    sx={{
                      display: "grid",
                      gridTemplateColumns: "25% 25% 20% 20% 10%",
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
                        justifyContent: "center",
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
                        Label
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
                        Amount ($)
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
                        Limit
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
                        Actions
                      </ArgonTypography>
                    </ArgonBox>
                  </ArgonBox>

                  {/* Body Rows */}
                  {rewards.map((reward, index) => (
                    <ArgonBox
                      key={reward.id || index}
                      sx={{
                        display: "grid",
                        gridTemplateColumns: "25% 25% 20% 20% 10%",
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
                          justifyContent: "center",
                        }}
                      >
                        <TextField
                          select
                          size="small"
                          value={reward.trigger || "form_submitted"}
                          onChange={(e) => updateReward(index, "trigger", e.target.value)}
                          fullWidth
                          SelectProps={{
                            IconComponent: ArrowDropDown,
                            MenuProps: {
                              PaperProps: {
                                sx: {
                                  backgroundColor: "rgba(30, 30, 30, 0.95)",
                                  color: "#ffffff",
                                  zIndex: 1300,
                                },
                              },
                              anchorOrigin: {
                                vertical: "bottom",
                                horizontal: "left",
                              },
                              transformOrigin: {
                                vertical: "top",
                                horizontal: "left",
                              },
                            },
                          }}
                          renderValue={(selected) => {
                            if (!selected) {
                              return (
                                <span
                                  style={{ color: "rgba(255, 255, 255, 0.5)", textAlign: "center" }}
                                >
                                  Select trigger
                                </span>
                              );
                            }
                            const option = TRIGGER_OPTIONS.find((opt) => opt.value === selected);
                            return option ? option.label : selected;
                          }}
                          sx={{
                            "& .MuiInputBase-root": {
                              color: "var(--input-text, #ffffff)",
                              backgroundColor: "var(--input-bg, rgba(255, 255, 255, 0.05))",
                              minHeight: "40px",
                              height: "40px",
                              cursor: "pointer",
                              position: "relative",
                            },
                            "& .MuiInputBase-input": {
                              padding: "8.5px 14px",
                              height: "auto",
                              cursor: "pointer",
                              width: "100%",
                            },
                            "& .MuiSelect-select": {
                              textAlign: "center",
                              paddingRight: "32px !important",
                              minHeight: "auto",
                              height: "auto",
                              cursor: "pointer",
                              width: "100%",
                              boxSizing: "border-box",
                            },
                            "& .MuiSelect-icon": {
                              color: "var(--icon-primary, #ffffff) !important",
                              right: "7px",
                              opacity: "1 !important",
                              display: "block !important",
                              pointerEvents: "none",
                              position: "absolute",
                            },
                            "& .MuiSvgIcon-root": {
                              color: "var(--icon-primary, #ffffff) !important",
                              opacity: "1 !important",
                              display: "block !important",
                              fontSize: "1.5rem",
                              pointerEvents: "none",
                            },
                            "& .MuiSelect-iconOpen": {
                              color: "var(--icon-primary, #ffffff) !important",
                            },
                            "& .MuiOutlinedInput-notchedOutline": {
                              borderColor: "var(--input-border, rgba(255, 255, 255, 0.1))",
                              pointerEvents: "none",
                            },
                            "&:hover .MuiOutlinedInput-notchedOutline": {
                              borderColor: "var(--input-border, rgba(255, 255, 255, 0.2))",
                            },
                            "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                              borderColor: "var(--input-border-focus, #5e72e4)",
                            },
                            "& .MuiSelect-root": {
                              width: "100%",
                            },
                          }}
                        >
                          {TRIGGER_OPTIONS.map((option) => (
                            <MenuItem key={option.value} value={option.value}>
                              {option.label}
                            </MenuItem>
                          ))}
                        </TextField>
                      </ArgonBox>
                      <ArgonBox
                        sx={{
                          padding: "16px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <TextField
                          size="small"
                          value={reward.label}
                          onChange={(e) => updateReward(index, "label", e.target.value)}
                          placeholder="Reward label"
                          fullWidth
                          sx={{
                            "& .MuiInputBase-root": {
                              color: "var(--input-text, #ffffff)",
                              backgroundColor: "var(--input-bg, rgba(255, 255, 255, 0.05))",
                              minHeight: "40px",
                              height: "40px",
                            },
                            "& .MuiInputBase-input": {
                              textAlign: "center",
                              padding: "8.5px 14px",
                            },
                            "& .MuiInputBase-input::placeholder": {
                              color: "var(--input-placeholder, rgba(255, 255, 255, 0.5))",
                              opacity: 1,
                              textAlign: "center",
                            },
                          }}
                        />
                      </ArgonBox>
                      <ArgonBox
                        sx={{
                          padding: "16px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <TextField
                          type="number"
                          size="small"
                          value={reward.amount}
                          onChange={(e) => updateReward(index, "amount", e.target.value)}
                          placeholder="0"
                          fullWidth
                          sx={{
                            "& .MuiInputBase-root": {
                              color: "var(--input-text, #ffffff)",
                              backgroundColor: "var(--input-bg, rgba(255, 255, 255, 0.05))",
                              minHeight: "40px",
                              height: "40px",
                            },
                            "& .MuiInputBase-input": {
                              textAlign: "center",
                              padding: "8.5px 14px",
                            },
                            "& .MuiInputBase-input::placeholder": {
                              color: "var(--input-placeholder, rgba(255, 255, 255, 0.5))",
                              opacity: 1,
                              textAlign: "center",
                            },
                          }}
                        />
                      </ArgonBox>
                      <ArgonBox
                        sx={{
                          padding: "16px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <TextField
                          type="number"
                          size="small"
                          value={reward.limit}
                          onChange={(e) => updateReward(index, "limit", e.target.value)}
                          placeholder="0"
                          fullWidth
                          sx={{
                            "& .MuiInputBase-root": {
                              color: "var(--input-text, #ffffff)",
                              backgroundColor: "var(--input-bg, rgba(255, 255, 255, 0.05))",
                              minHeight: "40px",
                              height: "40px",
                            },
                            "& .MuiInputBase-input": {
                              textAlign: "center",
                              padding: "8.5px 14px",
                            },
                            "& .MuiInputBase-input::placeholder": {
                              color: "var(--input-placeholder, rgba(255, 255, 255, 0.5))",
                              opacity: 1,
                              textAlign: "center",
                            },
                          }}
                        />
                      </ArgonBox>
                      <ArgonBox
                        sx={{
                          padding: "16px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <IconButton
                          color="error"
                          size="small"
                          onClick={() => removeReward(index)}
                          aria-label="Remove reward"
                        >
                          <Icon sx={{ color: "var(--icon-error, #f5365c)" }}>delete</Icon>
                        </IconButton>
                      </ArgonBox>

                      {/* Dynamic Form Builder for Form Submission Trigger */}
                      {reward.trigger === "form_submitted" && (
                        <ArgonBox
                          sx={{
                            gridColumn: "1 / -1",
                            padding: "16px",
                            backgroundColor: "rgba(255, 255, 255, 0.02)",
                            borderTop: "1px solid rgba(255, 255, 255, 0.1)",
                          }}
                        >
                          <ArgonBox
                            display="flex"
                            justifyContent="space-between"
                            alignItems="center"
                            mb={2}
                          >
                            <ArgonTypography variant="body2" fontWeight="bold" color="white">
                              Form Fields
                            </ArgonTypography>
                            <ArgonButton
                              variant="outlined"
                              color="info"
                              size="small"
                              onClick={() => addFormField(index)}
                            >
                              <Icon sx={{ color: "var(--icon-primary, #ffffff)" }}>add</Icon>
                              &nbsp;Add Field
                            </ArgonButton>
                          </ArgonBox>

                          {reward.formFields && reward.formFields.length > 0 ? (
                            <Grid container spacing={2}>
                              {reward.formFields.map((field, fieldIndex) => (
                                <Grid item xs={12} key={field.id}>
                                  <ArgonBox
                                    sx={{
                                      display: "flex",
                                      gap: 2,
                                      alignItems: "center",
                                      padding: "12px",
                                      backgroundColor: "rgba(255, 255, 255, 0.05)",
                                      borderRadius: "8px",
                                    }}
                                  >
                                    <Grid container spacing={2} sx={{ flex: 1 }}>
                                      <Grid item xs={12} md={4}>
                                        <TextField
                                          size="small"
                                          label="Field Label"
                                          value={field.label}
                                          onChange={(e) =>
                                            updateFormField(
                                              index,
                                              fieldIndex,
                                              "label",
                                              e.target.value
                                            )
                                          }
                                          fullWidth
                                          sx={{
                                            "& .MuiInputBase-root": {
                                              color: "var(--input-text, #ffffff)",
                                              backgroundColor:
                                                "var(--input-bg, rgba(255, 255, 255, 0.05))",
                                              minHeight: "40px",
                                              height: "40px",
                                              fontSize: "0.875rem",
                                            },
                                            "& .MuiInputBase-input": {
                                              padding: "8.5px 14px",
                                              fontSize: "0.875rem",
                                            },
                                            "& .MuiInputLabel-root": {
                                              color:
                                                "var(--text-secondary, rgba(255, 255, 255, 0.9))",
                                              fontSize: "0.875rem",
                                            },
                                            "& .MuiInputBase-input::placeholder": {
                                              color:
                                                "var(--input-placeholder, rgba(255, 255, 255, 0.5))",
                                              opacity: 1,
                                              fontSize: "0.875rem",
                                            },
                                            "& .MuiOutlinedInput-notchedOutline": {
                                              borderColor:
                                                "var(--input-border, rgba(255, 255, 255, 0.1))",
                                            },
                                            "&:hover .MuiOutlinedInput-notchedOutline": {
                                              borderColor:
                                                "var(--input-border, rgba(255, 255, 255, 0.2))",
                                            },
                                            "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                                              borderColor: "var(--input-border-focus, #5e72e4)",
                                            },
                                          }}
                                        />
                                      </Grid>
                                      <Grid item xs={12} md={3}>
                                        <TextField
                                          select
                                          size="small"
                                          value={field.type}
                                          onChange={(e) =>
                                            updateFormField(
                                              index,
                                              fieldIndex,
                                              "type",
                                              e.target.value
                                            )
                                          }
                                          fullWidth
                                          SelectProps={{
                                            IconComponent: ArrowDropDown,
                                            MenuProps: {
                                              PaperProps: {
                                                sx: {
                                                  backgroundColor: "rgba(30, 30, 30, 0.95)",
                                                  color: "#ffffff",
                                                  zIndex: 1300,
                                                },
                                              },
                                              anchorOrigin: {
                                                vertical: "bottom",
                                                horizontal: "left",
                                              },
                                              transformOrigin: {
                                                vertical: "top",
                                                horizontal: "left",
                                              },
                                            },
                                          }}
                                          renderValue={(selected) => {
                                            const options = {
                                              text: "Text",
                                              email: "Email",
                                              number: "Number",
                                              tel: "Phone",
                                              textarea: "Textarea",
                                            };
                                            return options[selected] || selected;
                                          }}
                                          sx={{
                                            "& .MuiInputBase-root": {
                                              color: "var(--input-text, #ffffff)",
                                              backgroundColor:
                                                "var(--input-bg, rgba(255, 255, 255, 0.05))",
                                              minHeight: "40px",
                                              height: "40px",
                                              fontSize: "0.875rem",
                                              cursor: "pointer",
                                              position: "relative",
                                            },
                                            "& .MuiInputBase-input": {
                                              padding: "8.5px 14px",
                                              fontSize: "0.875rem",
                                              cursor: "pointer",
                                              width: "100%",
                                            },
                                            "& .MuiSelect-select": {
                                              paddingRight: "32px !important",
                                              fontSize: "0.875rem",
                                              cursor: "pointer",
                                              width: "100%",
                                              boxSizing: "border-box",
                                            },
                                            "& .MuiSelect-icon": {
                                              color: "var(--icon-primary, #ffffff) !important",
                                              right: "7px",
                                              opacity: "1 !important",
                                              display: "block !important",
                                              pointerEvents: "none",
                                              position: "absolute",
                                            },
                                            "& .MuiSvgIcon-root": {
                                              color: "var(--icon-primary, #ffffff) !important",
                                              fontSize: "1.5rem",
                                              opacity: "1 !important",
                                              display: "block !important",
                                              pointerEvents: "none",
                                            },
                                            "& .MuiSelect-iconOpen": {
                                              color: "var(--icon-primary, #ffffff) !important",
                                            },
                                            "& .MuiSelect-root": {
                                              width: "100%",
                                            },
                                            "& .MuiOutlinedInput-notchedOutline": {
                                              borderColor:
                                                "var(--input-border, rgba(255, 255, 255, 0.1))",
                                              pointerEvents: "none",
                                            },
                                            "&:hover .MuiOutlinedInput-notchedOutline": {
                                              borderColor:
                                                "var(--input-border, rgba(255, 255, 255, 0.2))",
                                            },
                                            "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                                              borderColor: "var(--input-border-focus, #5e72e4)",
                                            },
                                          }}
                                        >
                                          <MenuItem value="text">Text</MenuItem>
                                          <MenuItem value="email">Email</MenuItem>
                                          <MenuItem value="number">Number</MenuItem>
                                          <MenuItem value="tel">Phone</MenuItem>
                                          <MenuItem value="textarea">Textarea</MenuItem>
                                        </TextField>
                                      </Grid>
                                      <Grid item xs={12} md={2}>
                                        <FormControlLabel
                                          control={
                                            <Switch
                                              checked={field.required || false}
                                              onChange={(e) =>
                                                updateFormField(
                                                  index,
                                                  fieldIndex,
                                                  "required",
                                                  e.target.checked
                                                )
                                              }
                                              size="small"
                                            />
                                          }
                                          label={
                                            <ArgonTypography
                                              variant="body2"
                                              color="white"
                                              sx={{ fontSize: "0.875rem" }}
                                            >
                                              Required
                                            </ArgonTypography>
                                          }
                                          sx={{ margin: 0 }}
                                        />
                                      </Grid>
                                      <Grid item xs={12} md={3}>
                                        <IconButton
                                          color="error"
                                          size="small"
                                          onClick={() => removeFormField(index, fieldIndex)}
                                          aria-label="Remove field"
                                        >
                                          <Icon sx={{ color: "var(--icon-error, #f5365c)" }}>
                                            delete
                                          </Icon>
                                        </IconButton>
                                      </Grid>
                                    </Grid>
                                  </ArgonBox>
                                </Grid>
                              ))}
                            </Grid>
                          ) : (
                            <ArgonBox
                              p={2}
                              textAlign="center"
                              bgcolor="rgba(255, 255, 255, 0.05)"
                              borderRadius="lg"
                              sx={{ border: "1px solid rgba(255, 255, 255, 0.1)" }}
                            >
                              <ArgonTypography variant="body2" color="white" sx={{ opacity: 0.7 }}>
                                No form fields added. Click &quot;Add Field&quot; to create one.
                              </ArgonTypography>
                            </ArgonBox>
                          )}
                        </ArgonBox>
                      )}
                    </ArgonBox>
                  ))}
                </Paper>
              )}

              {errors.rewards && (
                <ArgonTypography variant="caption" color="error" mt={1}>
                  {errors.rewards.message}
                </ArgonTypography>
              )}
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12}>
          <ArgonBox display="flex" justifyContent="flex-end" gap={2}>
            <ArgonButton variant="outlined" color="secondary" onClick={onCancel} disabled={loading}>
              Cancel
            </ArgonButton>
            <ArgonButton type="submit" variant="gradient" color="info" disabled={loading}>
              {loading ? "Saving..." : campaign ? "Update Campaign" : "Create Campaign"}
            </ArgonButton>
          </ArgonBox>
        </Grid>
      </Grid>
    </form>
  );
}

CampaignForm.propTypes = {
  campaign: PropTypes.object,
  onSubmit: PropTypes.func.isRequired,
  onCancel: PropTypes.func.isRequired,
  loading: PropTypes.bool,
};

export default CampaignForm;
