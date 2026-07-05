import { Stack } from "@mui/material";

import VendorKPICards from "./VendorKPICards";
import VendorTable from "./VendorTable";

const VendorDashboard = () => {
  return (
    <Stack spacing={3}>
      <VendorKPICards />
      <VendorTable />
    </Stack>
  );
};

export default VendorDashboard;