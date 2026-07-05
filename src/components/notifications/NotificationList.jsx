import { Stack } from "@mui/material";

import NotificationItem from "./NotificationItem";

const notifications = [
  {
    id: 1,
    title: "New Procurement Request",
    message: "A procurement request requires your approval.",
    priority: "High",
    read: false,
  },
  {
    id: 2,
    title: "Vendor Certificate Expired",
    message: "Vendor ABC certification has expired.",
    priority: "Medium",
    read: false,
  },
  {
    id: 3,
    title: "Audit Report Generated",
    message: "Monthly audit report is available.",
    priority: "Low",
    read: true,
  },
  {
    id: 4,
    title: "Compliance Alert",
    message: "Missing compliance document detected.",
    priority: "High",
    read: false,
  },
];

const NotificationList = () => {
  return (
    <Stack spacing={2}>
      {notifications.map((item) => (
        <NotificationItem
          key={item.id}
          notification={item}
        />
      ))}
    </Stack>
  );
};

export default NotificationList;