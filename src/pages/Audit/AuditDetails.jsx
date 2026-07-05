import { Box, Typography } from "@mui/material";
import AuditDetailsTabs from "../../components/audit/AuditDetailsTabs";

const AuditDetails = () => {
  return (
    <Box>
      <Typography
        variant="h4"
        fontWeight={700}
        mb={3}
      >
        Audit Details
      </Typography>

      <AuditDetailsTabs />
    </Box>
  );
};

export default AuditDetails;