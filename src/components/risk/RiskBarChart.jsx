import {
  Paper,
  Typography,
} from "@mui/material";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
} from "recharts";

const data = [
  {
    department: "IT",
    risks: 10,
  },
  {
    department: "Finance",
    risks: 8,
  },
  {
    department: "HR",
    risks: 4,
  },
  {
    department: "Procurement",
    risks: 12,
  },
  {
    department: "Operations",
    risks: 6,
  },
];

const RiskBarChart = () => {
  return (
    <Paper sx={{ p: 3 }}>
      <Typography
        variant="h6"
        gutterBottom
      >
        Department-wise Risks
      </Typography>

      <ResponsiveContainer
        width="100%"
        height={300}
      >
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="department" />

          <YAxis />

          <Tooltip />

          <Legend />

          <Bar
            dataKey="risks"
            fill="#1976d2"
          />
        </BarChart>
      </ResponsiveContainer>
    </Paper>
  );
};

export default RiskBarChart;