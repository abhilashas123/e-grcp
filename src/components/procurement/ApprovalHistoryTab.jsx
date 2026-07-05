import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
} from "@mui/material";

const ApprovalHistoryTab = ({ request }) => {
  const history = [
    {
      approver: "Department Head",
      status: "Approved",
      date: request.requestDate,
    },
    {
      approver: "Finance Manager",
      status:
        request.status === "Approved"
          ? "Approved"
          : request.status,
      date: "20 June 2026",
    },
  ];

  return (
    <Paper sx={{ p: 3 }}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Approver</TableCell>
            <TableCell>Status</TableCell>
            <TableCell>Date</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {history.map((item, index) => (
            <TableRow key={index}>
              <TableCell>{item.approver}</TableCell>
              <TableCell>{item.status}</TableCell>
              <TableCell>{item.date}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Paper>
  );
};

export default ApprovalHistoryTab;