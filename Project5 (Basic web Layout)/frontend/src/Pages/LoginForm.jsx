import React, { useState } from "react";
import {
  Box,
  TextField,
  Button,
  Typography,
  InputAdornment,
  IconButton,
  FormControlLabel,
  Checkbox,
  Link,
  Paper,
} from "@mui/material";
import { Visibility, VisibilityOff, Lock, Email } from "@mui/icons-material";
import Swal from "sweetalert2";
import axios from "axios";
import { BaseUrl } from "../Library/Helper"; // ✅ Correct path

export default function LoginForm() {
  const [payload, setPayload] = useState({ username: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);

  const handleLoginChange = (e) => {
    const { name, value } = e.target;
    setPayload((prev) => ({ ...prev, [name]: value }));
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    if (!payload.username || !payload.password) {
      Swal.fire({ icon: "error", title: "Error", text: "Please fill all fields" });
      return;
    }

    try {
      await axios.post(`${BaseUrl}/api/userdetails`, {
        data: { username: payload.username, password: payload.password },
      });
      Swal.fire({ icon: "success", title: "Login Successful", text: "You are now logged in." });
    } catch (err) {
      console.error("API Error:", err?.response?.data ?? err?.message);
      //?? - nullish coalescing operator to handle undefined
      //?- optional chaining to safely access properties
      Swal.fire({ icon: "error", title: "Login Failed", text: "Invalid username or password." });
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "black",
        py: 5,
      }}
    >
      <Paper
        elevation={8}
        sx={{
          width: "350px",
          p: 4,
          borderRadius: "20px",
          background: "rgba(255, 255, 255, 0.1)",
          backdropFilter: "blur(12px)",
          color: "#fff",
        }}
      >
        <Typography variant="h5" sx={{ textAlign: "center", mb: 3, fontWeight: "bold" }}>
          Login
        </Typography>
        <form onSubmit={handleLoginSubmit}>
          <TextField
            fullWidth
            variant="standard"
            label="Username"
            name="username"
            value={payload.username}
            onChange={handleLoginChange}
            InputLabelProps={{ style: { color: "#fff" } }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Email sx={{ color: "#fff" }} />
                </InputAdornment>
              ),
              style: { color: "#fff" },
            }}
            sx={{ mb: 2 }}
          />
          <TextField
            fullWidth
            variant="standard"
            label="Password"
            name="password"
            type={showPassword ? "text" : "password"}
            value={payload.password}
            onChange={handleLoginChange}
            InputLabelProps={{ style: { color: "#fff" } }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Lock sx={{ color: "#fff" }} />
                </InputAdornment>
              ),
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={() => setShowPassword(!showPassword)} sx={{ color: "#fff" }}>
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
              style: { color: "#fff" },
            }}
            sx={{ mb: 2 }}
          />
          <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
            <FormControlLabel
              control={<Checkbox sx={{ color: "#fff" }} />}
              label={<Typography sx={{ color: "#fff" }}>Remember me</Typography>}
            />
            <Link href="#" underline="hover" sx={{ color: "#fff" }}>
              Forgot Password?
            </Link>
          </Box>
          <Button
            type="submit"
            variant="contained"
            fullWidth
            sx={{
              background: "#fff",
              color: "#000",
              borderRadius: "50px",
              py: 1,
              fontWeight: "bold",
            }}
          >
            Login
          </Button>
        </form>
      </Paper>
    </Box>
  );
}
