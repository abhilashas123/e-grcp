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

import RiskToolbar from "./RiskToolbar";
import RiskStatusChip from "./RiskStatusChip";

const risks = [
  {
    id: "R001",
    title: "Vendor Delay",
    category: "Procurement",
    level: "High"
  },
  {
    id: "R002",
    title: "Data Leakage",
    category: "Security",
    level: "High"
  },
  {
    id: "R003",
    title: "Budget Overrun",
    category: "Finance",
    level: "Medium"
  },
  {
    id: "R004",
    title: "Compliance Issue",
    category: "Audit",
    level: "Medium"
  },
  {
    id: "R005",
    title: "Late Approval",
    category: "Operations",
    level: "Low"
  }
];

const RiskTable = () => {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const filteredData = useMemo(() => {
    return risks.filter((risk) => {
      const matchesSearch =
        risk.id.toLowerCase().includes(search.toLowerCase()) ||
        risk.title.toLowerCase().includes(search.toLowerCase());

      const matchesFilter =
        filter === "All" || risk.level === filter;

      return matchesSearch && matchesFilter;
    });
  }, [search, filter]);

  return (
    <>
      <RiskToolbar
        search={search}
        onSearch={setSearch}
        filter={filter}
        onFilter={setFilter}
      />

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Risk ID</TableCell>
              <TableCell>Title</TableCell>
              <TableCell>Category</TableCell>
              <TableCell>Risk Level</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {filteredData.map((risk) => (
              <TableRow
                key={risk.id}
                hover
                sx={{ cursor: "pointer" }}
                onClick={() =>
                  navigate(`/risk/${risk.id}`)
                }
              >
                <TableCell>{risk.id}</TableCell>

                <TableCell>{risk.title}</TableCell>

                <TableCell>{risk.category}</TableCell>

                <TableCell>
                  <RiskStatusChip
                    level={risk.level}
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

export default RiskTable;