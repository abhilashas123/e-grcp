import {
  Box,
  MenuItem,
  TextField
} from "@mui/material";

const VendorToolbar = ({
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
        label="Search Vendor"
        value={search}
        onChange={(event) => onSearch(event.target.value)}
        sx={{ minWidth: 300 }}
      />

      <TextField
        select
        label="Status"
        value={filter}
        onChange={(event) => onFilter(event.target.value)}
        sx={{ width: 180 }}
      >
        <MenuItem value="All">All</MenuItem>
        <MenuItem value="Active">Active</MenuItem>
        <MenuItem value="Inactive">Inactive</MenuItem>
        <MenuItem value="High Risk">High Risk</MenuItem>
      </TextField>
    </Box>
  );
};

export default VendorToolbar;