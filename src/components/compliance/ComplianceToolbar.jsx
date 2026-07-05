import {
  Box,
  MenuItem,
  TextField
} from "@mui/material";

const ComplianceToolbar = ({
  search,
  onSearch,
  filter,
  onFilter
}) => {
  return (
    <Box
      sx={{
        display: "flex",
        gap: 2,
        mb: 2,
        flexWrap: "wrap"
      }}
    >
      <TextField
        label="Search"
        value={search}
        onChange={(event) =>
          onSearch(event.target.value)
        }
        sx={{ minWidth: 300 }}
      />

      <TextField
        select
        label="Status"
        value={filter}
        onChange={(event) =>
          onFilter(event.target.value)
        }
        sx={{ width: 180 }}
      >
        <MenuItem value="All">All</MenuItem>
        <MenuItem value="Compliant">Compliant</MenuItem>
        <MenuItem value="Pending">Pending</MenuItem>
        <MenuItem value="Overdue">Overdue</MenuItem>
      </TextField>
    </Box>
  );
};

export default ComplianceToolbar;