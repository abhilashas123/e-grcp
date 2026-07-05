import {
  Box,
  Button,
  MenuItem,
  TextField
} from "@mui/material";

import FileDownloadIcon from "@mui/icons-material/FileDownload";

const ProcurementToolbar = ({
  search,
  onSearch,
  filter,
  onFilter,
  onExportCSV,
  onExportExcel
}) => {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 2,
        mb: 3,
        flexWrap: "wrap"
      }}
    >
      <TextField
        label="Search"
        placeholder="Search procurement..."
        value={search}
        onChange={(event) => onSearch(event.target.value)}
        sx={{
          flex: 1,
          minWidth: 300
        }}
      />

      <TextField
        select
        label="Status"
        value={filter}
        onChange={(event) => onFilter(event.target.value)}
        sx={{
          width: 180
        }}
      >
        <MenuItem value="All">All</MenuItem>
        <MenuItem value="Approved">Approved</MenuItem>
        <MenuItem value="Pending">Pending</MenuItem>
        <MenuItem value="Rejected">Rejected</MenuItem>
      </TextField>

      <Button
        variant="outlined"
        startIcon={<FileDownloadIcon />}
        onClick={onExportCSV}
      >
        Export CSV
      </Button>

      <Button
        variant="contained"
        startIcon={<FileDownloadIcon />}
        onClick={onExportExcel}
      >
        Export Excel
      </Button>
    </Box>
  );
};

export default ProcurementToolbar;