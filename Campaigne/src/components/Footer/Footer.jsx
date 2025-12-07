/**
 * Footer - Footer component
 */

import ArgonBox from "components/ArgonBox";
import ArgonTypography from "components/ArgonTypography";
import Grid from "@mui/material/Grid";
import Container from "@mui/material/Container";

function Footer() {
  return (
    <ArgonBox
      component="footer"
      py={4}
      mt="auto"
      sx={{
        backgroundColor: "var(--bg-secondary, #111c44)",
        borderTop: "1px solid rgba(255, 255, 255, 0.1)",
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <ArgonTypography variant="body2" color="white" sx={{ opacity: 0.8 }}>
              © {new Date().getFullYear()} Campaign Manager. All rights reserved.
            </ArgonTypography>
          </Grid>
          <Grid item xs={12} md={6}>
            <ArgonBox display="flex" justifyContent="flex-end" gap={3}>
              <ArgonTypography
                variant="body2"
                color="white"
                component="a"
                href="#"
                sx={{ textDecoration: "none", opacity: 0.8, "&:hover": { opacity: 1 } }}
              >
                Privacy Policy
              </ArgonTypography>
              <ArgonTypography
                variant="body2"
                color="white"
                component="a"
                href="#"
                sx={{ textDecoration: "none", opacity: 0.8, "&:hover": { opacity: 1 } }}
              >
                Terms of Service
              </ArgonTypography>
            </ArgonBox>
          </Grid>
        </Grid>
      </Container>
    </ArgonBox>
  );
}

export default Footer;
