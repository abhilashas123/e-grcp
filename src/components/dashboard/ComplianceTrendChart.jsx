import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

import { Paper, Typography } from "@mui/material";

const data = [
  { month: "Jan", issues: 2 },
  { month: "Feb", issues: 3 },
  { month: "Mar", issues: 5 },
  { month: "Apr", issues: 4 },
  { month: "May", issues: 3 },
  { month: "Jun", issues: 2 },
];

const ComplianceTrendChart = () => {
  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h6" mb={2}>
        Compliance Trend
      </Typography>

      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Area
            type="monotone"
            dataKey="issues"
            stroke="#1976d2"
            fill="#90caf9"
          />
        </AreaChart>
      </ResponsiveContainer>
    </Paper>
  );
};

export default ComplianceTrendChart;