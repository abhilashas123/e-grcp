import { Stack } from "@mui/material";

import AuditKPICards from "./AuditKPICards";
import AuditHistory from "./AuditHistory";
import AuditReports from "./AuditReports";
import UserActivities from "./UserActivities";
import SystemLogs from "./SystemLogs";
import AuditTable from "./AuditTable";

const AuditDashboard = () => {
  return (
    <Stack spacing={3}>
      <AuditKPICards />

      <AuditHistory />

      <AuditReports />

      <UserActivities />

      <SystemLogs />

      <AuditTable />
    </Stack>
  );
};

export default AuditDashboard;