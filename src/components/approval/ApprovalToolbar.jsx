import {
  Box,
  MenuItem,
  TextField,
} from "@mui/material";

const ApprovalToolbar = ({
  filter,
  onFilter,
}) => {
  return (
    <Box mb={2}>
      <TextField
        select
        label="Queue"
        value={filter}
        onChange={(e) =>
          onFilter(e.target.value)
        }
        sx={{ width: 250 }}
      >
        <MenuItem value="All">
          All
        </MenuItem>

        <MenuItem value="Pending">
          Pending
        </MenuItem>

        <MenuItem value="Approved">
          Approved
        </MenuItem>

        <MenuItem value="Rejected">
          Rejected
        </MenuItem>

        <MenuItem value="Escalated">
          Escalated
        </MenuItem>
      </TextField>
    </Box>
  );
};

export default ApprovalToolbar;