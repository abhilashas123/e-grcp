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

import AuditToolbar from "./AuditToolbar";
import AuditStatusChip from "./AuditStatusChip";

const records = [
  {
    id: "AU001",
    plan: "Annual Procurement Audit",
    finding: "Vendor Documentation",
    report: "Audit Report 2026",
    action: "Update Records",
    status: "Completed"
  },
  {
    id: "AU002",
    plan: "Vendor Audit",
    finding: "Missing Certificates",
    report: "Vendor Review",
    action: "Collect Certificates",
    status: "Pending"
  },
  {
    id: "AU003",
    plan: "Finance Audit",
    finding: "Invoice Mismatch",
    report: "Finance Report",
    action: "Verify Invoices",
    status: "Open"
  },
  {
    id: "AU004",
    plan: "Compliance Audit",
    finding: "Policy Gap",
    report: "Compliance Report",
    action: "Update Policy",
    status: "Pending"
  },
  {
    id: "AU005",
    plan: "Security Audit",
    finding: "Access Review",
    report: "Security Report",
    action: "Revoke Access",
    status: "Completed"
  }
];

const AuditTable = () => {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const filteredData = useMemo(() => {
    return records.filter((item) => {
      const matchesSearch =
        item.plan.toLowerCase().includes(search.toLowerCase()) ||
        item.finding.toLowerCase().includes(search.toLowerCase());

      const matchesFilter =
        filter === "All" ||
        item.status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [search, filter]);

  return (
    <>
      <AuditToolbar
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
              <TableCell>Audit Plan</TableCell>
              <TableCell>Finding</TableCell>
              <TableCell>Report</TableCell>
              <TableCell>Corrective Action</TableCell>
              <TableCell>Status</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {filteredData.map((item) => (
              <TableRow
                key={item.id}
                hover
                sx={{ cursor: "pointer" }}
                onClick={() => navigate(`/audit/${item.id}`)}
              >
                <TableCell>{item.id}</TableCell>
                <TableCell>{item.plan}</TableCell>
                <TableCell>{item.finding}</TableCell>
                <TableCell>{item.report}</TableCell>
                <TableCell>{item.action}</TableCell>
                <TableCell>
                  <AuditStatusChip status={item.status} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </>
  );
};

export default AuditTable;