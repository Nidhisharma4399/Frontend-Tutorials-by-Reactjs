import React, { useState, useEffect } from "react";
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
import toast, { Toaster } from "react-hot-toast";
import axios from "axios";
import { BaseUrl } from "../Library/Helper";

export default function LoginForm() {
  const [payload, setPayload] = useState({ username: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);

  // Single function to handle changes & submit
  const handleChange = (e) => {
  const { name, value, type } = e.target;

    if (type === "submit") {
      if (!payload.username || !payload.password) {
        toast.error("Please fill all fields");
        return;
      }
      setPayload((prev) => ({ ...prev, submit: true }));
    } else {
      setPayload((prev) => ({ ...prev, [name]: value }));
    }
  };


  // API call when submit flag is set
  useEffect(() => {
  if (payload.submit) {
    const { username, password } = payload;
    axios
      .post(`${BaseUrl}/api/userdetails`, { data: { username, password } })
      .then((res) => {
        toast.success("Logged in successfully!");
      })
      .catch((err) => {
        toast.error("Login failed");
        console.error("API Error:", err);
      })
      .finally(() => {
        setPayload((prev) => ({ ...prev, submit: false }));
      });
  }
}, [payload]);


  return (
    <Box
      sx={{
        position: "relative",
        height: "590px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        background: "black",
      }}
    >
      <Toaster position="top-center" />
      {/* Animated Background */}
      <Box
        sx={{
          position: "absolute",
          width: "200%",
          height: "200%",
          background:
            "radial-gradient(circle at 30% 30%, rgba(255,0,150,0.5), transparent 60%), radial-gradient(circle at 70% 70%, rgba(0,255,150,0.5), transparent 60%), radial-gradient(circle at 60% 40%, rgba(0,150,255,0.5), transparent 60%)",
          animation: "moveBg 20s linear infinite",
          "@keyframes moveBg": {
            "0%": { transform: "translate(0,0) rotate(0deg)" },
            "50%": { transform: "translate(-25%, -25%) rotate(180deg)" },
            "100%": { transform: "translate(0,0) rotate(360deg)" },
          },
        }}
      />

      {/* Login Card */}
      <Paper
        elevation={8}
        sx={{
          width: "350px",
          p: 4,
          borderRadius: "20px",
          background: "rgba(255, 255, 255, 0.1)",
          backdropFilter: "blur(12px)",
          color: "#fff",
          zIndex: 1,
        }}
      >
        <Typography
          variant="h5"
          sx={{ textAlign: "center", mb: 3, fontWeight: "bold" }}
        >
          Login
        </Typography>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            setPayload((prev) => ({ ...prev, submit: true }));

          }}
        >
          <TextField
              fullWidth
              variant="standard"
              label="Username"
              name="username"
              value={payload.username}
              onChange={handleChange}
              InputLabelProps={{ style: { color: "#fff" } }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Email sx={{ color: "#fff" }} />
                  </InputAdornment>
                ),
                style: { color: "#fff" },
              }}
              sx={{
                mb: 2,
                "& .MuiInput-underline:before": {
                  borderBottomColor: "rgba(255,255,255,0.6)",
                },
                "& .MuiInput-underline:after": { borderBottomColor: "#fff" },
              }}
          />

          <TextField
            fullWidth
            variant="standard"
            label="Password"
            name="password"
            type={showPassword ? "text" : "password"}
            value={payload.password}
            onChange={handleChange}
            InputLabelProps={{ style: { color: "#fff" } }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Lock sx={{ color: "#fff" }} />
                </InputAdornment>
              ),
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={() => setShowPassword(!showPassword)}>
                    {showPassword ? (
                      <VisibilityOff sx={{ color: "#fff" }} />
                    ) : (
                      <Visibility sx={{ color: "#fff" }} />
                    )}
                  </IconButton>
                </InputAdornment>
              ),
              style: { color: "#fff" },
            }}
            sx={{
              mb: 2,
              "& .MuiInput-underline:before": {
                borderBottomColor: "rgba(255,255,255,0.6)",
              },
              "& .MuiInput-underline:after": { borderBottomColor: "#fff" },
            }}
          />

          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mb: 2,
            }}
          >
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
              "&:hover": { background: "rgba(255,255,255,0.8)" },
            }}
          >
            Login
          </Button>

          <Typography
            variant="body2"
            sx={{ textAlign: "center", mt: 2, color: "#fff" }}
          >
            Don’t have an account?{" "}
            <Link
              href="#"
              underline="hover"
              sx={{ color: "#fff", fontWeight: "bold" }}
            >
              Register
            </Link>
          </Typography>
        </form>
      </Paper>
    </Box>
  );
}
