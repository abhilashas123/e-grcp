import { Box, Grid } from "@mui/material";

import KpiCards from "./KpiCards";
import ProcurementChart from "./ProcurementChart";
import RiskTrendChart from "./RiskTrendChart";
import ComplianceTrendChart from "./ComplianceTrendChart";
import DepartmentSpendingChart from "./DepartmentSpendingChart";
import ActivityTimeline from "./ActivityTimeline";

const DashboardGrid = () => {
  return (
    <Box>
      <KpiCards />

      <Grid container spacing={3} sx={{ mt: 2 }}>
        <Grid item xs={12} md={6}>
          <ProcurementChart />
        </Grid>

        <Grid item xs={12} md={6}>
          <RiskTrendChart />
        </Grid>

        <Grid item xs={12} md={6}>
          <ComplianceTrendChart />
        </Grid>

        <Grid item xs={12} md={6}>
          <DepartmentSpendingChart />
        </Grid>

        <Grid item xs={12}>
          <ActivityTimeline />
        </Grid>
      </Grid>
    </Box>
  );
};

export default DashboardGrid;