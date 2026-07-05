import { Chip } from "@mui/material";

const colors = {
  Compliant: "success",
  Pending: "warning",
  Overdue: "error"
};

const ComplianceStatusChip = ({ status }) => {
  return (
    <Chip
      label={status}
      color={colors[status]}
      size="small"
    />
  );
};

export default ComplianceStatusChip;