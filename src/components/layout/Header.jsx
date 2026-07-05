import {
  AppBar,
  Toolbar,
  IconButton,
  InputBase,
  Box,
} from "@mui/material";

import { useState } from "react";
import { useNavigate } from "react-router-dom";

import MenuIcon from "@mui/icons-material/Menu";
import SearchIcon from "@mui/icons-material/Search";

import ThemeSwitcher from "./ThemeSwitcher";
import NotificationMenu from "./NotificationMenu";
import UserProfileMenu from "./UserProfileMenu";

const drawerWidth = 260;
const collapsedWidth = 70;

const Header = ({
  toggleTheme,
  mode,
  toggleDrawer,
  open,
}) => {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");

  const handleSearch = (e) => {
    if (e.key !== "Enter") return;

    const value = search.trim().toLowerCase();

    if (value === "") return;

    if (
      value.includes("procurement") ||
      value.startsWith("pr")
    ) {
      navigate("/procurement");
    } else if (value.includes("vendor")) {
      navigate("/vendors");
    } else if (value.includes("risk")) {
      navigate("/risk");
    } else if (value.includes("compliance")) {
      navigate("/compliance");
    } else if (value.includes("audit")) {
      navigate("/audit");
    } else if (value.includes("approval")) {
      navigate("/approval");
    } else if (value.includes("notification")) {
      navigate("/notifications");
    } else if (value.includes("report")) {
      navigate("/reports");
    } else if (value.includes("setting")) {
      navigate("/settings");
    } else if (value.includes("dashboard")) {
      navigate("/dashboard");
    } else {
      alert("No matching page found");
    }

    setSearch("");
  };

  return (
    <AppBar
      position="fixed"
      elevation={1}
      sx={{
        width: open
          ? `calc(100% - ${drawerWidth}px)`
          : `calc(100% - ${collapsedWidth}px)`,

        ml: open
          ? `${drawerWidth}px`
          : `${collapsedWidth}px`,

        transition: "all .3s ease",

        backgroundColor: "background.paper",
        color: "text.primary",
        borderBottom: "1px solid",
        borderColor: "divider",
      }}
    >
      <Toolbar>
        <IconButton
          color="inherit"
          onClick={toggleDrawer}
        >
          <MenuIcon />
        </IconButton>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            width: 360,
            ml: 3,
            px: 2,
            py: 0.7,
            borderRadius: 2,
            backgroundColor: "action.hover",
          }}
        >
          <SearchIcon />

          <InputBase
            placeholder="Search procurement, vendors..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            onKeyDown={handleSearch}
            sx={{
              ml: 1,
              flex: 1,
            }}
          />
        </Box>

        <Box sx={{ flexGrow: 1 }} />

        <NotificationMenu />

        <ThemeSwitcher
          toggleTheme={toggleTheme}
          mode={mode}
        />

        <UserProfileMenu />
      </Toolbar>
    </AppBar>
  );
};

export default Header;