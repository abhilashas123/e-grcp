import { useDispatch } from "react-redux";
import { useNavigate, Link as RouterLink } from "react-router-dom";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

import {
  Avatar,
  Box,
  Button,
  Paper,
  TextField,
  Typography,
  Link,
} from "@mui/material";

import LockOutlinedIcon from "@mui/icons-material/LockOutlined";

import { toast } from "react-toastify";

import { login } from "../../features/auth/authSlice";
import { loginSchema } from "../../utils/validationSchema";

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(loginSchema),
  });

  const onSubmit = (data) => {
    dispatch(
      login({
        name: "Admin User",
        email: data.email,
        role: "Administrator",
      })
    );

    toast.success("Login Successful");

    navigate("/dashboard");
  };

  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      minHeight="100vh"
    >
      <Paper sx={{ p: 5, width: 400 }}>
        <Box textAlign="center">
          <Avatar
            sx={{
              bgcolor: "primary.main",
              mx: "auto",
              mb: 2,
            }}
          >
            <LockOutlinedIcon />
          </Avatar>

          <Typography
            variant="h5"
            mb={3}
          >
            Login
          </Typography>
        </Box>

        <form onSubmit={handleSubmit(onSubmit)}>
          <TextField
            fullWidth
            label="Email"
            margin="normal"
            {...register("email")}
            error={!!errors.email}
            helperText={errors.email?.message}
          />

          <TextField
            fullWidth
            label="Password"
            type="password"
            margin="normal"
            {...register("password")}
            error={!!errors.password}
            helperText={errors.password?.message}
          />

          <Box textAlign="right" mt={1}>
            <Link
              component={RouterLink}
              to="/forgot-password"
              underline="hover"
            >
              Forgot Password?
            </Link>
          </Box>

          <Button
            fullWidth
            variant="contained"
            type="submit"
            sx={{ mt: 3 }}
          >
            Login
          </Button>
        </form>
      </Paper>
    </Box>
  );
};

export default Login;