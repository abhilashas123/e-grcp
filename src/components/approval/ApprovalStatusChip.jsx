import { Chip } from "@mui/material";

const ApprovalStatusChip = ({ status }) => {
  let color = "default";

  switch (status) {
    case "Approved":
      color = "success";
      break;

    case "Rejected":
      color = "error";
      break;

    case "Pending":
      color = "warning";
      break;

    case "Escalated":
      color = "info";
      break;

    default:
      color = "default";
  }

  return (
    <Chip
      label={status}
      color={color}
      size="small"
    />
  );
};

export default ApprovalStatusChip;