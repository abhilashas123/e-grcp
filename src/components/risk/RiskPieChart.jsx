import {
  Paper,
  Typography,
} from "@mui/material";

import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from "recharts";

const data = [
  { name: "Low", value: 8 },
  { name: "Medium", value: 15 },
  { name: "High", value: 10 },
  { name: "Critical", value: 5 },
];

const COLORS = [
  "#4CAF50",
  "#FFC107",
  "#FF9800",
  "#F44336",
];

const RiskPieChart = () => {
  return (
    <Paper sx={{ p: 3 }}>
      <Typography
        variant="h6"
        gutterBottom
      >
        Risk Distribution (Pie Chart)
      </Typography>

      <ResponsiveContainer
        width="100%"
        height={300}
      >
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            outerRadius={100}
            label
          >
            {data.map((entry, index) => (
              <Cell
                key={entry.name}
                fill={COLORS[index]}
              />
            ))}
          </Pie>

          <Tooltip />

          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </Paper>
  );
};

export default RiskPieChart;