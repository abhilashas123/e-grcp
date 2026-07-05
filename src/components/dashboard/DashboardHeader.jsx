import { Box, Typography } from "@mui/material";

const DashboardHeader = () => {
  return (
    <Box sx={{ mb: 4 }}>
      <Typography
        variant="h4"
        fontWeight={700}
      >
        Dashboard
      </Typography>

      <Typography
        color="text.secondary"
      >
        Executive Summary
      </Typography>
    </Box>
  );
};

export default DashboardHeader;