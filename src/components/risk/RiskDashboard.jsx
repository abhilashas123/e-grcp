import { Stack } from "@mui/material";

import RiskKPICards from "./RiskKPICards";
import RiskTrendChart from "./RiskTrendChart";
import RiskDistributionChart from "./RiskDistributionChart";
import RiskHeatMap from "./RiskHeatMap";
import RiskMatrix from "./RiskMatrix";
import RiskPieChart from "./RiskPieChart";
import RiskBarChart from "./RiskBarChart";
import RiskTable from "./RiskTable";

const RiskDashboard = () => {
  return (
    <Stack spacing={3}>
      <RiskKPICards />

      <RiskTrendChart />

      <RiskDistributionChart />

      <RiskHeatMap />

      <RiskMatrix />

      <RiskPieChart />

      <RiskBarChart />

      <RiskTable />
    </Stack>
  );
};

export default RiskDashboard;