import { Badge, IconButton, Tooltip } from "@mui/material";
import NotificationsIcon from "@mui/icons-material/Notifications";

const NotificationMenu = () => {
  return (
    <Tooltip title="Notifications">
      <IconButton color="inherit">
        <Badge badgeContent={7} color="error">
          <NotificationsIcon />
        </Badge>
      </IconButton>
    </Tooltip>
  );
};

export default NotificationMenu;