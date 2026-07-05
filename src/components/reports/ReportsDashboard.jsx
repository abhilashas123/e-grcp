import { useState } from "react";
import { Stack } from "@mui/material";
import { toast } from "react-toastify";

import ReportsToolbar from "./ReportsToolbar";
import ReportsTable from "./ReportsTable";
import SavedReports from "./SavedReports";

import reportData from "../../mocks/reportData";

import {
  exportToCSV,
  exportToExcel,
} from "../../utils/exportData";

const ReportsDashboard = () => {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const filteredReports = reportData.filter((report) => {
    const matchesSearch =
      report.name.toLowerCase().includes(search.toLowerCase()) ||
      report.module.toLowerCase().includes(search.toLowerCase()) ||
      report.id.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || report.status === filter;

    return matchesSearch && matchesFilter;
  });

  const handleExportCSV = () => {
    exportToCSV(filteredReports, "Reports");
    toast.success("CSV Exported Successfully");
  };

  const handleExportExcel = () => {
    exportToExcel(filteredReports, "Reports");
    toast.success("Excel Exported Successfully");
  };

  return (
    <Stack spacing={3}>
      <ReportsToolbar
        search={search}
        onSearch={setSearch}
        filter={filter}
        onFilter={setFilter}
        onExportCSV={handleExportCSV}
        onExportExcel={handleExportExcel}
      />

      <ReportsTable reports={filteredReports} />

      <SavedReports />
    </Stack>
  );
};

export default ReportsDashboard;