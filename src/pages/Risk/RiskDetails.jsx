import { Box, Typography } from "@mui/material";

import RiskDetailsTabs from "../../components/risk/RiskDetailsTabs";

const RiskDetails = () => {
  return (
    <Box>
      <Typography
        variant="h4"
        fontWeight={700}
        mb={3}
      >
        Risk Details
      </Typography>

      <RiskDetailsTabs />
    </Box>
  );
};

export default RiskDetails;