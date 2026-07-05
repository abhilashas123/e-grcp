import {
  Box,
  Button,
  MenuItem,
  TextField,
} from "@mui/material";

import DownloadIcon from "@mui/icons-material/Download";
import TableViewIcon from "@mui/icons-material/TableView";

const ReportsToolbar = ({
  search,
  onSearch,
  filter,
  onFilter,
  onExportCSV,
  onExportExcel,
}) => {
  return (
    <Box
      display="flex"
      gap={2}
      mb={3}
      flexWrap="wrap"
    >
      <TextField
        label="Search"
        value={search}
        onChange={(e) =>
          onSearch(e.target.value)
        }
      />

      <TextField
        select
        label="Status"
        value={filter}
        onChange={(e) =>
          onFilter(e.target.value)
        }
        sx={{ width: 170 }}
      >
        <MenuItem value="All">All</MenuItem>
        <MenuItem value="Generated">
          Generated
        </MenuItem>
        <MenuItem value="Pending">
          Pending
        </MenuItem>
      </TextField>

      <Button
        variant="contained"
        startIcon={<DownloadIcon />}
        onClick={onExportCSV}
      >
        CSV
      </Button>

      <Button
        variant="contained"
        color="success"
        startIcon={<TableViewIcon />}
        onClick={onExportExcel}
      >
        Excel
      </Button>
    </Box>
  );
};

export default ReportsToolbar;