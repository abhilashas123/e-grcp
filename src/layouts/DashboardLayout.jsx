import { Box, Toolbar } from "@mui/material";
import { Outlet } from "react-router-dom";
import { useState } from "react";

import Sidebar from "../components/layout/Sidebar";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";

const drawerWidth = 260;
const collapsedWidth = 70;

const DashboardLayout = ({ toggleTheme, mode }) => {
  const [open, setOpen] = useState(true);

  const toggleDrawer = () => {
    setOpen((prev) => !prev);
  };

  return (
    <Box
      sx={{
        display: "flex",
        minHeight: "100vh",
        backgroundColor: "background.default",
      }}
    >
      <Sidebar open={open} />

      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          flexGrow: 1,
          ml: open ? `${drawerWidth}px` : `${collapsedWidth}px`,
          transition: "margin 0.3s ease",
        }}
      >
        <Header
          toggleTheme={toggleTheme}
          mode={mode}
          toggleDrawer={toggleDrawer}
          open={open}
        />

        <Toolbar />

        <Box
          component="main"
          sx={{
            flexGrow: 1,
            p: 4,
          }}
        >
          <Outlet />
        </Box>

        <Footer />
      </Box>
    </Box>
  );
};

export default DashboardLayout;