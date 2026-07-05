import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

import { Paper, Typography } from "@mui/material";

const data = [
  { month: "Jan", requests: 20 },
  { month: "Feb", requests: 28 },
  { month: "Mar", requests: 35 },
  { month: "Apr", requests: 40 },
  { month: "May", requests: 30 },
  { month: "Jun", requests: 48 },
];

const ProcurementChart = () => {
  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h6" mb={2}>
        Monthly Procurement Trend
      </Typography>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="month" />

          <YAxis />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="requests"
            stroke="#1976d2"
            strokeWidth={3}
          />
        </LineChart>
      </ResponsiveContainer>
    </Paper>
  );
};

export default ProcurementChart;