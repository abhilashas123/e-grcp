import { Box, Typography } from "@mui/material";
import ComplianceDetailsTabs from "../../components/compliance/ComplianceDetailsTabs";

const ComplianceDetails = () => {
  return (
    <Box>
      <Typography
        variant="h4"
        fontWeight={700}
        mb={3}
      >
        Compliance Details
      </Typography>

      <ComplianceDetailsTabs />
    </Box>
  );
};

export default ComplianceDetails;