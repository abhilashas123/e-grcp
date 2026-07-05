import { Chip } from "@mui/material";

const colors = {
  Generated: "success",
  Scheduled: "warning",
  Pending: "error"
};

const ReportStatusChip = ({ status }) => {
  return (
    <Chip
      label={status}
      color={colors[status]}
      size="small"
    />
  );
};

export default ReportStatusChip;