import { useState } from "react";

import {
  Paper,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Button,
  Stack,
} from "@mui/material";

import ApprovalToolbar from "./ApprovalToolbar";
import ApprovalStatusChip from "./ApprovalStatusChip";

const initialData = [
  {
    id: "REQ-001",
    requester: "John",
    department: "IT",
    amount: 120000,
    status: "Pending",
  },
  {
    id: "REQ-002",
    requester: "David",
    department: "Finance",
    amount: 85000,
    status: "Approved",
  },
  {
    id: "REQ-003",
    requester: "Sara",
    department: "HR",
    amount: 45000,
    status: "Rejected",
  },
  {
    id: "REQ-004",
    requester: "Alex",
    department: "Operations",
    amount: 99000,
    status: "Escalated",
  },
];

const ApprovalTable = () => {
  const [rows, setRows] = useState(initialData);
  const [filter, setFilter] = useState("All");

  const handleStatus = (id, status) => {
    setRows((prev) =>
      prev.map((row) =>
        row.id === id ? { ...row, status } : row
      )
    );
  };

  const filteredRows =
    filter === "All"
      ? rows
      : rows.filter((row) => row.status === filter);

  return (
    <Paper sx={{ p: 3 }}>
      <ApprovalToolbar
        filter={filter}
        onFilter={setFilter}
      />

      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Request ID</TableCell>
            <TableCell>Requester</TableCell>
            <TableCell>Department</TableCell>
            <TableCell>Amount</TableCell>
            <TableCell>Status</TableCell>
            <TableCell align="center">
              Actions
            </TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {filteredRows.map((row) => (
            <TableRow key={row.id}>
              <TableCell>{row.id}</TableCell>

              <TableCell>
                {row.requester}
              </TableCell>

              <TableCell>
                {row.department}
              </TableCell>

              <TableCell>
                ₹{row.amount.toLocaleString()}
              </TableCell>

              <TableCell>
                <ApprovalStatusChip
                  status={row.status}
                />
              </TableCell>

              <TableCell>
                <Stack
                  direction="row"
                  spacing={1}
                  flexWrap="wrap"
                >
                  <Button
                    size="small"
                    variant="contained"
                    color="success"
                    onClick={() =>
                      handleStatus(
                        row.id,
                        "Approved"
                      )
                    }
                  >
                    Approve
                  </Button>

                  <Button
                    size="small"
                    variant="contained"
                    color="error"
                    onClick={() =>
                      handleStatus(
                        row.id,
                        "Rejected"
                      )
                    }
                  >
                    Reject
                  </Button>

                  <Button
                    size="small"
                    variant="outlined"
                    color="warning"
                    onClick={() =>
                      handleStatus(
                        row.id,
                        "Pending"
                      )
                    }
                  >
                    Send Back
                  </Button>

                  <Button
                    size="small"
                    variant="outlined"
                    color="info"
                    onClick={() =>
                      handleStatus(
                        row.id,
                        "Escalated"
                      )
                    }
                  >
                    Delegate
                  </Button>
                </Stack>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Paper>
  );
};

export default ApprovalTable;