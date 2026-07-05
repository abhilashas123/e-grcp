import { Box, Typography } from "@mui/material";
import { useEffect, useState } from "react";

import RiskDashboard from "../../components/risk/RiskDashboard";
import LoadingSpinner from "../../components/common/LoadingSpinner";

const Risk = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <Box>
      <Typography
        variant="h4"
        fontWeight={700}
        mb={3}
      >
        Risk Management
      </Typography>

      <RiskDashboard />
    </Box>
  );
};

export default Risk;