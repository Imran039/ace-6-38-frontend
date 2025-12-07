/**
 * Scanner - QR code scanner simulation component
 */

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import ArgonBox from "components/ArgonBox";
import ArgonTypography from "components/ArgonTypography";
import ArgonButton from "components/ArgonButton";
import ArgonInput from "components/ArgonInput";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Icon from "@mui/material/Icon";
import { useDropzone } from "react-dropzone";

function Scanner() {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: {
      "image/*": [".png", ".jpg", ".jpeg"],
    },
    onDrop: (acceptedFiles) => {
      if (acceptedFiles.length > 0) {
        // Simulate QR code extraction from image
        // In a real app, you'd use a QR code library here
        setError(
          "QR code extraction from image is simulated. Please enter a campaign ID manually."
        );
      }
    },
    noClick: true,
    noKeyboard: true,
  });

  const handleScan = () => {
    setError("");
    if (!code.trim()) {
      setError("Please enter a campaign code or ID");
      return;
    }

    // Extract campaign ID from code (assuming format: campaign-{id} or just {id})
    const campaignId = code.replace(/^campaign-?/i, "").trim();

    if (campaignId) {
      navigate(`/campaign/${campaignId}`);
    } else {
      setError("Invalid campaign code format");
    }
  };

  return (
    <ArgonBox
      minHeight="100vh"
      display="flex"
      alignItems="center"
      justifyContent="center"
      p={3}
      sx={{
        backgroundColor: "var(--bg, #051139)",
      }}
    >
      <Card
        sx={{
          maxWidth: 500,
          width: "100%",
          backgroundColor: "rgba(17, 28, 68, 0.8)",
          border: "1px solid rgba(255, 255, 255, 0.1)",
        }}
      >
        <CardContent>
          <ArgonBox textAlign="center" mb={3}>
            <Icon sx={{ fontSize: 64, color: "rgba(255, 255, 255, 0.6)", mb: 2 }}>
              qr_code_scanner
            </Icon>
            <ArgonTypography variant="h4" fontWeight="bold" color="white" mb={1}>
              Scan Campaign Code
            </ArgonTypography>
            <ArgonTypography variant="body2" color="white" sx={{ opacity: 0.8 }}>
              Enter a campaign code or upload a QR code image
            </ArgonTypography>
          </ArgonBox>

          <ArgonBox mb={3}>
            <ArgonInput
              label="Campaign Code"
              placeholder="e.g., campaign-1 or 1"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === "Enter") {
                  handleScan();
                }
              }}
              fullWidth
              error={!!error}
              helperText={error}
              InputProps={{
                endAdornment: (
                  <Icon sx={{ color: "rgba(255, 255, 255, 0.6)", mr: 1 }}>qr_code</Icon>
                ),
              }}
            />
          </ArgonBox>

          <ArgonBox
            {...getRootProps()}
            p={3}
            borderRadius="lg"
            border="2px dashed"
            borderColor={isDragActive ? "var(--brand-1, #5e72e4)" : "rgba(255, 255, 255, 0.3)"}
            textAlign="center"
            sx={{
              cursor: "pointer",
              backgroundColor: isDragActive
                ? "rgba(94, 114, 228, 0.2)"
                : "rgba(255, 255, 255, 0.05)",
              transition: "all 0.2s",
            }}
            mb={3}
          >
            <input {...getInputProps()} />
            <Icon sx={{ fontSize: 48, color: "rgba(255, 255, 255, 0.5)", mb: 1 }}>
              cloud_upload
            </Icon>
            <ArgonTypography variant="body2" color="white" sx={{ opacity: 0.9 }}>
              {isDragActive
                ? "Drop the QR code image here"
                : "Drag & drop a QR code image here, or click to select"}
            </ArgonTypography>
          </ArgonBox>

          <ArgonButton variant="gradient" color="info" fullWidth size="large" onClick={handleScan}>
            <Icon sx={{ color: "white" }}>search</Icon>
            &nbsp;Scan & Go to Campaign
          </ArgonButton>
        </CardContent>
      </Card>
    </ArgonBox>
  );
}

export default Scanner;
