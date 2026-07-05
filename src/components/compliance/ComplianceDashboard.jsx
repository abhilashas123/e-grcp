import { Stack } from "@mui/material";

import ComplianceKPICards from "./ComplianceKPICards";
import ComplianceTable from "./ComplianceTable";
import ComplianceViolations from "./ComplianceViolations";
import MissingDocuments from "./MissingDocuments";
import ExpiredCertifications from "./ExpiredCertifications";

const ComplianceDashboard = () => {
  return (
    <Stack spacing={3}>
      <ComplianceKPICards />

      <ComplianceViolations />

      <MissingDocuments />

      <ExpiredCertifications />

      <ComplianceTable />
    </Stack>
  );
};

export default ComplianceDashboard;