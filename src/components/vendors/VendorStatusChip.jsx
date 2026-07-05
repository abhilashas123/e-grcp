import { Chip } from "@mui/material";

const colors = {
  Active: "success",
  Inactive: "default",
  "High Risk": "error"
};

const VendorStatusChip = ({ status }) => {
  return (
    <Chip
      label={status}
      color={colors[status]}
      size="small"
    />
  );
};

export default VendorStatusChip;