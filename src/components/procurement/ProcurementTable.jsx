import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TableSortLabel,
  Box,
  Button,
} from "@mui/material";

import procurementData from "../../mocks/procurementData";
import ProcurementToolbar from "./ProcurementToolbar";
import StatusChip from "./StatusChip";

import {
  exportToCSV,
  exportToExcel,
} from "../../utils/exportData";

const ProcurementTable = () => {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [orderBy, setOrderBy] = useState("id");
  const [order, setOrder] = useState("asc");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const filteredData = useMemo(() => {

    const localData =
      JSON.parse(localStorage.getItem("procurements")) || [];

    let data = [...procurementData, ...localData];

    if (filter !== "All") {
      data = data.filter(
        (item) => item.status === filter
      );
    }

    if (search.trim()) {
      data = data.filter(
        (item) =>
          item.id
            .toLowerCase()
            .includes(search.toLowerCase()) ||
          item.itemName
            .toLowerCase()
            .includes(search.toLowerCase()) ||
          item.department
            .toLowerCase()
            .includes(search.toLowerCase()) ||
          item.vendor
            .toLowerCase()
            .includes(search.toLowerCase())
      );
    }

    data.sort((a, b) => {
      if (a[orderBy] < b[orderBy]) {
        return order === "asc" ? -1 : 1;
      }

      if (a[orderBy] > b[orderBy]) {
        return order === "asc" ? 1 : -1;
      }

      return 0;
    });

    return data;

  }, [search, filter, order, orderBy]);

  const handleSort = (column) => {
    const isAscending =
      orderBy === column && order === "asc";

    setOrder(isAscending ? "desc" : "asc");
    setOrderBy(column);
  };

  const handlePageChange = (event, newPage) => {
    setPage(newPage);
  };

  const handleRowsChange = (event) => {
    setRowsPerPage(
      parseInt(event.target.value, 10)
    );
    setPage(0);
  };

  const handleExportCSV = () => {
    exportToCSV(filteredData, "procurement-data");
    toast.success("CSV Exported Successfully");
  };

  const handleExportExcel = () => {
    exportToExcel(filteredData, "procurement-data");
    toast.success("Excel Exported Successfully");
  };

  return (
    <Paper sx={{ p: 3 }}>

      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        mb={3}
      >
        
        <ProcurementToolbar
  search={search}
  onSearch={setSearch}
  filter={filter}
  onFilter={setFilter}
  onExportCSV={handleExportCSV}
  onExportExcel={handleExportExcel}
  onNewRequest={() => navigate("/procurement/new")}
/>

      </Box>

      <TableContainer>
        <Table>

          <TableHead>
            <TableRow>

              {[
                "id",
                "itemName",
                "department",
                "vendor",
                "amount",
              ].map((column) => (
                <TableCell key={column}>
                  <TableSortLabel
                    active={orderBy === column}
                    direction={
                      orderBy === column
                        ? order
                        : "asc"
                    }
                    onClick={() =>
                      handleSort(column)
                    }
                  >
                    {column === "id" &&
                      "Request ID"}

                    {column === "itemName" &&
                      "Item"}

                    {column === "department" &&
                      "Department"}

                    {column === "vendor" &&
                      "Vendor"}

                    {column === "amount" &&
                      "Amount"}
                  </TableSortLabel>
                </TableCell>
              ))}

              <TableCell>Status</TableCell>

            </TableRow>
          </TableHead>

          <TableBody>

            {filteredData
              .slice(
                page * rowsPerPage,
                page * rowsPerPage +
                  rowsPerPage
              )
              .map((item) => (

                <TableRow
                  hover
                  key={item.id}
                  sx={{ cursor: "pointer" }}
                  onClick={() =>
                    navigate(
                      `/procurement/${item.id}`
                    )
                  }
                >

                  <TableCell>
                    {item.id}
                  </TableCell>

                  <TableCell>
                    {item.itemName}
                  </TableCell>

                  <TableCell>
                    {item.department}
                  </TableCell>

                  <TableCell>
                    {item.vendor}
                  </TableCell>

                  <TableCell>
                    ₹{item.amount.toLocaleString()}
                  </TableCell>

                  <TableCell>
                    <StatusChip
                      status={item.status}
                    />
                  </TableCell>

                </TableRow>

              ))}

          </TableBody>

        </Table>
      </TableContainer>

      <TablePagination
        component="div"
        count={filteredData.length}
        page={page}
        onPageChange={handlePageChange}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={
          handleRowsChange
        }
        rowsPerPageOptions={[5, 10]}
      />

    </Paper>
  );
};

export default ProcurementTable;