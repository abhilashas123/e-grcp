import React from "react";
import {
  Box,
  Button,
  Paper,
  Typography,
} from "@mui/material";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      hasError: false,
    };
  }

  static getDerivedStateFromError() {
    return {
      hasError: true,
    };
  }

  componentDidCatch(error, errorInfo) {
    console.error(error);
    console.error(errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <Box
          display="flex"
          justifyContent="center"
          alignItems="center"
          minHeight="100vh"
        >
          <Paper sx={{ p: 5, textAlign: "center" }}>
            <Typography
              variant="h4"
              gutterBottom
            >
              Something went wrong
            </Typography>

            <Typography
              color="text.secondary"
              mb={3}
            >
              An unexpected error occurred.
            </Typography>

            <Button
              variant="contained"
              onClick={() =>
                window.location.reload()
              }
            >
              Reload
            </Button>
          </Paper>
        </Box>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;