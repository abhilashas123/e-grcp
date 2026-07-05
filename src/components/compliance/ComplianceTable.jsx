import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow
} from "@mui/material";

import ComplianceToolbar from "./ComplianceToolbar";
import ComplianceStatusChip from "./ComplianceStatusChip";

const records = [
  {
    id: "CP001",
    policy: "Procurement Policy",
    regulation: "ISO 37001",
    task: "Annual Review",
    status: "Compliant"
  },
  {
    id: "CP002",
    policy: "Vendor Policy",
    regulation: "ISO 9001",
    task: "Vendor Verification",
    status: "Pending"
  },
  {
    id: "CP003",
    policy: "Security Policy",
    regulation: "ISO 27001",
    task: "Security Audit",
    status: "Compliant"
  },
  {
    id: "CP004",
    policy: "Finance Policy",
    regulation: "SOX",
    task: "Documentation",
    status: "Overdue"
  },
  {
    id: "CP005",
    policy: "Risk Policy",
    regulation: "ISO 31000",
    task: "Risk Review",
    status: "Pending"
  }
];

const ComplianceTable = () => {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const filteredData = useMemo(() => {
    return records.filter((item) => {
      const matchesSearch =
        item.id.toLowerCase().includes(search.toLowerCase()) ||
        item.policy.toLowerCase().includes(search.toLowerCase()) ||
        item.regulation.toLowerCase().includes(search.toLowerCase());

      const matchesFilter =
        filter === "All" || item.status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [search, filter]);

  return (
    <>
      <ComplianceToolbar
        search={search}
        onSearch={setSearch}
        filter={filter}
        onFilter={setFilter}
      />

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Policy</TableCell>
              <TableCell>Regulatory Requirement</TableCell>
              <TableCell>Compliance Task</TableCell>
              <TableCell>Status</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {filteredData.map((item) => (
              <TableRow
                key={item.id}
                hover
                sx={{
                  cursor: "pointer"
                }}
                onClick={() => navigate(`/compliance/${item.id}`)}
              >
                <TableCell>{item.id}</TableCell>

                <TableCell>{item.policy}</TableCell>

                <TableCell>{item.regulation}</TableCell>

                <TableCell>{item.task}</TableCell>

                <TableCell>
                  <ComplianceStatusChip
                    status={item.status}
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </>
  );
};

export default ComplianceTable;