import {
  Box,
  Button,
  MenuItem,
  TextField,
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";

const ProcurementToolbar = ({
  search,
  onSearch,
  filter,
  onFilter,
  onExportCSV,
  onExportExcel,
  onNewRequest,
}) => {
  return (
    <Box
      sx={{
        display: "flex",
        gap: 2,
        mb: 3,
        alignItems: "center",
        flexWrap: "wrap",
      }}
    >
      <TextField
        placeholder="Search"
        value={search}
        onChange={(e) =>
          onSearch(e.target.value)
        }
        sx={{ width: 350 }}
      />

      <TextField
        select
        label="Status"
        value={filter}
        onChange={(e) =>
          onFilter(e.target.value)
        }
        sx={{ width: 180 }}
      >
        <MenuItem value="All">All</MenuItem>
        <MenuItem value="Approved">
          Approved
        </MenuItem>
        <MenuItem value="Pending">
          Pending
        </MenuItem>
        <MenuItem value="Rejected">
          Rejected
        </MenuItem>
      </TextField>

      <Button
        variant="outlined"
        onClick={onExportCSV}
      >
        Export CSV
      </Button>

      <Button
        variant="outlined"
        onClick={onExportExcel}
      >
        Export Excel
      </Button>

      <Box sx={{ flexGrow: 1 }} />

      <Button
        variant="contained"
        startIcon={<AddIcon />}
        onClick={onNewRequest}
      >
        NEW REQUEST
      </Button>
    </Box>
  );
};

export default ProcurementToolbar;