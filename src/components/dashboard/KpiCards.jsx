import { Grid } from "@mui/material";
import { useSelector } from "react-redux";

import KpiCard from "../cards/KpiCard";

const KpiCards = () => {
  const dashboard = useSelector((state) => state.dashboard);

  return (
    <Grid container spacing={3}>
      <Grid item xs={12} sm={6} md={3}>
        <KpiCard
          title="Total Requests"
          value={dashboard.totalRequests}
        />
      </Grid>

      <Grid item xs={12} sm={6} md={3}>
        <KpiCard
          title="Pending Requests"
          value={dashboard.pending}
        />
      </Grid>

      <Grid item xs={12} sm={6} md={3}>
        <KpiCard
          title="Approved Requests"
          value={dashboard.approved}
        />
      </Grid>

      <Grid item xs={12} sm={6} md={3}>
        <KpiCard
          title="Rejected Requests"
          value={dashboard.rejected}
        />
      </Grid>

      <Grid item xs={12} sm={6} md={4}>
        <KpiCard
          title="Vendors"
          value={dashboard.vendors}
        />
      </Grid>

      <Grid item xs={12} sm={6} md={4}>
        <KpiCard
          title="Risks"
          value={dashboard.risks}
        />
      </Grid>

      <Grid item xs={12} sm={6} md={4}>
        <KpiCard
          title="Compliance Issues"
          value={dashboard.complianceIssues}
        />
      </Grid>
    </Grid>
  );
};

export default KpiCards;