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

import VendorToolbar from "./VendorToolbar";
import VendorStatusChip from "./VendorStatusChip";

const vendors = [
  {
    id: "V001",
    name: "Dell Technologies",
    category: "IT",
    status: "Active"
  },
  {
    id: "V002",
    name: "HP",
    category: "Hardware",
    status: "Active"
  },
  {
    id: "V003",
    name: "Godrej",
    category: "Furniture",
    status: "Inactive"
  },
  {
    id: "V004",
    name: "Epson",
    category: "Electronics",
    status: "High Risk"
  },
  {
    id: "V005",
    name: "IKEA",
    category: "Furniture",
    status: "Active"
  }
];

const VendorTable = () => {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const filteredData = useMemo(() => {
    return vendors.filter((vendor) => {
      const matchesSearch =
        vendor.id.toLowerCase().includes(search.toLowerCase()) ||
        vendor.name.toLowerCase().includes(search.toLowerCase());

      const matchesFilter =
        filter === "All" || vendor.status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [search, filter]);

  return (
    <>
      <VendorToolbar
        search={search}
        onSearch={setSearch}
        filter={filter}
        onFilter={setFilter}
      />

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Vendor ID</TableCell>
              <TableCell>Name</TableCell>
              <TableCell>Category</TableCell>
              <TableCell>Status</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {filteredData.map((vendor) => (
              <TableRow
                key={vendor.id}
                hover
                onClick={() => navigate(`/vendors/${vendor.id}`)}
                sx={{
                  cursor: "pointer"
                }}
              >
                <TableCell>{vendor.id}</TableCell>

                <TableCell>{vendor.name}</TableCell>

                <TableCell>{vendor.category}</TableCell>

                <TableCell>
                  <VendorStatusChip
                    status={vendor.status}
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

export default VendorTable;