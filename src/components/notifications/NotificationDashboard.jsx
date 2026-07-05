import { Stack } from "@mui/material";

import NotificationList from "./NotificationList";

const NotificationDashboard = () => {
  return (
    <Stack spacing={3}>
      <NotificationList />
    </Stack>
  );
};

export default NotificationDashboard;