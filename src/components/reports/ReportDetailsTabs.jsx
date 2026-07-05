import { useState } from "react";

import {
  Box,
  Paper,
  Tab,
  Tabs
} from "@mui/material";

import SummaryTab from "./SummaryTab";
import DataTab from "./DataTab";
import DownloadTab from "./DownloadTab";

const ReportDetailsTabs = () => {
  const [value, setValue] = useState(0);

  return (
    <Paper sx={{ p: 3 }}>
      <Tabs
        value={value}
        onChange={(event, newValue) => setValue(newValue)}
      >
        <Tab label="Summary" />
        <Tab label="Report Data" />
        <Tab label="Download" />
      </Tabs>

      <Box sx={{ mt: 3 }}>
        {value === 0 && <SummaryTab />}
        {value === 1 && <DataTab />}
        {value === 2 && <DownloadTab />}
      </Box>
    </Paper>
  );
};

export default ReportDetailsTabs;