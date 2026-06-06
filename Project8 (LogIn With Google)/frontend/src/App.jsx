import React, { useState } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Checkbox,
  FormControlLabel,
  Divider,
  Link,
  IconButton,
  Dialog,
  CircularProgress,
  Snackbar,
  Alert,
} from "@mui/material";
import { Close } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";

const App = ({ onClose }) => {
  const [mobile, setMobile] = useState("");
  const [agree, setAgree] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  // 🔔 Snackbar State
  const [toast, setToast] = useState({
    open: false,
    message: "",
    severity: "info",
  });

  const navigate = useNavigate();

  // Show toaster
  const showToast = (message, severity = "info") => {
    setToast({ open: true, message, severity });
  };

  // Handle OTP login
  const handleOtpLogin = () => {
    if (!mobile) {
      showToast("Please enter your mobile number", "error");
      return;
    }

    if (!agree) {
      showToast("Please agree to the Terms and Conditions", "error");
      return;
    }

    if (!/^\d{10}$/.test(mobile)) {
      showToast("Please enter a valid 10-digit mobile number", "error");
      return;
    }

    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      showToast(`OTP has been sent to ${mobile}`, "success");
    }, 1500);
  };

  // Handle Google login
  const handleGoogleLogin = () => {
    setIsLoading(true);

    try {
      const lastAttempt = localStorage.getItem("lastGoogleAuthAttempt");
      if (lastAttempt) {
        const timeSinceLastAttempt = Date.now() - parseInt(lastAttempt);
        if (timeSinceLastAttempt < 30000) {
          showToast("Please wait before trying again", "error");
          setIsLoading(false);
          return;
        }
      }

      localStorage.setItem("lastGoogleAuthAttempt", Date.now().toString());
      window.location.href = "http://localhost:1337/api/connect/google";
    } catch (err) {
      showToast("Failed to initiate Google login", "error");
      setIsLoading(false);
    }
  };

  // Handle skip login
  const handleSkip = () => {
    if (onClose) {
      onClose();
    } else {
      navigate("/");
    }
  };

  return (
    <>
      <Dialog
        open={true}
        onClose={isLoading ? undefined : onClose}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          style: {
            borderRadius: 16,
            overflow: "visible",
          },
        }}
      >
        <Box sx={{ position: "relative" }}>
          <IconButton
            onClick={isLoading ? undefined : onClose}
            sx={{
              position: "absolute",
              right: 8,
              top: 8,
              zIndex: 1,
              backgroundColor: "rgba(0,0,0,0.1)",
              "&:hover": {
                backgroundColor: "rgba(0,0,0,0.2)",
              },
              ...(isLoading && { opacity: 0.5, cursor: "not-allowed" }),
            }}
            disabled={isLoading}
          >
            <Close />
          </IconButton>

          <Card
            sx={{
              width: "100%",
              borderRadius: 3,
              boxShadow: 6,
              border: "none",
              opacity: isLoading ? 0.7 : 1,
            }}
          >
            <CardContent sx={{ p: 3, position: "relative" }}>
              {isLoading && (
                <Box
                  sx={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: "rgba(255, 255, 255, 0.8)",
                    zIndex: 10,
                    borderRadius: 3,
                  }}
                >
                  <CircularProgress />
                </Box>
              )}

              {/* Logo */}
              <Box sx={{ display: "flex", justifyContent: "center", mb: 2 }}>
                <img
                  src="https://akam.cdn.jdmagicbox.com/images/icontent/jdrwd/jdlogosvg.svg"
                  alt="Just Dial Logo"
                  style={{ height: 36 }}
                />
              </Box>

              {/* Welcome Text */}
              <Typography
                align="center"
                sx={{ mt: 1, fontWeight: 800, fontSize: 17 }}
                color="text.primary"
              >
                Welcome
              </Typography>
              <Typography
                align="center"
                variant="body2"
                color="text.secondary"
                sx={{ mb: 3, fontWeight: 600 }}
              >
                Login for a seamless experience
              </Typography>

              {/* Mobile Input */}
              <TextField
                fullWidth
                label="Enter Mobile Number"
                variant="outlined"
                value={mobile}
                onChange={(e) =>
                  setMobile(e.target.value.replace(/\D/g, "").slice(0, 10))
                }
                placeholder="Enter Mobile Number"
                InputProps={{
                  startAdornment: <Typography sx={{ mr: 1 }}>+91</Typography>,
                }}
                sx={{ mb: 1 }}
                disabled={isLoading}
              />
              <Typography sx={{ fontSize: "12px" }}>
                * Indicates mandatory fields
              </Typography>

              {/* Terms Checkbox */}
              <FormControlLabel
                control={
                  <Checkbox
                    checked={agree}
                    onChange={(e) => setAgree(e.target.checked)}
                    color="primary"
                    disabled={isLoading}
                  />
                }
                label={
                  <Typography variant="body2">
                    I Agree to{" "}
                    <Link href="#" underline="hover">
                      Terms and Conditions
                    </Link>{" "}
                    &{" "}
                    <Link href="#" underline="hover">
                      Privacy Policy
                    </Link>
                  </Typography>
                }
                sx={{ mt: 1, mb: 1 }}
              />

              {/* OTP Button */}
              <Button
                fullWidth
                variant="contained"
                size="large"
                sx={{
                  mt: 2,
                  bgcolor: "#1976d2",
                  "&:hover": { bgcolor: "#0d47a1" },
                  borderRadius: 2,
                  py: 1.5,
                }}
                onClick={handleOtpLogin}
                disabled={isLoading}
              >
                {isLoading ? <CircularProgress size={24} /> : "Login with OTP"}
              </Button>

              {/* Divider */}
              <Divider
                sx={{ my: 3, color: "text.secondary", fontFamily: "roboto" }}
              >
                Or Login Using
              </Divider>

              {/* Google Login */}
              <Button
                fullWidth
                variant="outlined"
                sx={{
                  textTransform: "none",
                  borderRadius: 2,
                  fontWeight: 700,
                  py: 1.5,
                  borderColor: "#ddd",
                  color: "text.primary",
                  "&:hover": {
                    borderColor: "#ccc",
                    backgroundColor: "rgba(0,0,0,0.04)",
                  },
                }}
                onClick={handleGoogleLogin}
                disabled={isLoading}
              >
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Google_%22G%22_logo.svg/2048px-Google_%22G%22_logo.svg.png"
                  alt="Google logo"
                  style={{ width: 20, height: 20, marginRight: 8 }}
                />
                Continue with Google
              </Button>

              {/* Skip */}
              <Typography
                variant="body2"
                align="center"
                sx={{
                  mt: 3,
                  cursor: "pointer",
                  color: "text.secondary",
                  "&:hover": {
                    color: "primary.main",
                  },
                  ...(isLoading && { opacity: 0.5, cursor: "not-allowed" }),
                }}
                onClick={isLoading ? undefined : handleSkip}
              >
                Skip for now
              </Typography>
            </CardContent>
          </Card>
        </Box>
      </Dialog>

      {/* 🔔 Snackbar Toaster */}
      <Snackbar
        open={toast.open}
        autoHideDuration={3000}
        onClose={() => setToast({ ...toast, open: false })}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert
          onClose={() => setToast({ ...toast, open: false })}
          severity={toast.severity}
          variant="filled"
          sx={{ width: "100%" }}
        >
          {toast.message}
        </Alert>
      </Snackbar>
    </>
  );
};

export default App;