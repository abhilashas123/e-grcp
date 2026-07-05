import { NavLink } from "react-router-dom";
import Logo from "./Logo";

import {
  Drawer,
  Toolbar,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Box,
} from "@mui/material";

import navigationItems from "../../constants/navigation";

const drawerWidth = 260;
const collapsedWidth = 70;

const Sidebar = ({ open }) => {
  return (
    <Drawer
      variant="permanent"
      sx={{
        width: open ? drawerWidth : collapsedWidth,
        flexShrink: 0,

        "& .MuiDrawer-paper": {
          width: open ? drawerWidth : collapsedWidth,
          transition: "width .3s ease",
          overflowX: "hidden",
          boxSizing: "border-box",
          backgroundColor: "#1E293B",
          color: "#FFFFFF",
          borderRight: "none",
        },
      }}
    >
      <Toolbar>
        <Logo />
      </Toolbar>

      <Box sx={{ overflow: "auto" }}>
        <List>
          {navigationItems.map((item) => {
            const Icon = item.icon;

            return (
              <ListItemButton
                key={item.id}
                component={NavLink}
                to={item.path}
                sx={{
                  margin: "6px 12px",
                  borderRadius: 2,

                  "&.active": {
                    backgroundColor: "#1565C0",
                  },

                  "&:hover": {
                    backgroundColor: "#334155",
                  },

                  justifyContent: open
                    ? "initial"
                    : "center",
                }}
              >
                <ListItemIcon
                  sx={{
                    color: "#FFFFFF",
                    minWidth: 40,
                    justifyContent: "center",
                  }}
                >
                  <Icon />
                </ListItemIcon>

                {open && (
                  <ListItemText
                    primary={item.title}
                  />
                )}
              </ListItemButton>
            );
          })}
        </List>
      </Box>
    </Drawer>
  );
};

export default Sidebar;