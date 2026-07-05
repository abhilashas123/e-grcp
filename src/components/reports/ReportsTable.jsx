import { useNavigate } from "react-router-dom";

import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";

import ReportStatusChip from "./ReportStatusChip";

const ReportsTable = ({ reports }) => {
  const navigate = useNavigate();

  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Report ID</TableCell>
            <TableCell>Report Name</TableCell>
            <TableCell>Module</TableCell>
            <TableCell>Generated Date</TableCell>
            <TableCell>Status</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {reports.map((item) => (
            <TableRow
              key={item.id}
              hover
              sx={{ cursor: "pointer" }}
              onClick={() => navigate(`/reports/${item.id}`)}
            >
              <TableCell>{item.id}</TableCell>
              <TableCell>{item.name}</TableCell>
              <TableCell>{item.module}</TableCell>
              <TableCell>{item.date}</TableCell>
              <TableCell>
                <ReportStatusChip status={item.status} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default ReportsTable;