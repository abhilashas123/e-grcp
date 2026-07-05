import { Box, Typography } from "@mui/material";
import ReportDetailsTabs from "../../components/reports/ReportDetailsTabs";

const ReportDetails = () => {
  return (
    <Box>
      <Typography
        variant="h4"
        fontWeight={700}
        mb={3}
      >
        Report Details
      </Typography>

      <ReportDetailsTabs />
    </Box>
  );
};

export default ReportDetails;