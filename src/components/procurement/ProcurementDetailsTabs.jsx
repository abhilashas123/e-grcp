import { useState } from "react";

import {
  Box,
  Paper,
  Tab,
  Tabs,
} from "@mui/material";

import OverviewTab from "./OverviewTab";
import AttachmentsTab from "./AttachmentsTab";
import ApprovalHistoryTab from "./ApprovalHistoryTab";
import CommentsTab from "./CommentsTab";
import AuditLogsTab from "./AuditLogsTab";

const ProcurementDetailsTabs = ({ request }) => {
  const [value, setValue] = useState(0);

  return (
    <Paper sx={{ p: 3 }}>
      <Tabs
        value={value}
        onChange={(e, newValue) =>
          setValue(newValue)
        }
      >
        <Tab label="Overview" />
        <Tab label="Attachments" />
        <Tab label="Approval History" />
        <Tab label="Comments" />
        <Tab label="Audit Logs" />
      </Tabs>

      <Box sx={{ mt: 3 }}>
        {value === 0 && (
          <OverviewTab request={request} />
        )}

        {value === 1 && (
          <AttachmentsTab request={request} />
        )}

        {value === 2 && (
          <ApprovalHistoryTab request={request} />
        )}

        {value === 3 && (
          <CommentsTab request={request} />
        )}

        {value === 4 && (
          <AuditLogsTab request={request} />
        )}
      </Box>
    </Paper>
  );
};

export default ProcurementDetailsTabs;