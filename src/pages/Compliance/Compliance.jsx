import { Box, Typography } from "@mui/material";
import { useEffect, useState } from "react";

import ComplianceDashboard from "../../components/compliance/ComplianceDashboard";
import LoadingSpinner from "../../components/common/LoadingSpinner";

const Compliance = () => {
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
        Compliance Center
      </Typography>

      <ComplianceDashboard />
    </Box>
  );
};

export default Compliance;