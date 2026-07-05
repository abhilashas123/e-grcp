import { useState } from "react";

import {
  Box,
  Paper,
  Tab,
  Tabs
} from "@mui/material";

import PolicyTab from "./PolicyTab";
import RegulationTab from "./RegulationTab";
import TaskTab from "./TaskTab";
import ReportTab from "./ReportTab";

const ComplianceDetailsTabs = () => {
  const [value, setValue] = useState(0);

  return (
    <Paper sx={{ p: 3 }}>
      <Tabs
        value={value}
        onChange={(event, newValue) => setValue(newValue)}
      >
        <Tab label="Policy" />
        <Tab label="Regulation" />
        <Tab label="Task" />
        <Tab label="Report" />
      </Tabs>

      <Box sx={{ mt: 3 }}>
        {value === 0 && <PolicyTab />}
        {value === 1 && <RegulationTab />}
        {value === 2 && <TaskTab />}
        {value === 3 && <ReportTab />}
      </Box>
    </Paper>
  );
};

export default ComplianceDetailsTabs;