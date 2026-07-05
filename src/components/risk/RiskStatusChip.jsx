import { Chip } from "@mui/material";

const colors = {
  High: "error",
  Medium: "warning",
  Low: "success"
};

const RiskStatusChip = ({ level }) => {
  return (
    <Chip
      label={level}
      color={colors[level]}
      size="small"
    />
  );
};

export default RiskStatusChip;