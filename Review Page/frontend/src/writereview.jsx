import React, { useState } from "react";
import {
  Box,
  Typography,
  Button,
  Rating,
  TextField,
  Avatar,
  Grid,
  Paper,
} from "@mui/material";
import { PhotoCamera } from "@mui/icons-material";
import axios from "axios";
import Swal from "sweetalert2";

// Define your backend URL
const BACKEND_URL = "http://localhost:1337"; 

export default function WriteReview() {
  const [rating, setRating] = useState(0);
  const [review, setReview] = useState("");
  const [file, setFile] = useState(null);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
    }
  };

  const handleSubmit = async () => {
    try {
      const userId = 1;
      const businessId = 2;
      const photoId = 3; // placeholder until upload logic

      const response = await axios.post(
        `${BACKEND_URL}/api/reviews`,
        {
          data: {
            rating: rating.toString(),
            comment: review,
            user: [userId],
            bussinessdetails: [businessId],
            reviewphotos: [photoId],
          },
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      console.log("✅ Review submitted:", response.data);

      Swal.fire({
        icon: "success",
        title: "Review Submitted!",
        text: "Thank you for sharing your experience 🎉",
        confirmButtonColor: "#007bff",
      });

      // Reset form
      setRating(0);
      setReview("");
      setFile(null);

    } catch (error) {
      console.error("❌ Error submitting review:", error.response?.data || error.message);

      Swal.fire({
        icon: "error",
        title: "Submission Failed",
        text: "Failed to submit review. Please try again.",
        confirmButtonColor: "#d33",
      });
    }
  };

  return (
    <Box sx={{ maxWidth: 600, mx: "auto", mt: 4, p: 3 , bgcolor: "#f5f5f5", borderRadius: 2 }}>
      <Paper elevation={3} sx={{ p: 4, borderRadius: 3 }}>
        <Grid container spacing={4}>
          {/* Left Section */}
          <Grid item xs={12} md={4}>
            <Box display="flex" flexDirection="column" alignItems="center">
              <Avatar
                variant="rounded"
                sx={{ width: 100, height: 100, mb: 2 }}
              />
              <Typography variant="h6" gutterBottom>
                Nethaji Nagar Park
              </Typography>
              <Typography variant="body1" gutterBottom>
                How would you rate your experience?
              </Typography>

              <Rating
                name="rating"
                value={rating}
                onChange={(event, newValue) => setRating(newValue)}
                size="large"
              />

              {rating > 0 && (
                <Typography
                  variant="body2"
                  sx={{
                    mt: 1,
                    px: 2,
                    py: 1,
                    borderRadius: "20px",
                    backgroundColor: "#95b0f9ff",
                  }}
                >
                  {rating === 1 && "Poor 😞"}
                  {rating === 2 && "Fair 😐"}
                  {rating === 3 && "Good 🙂"}
                  {rating === 4 && "Very Good 😃"}
                  {rating === 5 && "Excellent 🤩"}
                </Typography>
              )}
            </Box>
          </Grid>

          {/* Right Section */}
          <Grid item xs={12} md={8}>
            <Typography variant="subtitle1" gutterBottom>
              Tell us about your experience
            </Typography>
            <TextField
              fullWidth
              multiline
              rows={5}
              placeholder="Please share your experience with the business. Things you can talk about: service, product and price"
              value={review}
              onChange={(e) => setReview(e.target.value)}
            />

            <Box sx={{ mt: 3 }}>
              <Typography variant="subtitle1" gutterBottom>
                Upload Photos
              </Typography>
              <Button
                variant="outlined"
                component="label"
                startIcon={<PhotoCamera />}
                sx={{ borderStyle: "dashed" }}
              >
                Upload
                <input hidden type="file" accept="image/*" onChange={handleFileChange} />
              </Button>
              {file && (
                <Typography variant="body2" sx={{ mt: 1 }}>
                  {file.name}
                </Typography>
              )}
            </Box>

            <Button
              fullWidth
              variant="contained"
              sx={{ mt: 4, bgcolor: "#007bff", py: 1.5 }}
              onClick={handleSubmit}
            >
              Submit Review
            </Button>
          </Grid>
        </Grid>
      </Paper>
    </Box>
  );
}
