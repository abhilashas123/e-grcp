import { Chip } from "@mui/material";

const StatusChip = ({ status }) => {
  const colorMap = {
    Approved: "success",
    Pending: "warning",
    Rejected: "error"
  };

  return (
    <Chip
      label={status}
      color={colorMap[status]}
      size="small"
      variant="filled"
    />
  );
};

export default StatusChip;