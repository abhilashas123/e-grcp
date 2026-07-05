import {
  ResponsiveContainer,
  BarChart,
  Bar,
 XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

import { Paper, Typography } from "@mui/material";

const data = [
  { month: "Jan", risks: 5 },
  { month: "Feb", risks: 8 },
  { month: "Mar", risks: 6 },
  { month: "Apr", risks: 7 },
  { month: "May", risks: 4 },
  { month: "Jun", risks: 3 },
];

const RiskTrendChart = () => {
  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h6" mb={2}>
        Risk Trend
      </Typography>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="risks" fill="#ef5350" />
        </BarChart>
      </ResponsiveContainer>
    </Paper>
  );
};

export default RiskTrendChart;