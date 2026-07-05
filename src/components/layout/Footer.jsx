import { Box, Typography } from "@mui/material";

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        py: 2,
        px: 3,
        textAlign: "center",
        borderTop: "1px solid #E5E7EB",
        backgroundColor: "#FFFFFF",
      }}
    >
      <Typography variant="body2" color="text.secondary">
        © 2026 e-GRCP | Enterprise Governance, Risk, Compliance & Procurement
      </Typography>
    </Box>
  );
};

export default Footer;