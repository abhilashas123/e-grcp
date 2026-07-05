import {
  Box,
  MenuItem,
  TextField
} from "@mui/material";

const RiskToolbar = ({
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
        label="Search Risk"
        value={search}
        onChange={(event) =>
          onSearch(event.target.value)
        }
        sx={{ minWidth: 300 }}
      />

      <TextField
        select
        label="Risk Level"
        value={filter}
        onChange={(event) =>
          onFilter(event.target.value)
        }
        sx={{ width: 180 }}
      >
        <MenuItem value="All">All</MenuItem>
        <MenuItem value="High">High</MenuItem>
        <MenuItem value="Medium">Medium</MenuItem>
        <MenuItem value="Low">Low</MenuItem>
      </TextField>
    </Box>
  );
};

export default RiskToolbar;