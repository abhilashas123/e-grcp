import { useState } from "react";

import {
  Box,
  Paper,
  Tab,
  Tabs
} from "@mui/material";

import PlanTab from "./PlanTab";
import FindingsTab from "./FindingsTab";
import ReportsTab from "./ReportsTab";
import CorrectiveActionTab from "./CorrectiveActionTab";

const AuditDetailsTabs = () => {
  const [value, setValue] = useState(0);

  return (
    <Paper sx={{ p: 3 }}>
      <Tabs
        value={value}
        onChange={(event, newValue) => setValue(newValue)}
      >
        <Tab label="Audit Plan" />
        <Tab label="Findings" />
        <Tab label="Report" />
        <Tab label="Corrective Action" />
      </Tabs>

      <Box sx={{ mt: 3 }}>
        {value === 0 && <PlanTab />}
        {value === 1 && <FindingsTab />}
        {value === 2 && <ReportsTab />}
        {value === 3 && <CorrectiveActionTab />}
      </Box>
    </Paper>
  );
};

export default AuditDetailsTabs;