import {
  Card,
  CardContent,
  Typography,
  Chip,
  Stack,
} from "@mui/material";

const NotificationItem = ({ notification }) => {
  return (
    <Card
      sx={{
        bgcolor: notification.read
          ? "background.paper"
          : "#E3F2FD",
      }}
    >
      <CardContent>
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
        >
          <Typography variant="subtitle1">
            {notification.title}
          </Typography>

          <Chip
            label={notification.priority}
            color={
              notification.priority === "High"
                ? "error"
                : notification.priority === "Medium"
                ? "warning"
                : "success"
            }
            size="small"
          />
        </Stack>

        <Typography
          variant="body2"
          color="text.secondary"
          mt={1}
        >
          {notification.message}
        </Typography>

        <Chip
          sx={{ mt: 2 }}
          label={
            notification.read
              ? "Read"
              : "Unread"
          }
          color={
            notification.read
              ? "success"
              : "primary"
          }
        />
      </CardContent>
    </Card>
  );
};

export default NotificationItem;