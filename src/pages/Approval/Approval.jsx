import { Box, Typography } from "@mui/material";
import { useEffect, useState } from "react";

import LoadingSpinner from "../../components/common/LoadingSpinner";
import ApprovalDashboard from "../../components/approval/ApprovalDashboard";

const Approval = () => {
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
        Approval Workbench
      </Typography>

      <ApprovalDashboard />
    </Box>
  );
};

export default Approval;