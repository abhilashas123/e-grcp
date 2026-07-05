import { Button, Paper, Typography, Box } from "@mui/material";
import { useNavigate } from "react-router-dom";

const SessionExpired = () => {
  const navigate = useNavigate();

  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      minHeight="100vh"
    >
      <Paper
        sx={{
          p: 5,
          width: 420,
          textAlign: "center",
        }}
      >
        <Typography
          variant="h4"
          color="error"
          gutterBottom
        >
          Session Expired
        </Typography>

        <Typography sx={{ mb: 4 }}>
          Your session has expired. Please login again to continue.
        </Typography>

        <Button
          variant="contained"
          fullWidth
          onClick={() => navigate("/login")}
        >
          Go to Login
        </Button>
      </Paper>
    </Box>
  );
};

export default SessionExpired;