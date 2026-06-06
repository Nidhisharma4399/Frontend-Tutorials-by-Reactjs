import React, { useEffect, useState } from "react";
import {
  Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Paper, Typography
} from "@mui/material";
import axios from "axios";
import { BaseUrl } from "../Library/Helper";

export default function TablePage() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios
      .get(`${BaseUrl}/api/userdetails`)
      .then((res) => {
        const rawData = res.data.data || [];

        // Normalize data to always have id, username, password
        const normalized = rawData.map((item) => ({
          id: item.id,
          username: item.attributes?.username || item.username || "N/A",
          password: item.attributes?.password || item.password || "N/A",
        }));

        setUsers(normalized);
      })
      .catch((err) => {
        console.error("Error fetching data:", err);
      });
  }, []);

  return (
    <TableContainer
  component={Paper}
  sx={{
    mt: 1,
    borderRadius: "12px",
    overflow: "hidden",
    boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
  }}
>
  <Typography
    variant="h5"
    sx={{
      m: 2,
      fontWeight: "bold",
      textAlign: "center",
      color: "#1976d2",
    }}
  >
    User Details
  </Typography>

  <Table sx={{ minWidth: 650 }} aria-label="user table">
    <TableHead>
      <TableRow sx={{ backgroundColor: "#1976d2" }}>
        <TableCell sx={{ fontWeight: "bold", color: "#fff" }}>ID</TableCell>
        <TableCell sx={{ fontWeight: "bold", color: "#fff" }}>Username</TableCell>
        <TableCell sx={{ fontWeight: "bold", color: "#fff" }}>Password</TableCell>
      </TableRow>
    </TableHead>
    <TableBody>
        {users.map((user, index) => (
            <TableRow
            key={user.id}
            sx={{
                backgroundColor: index % 2 === 0 ? "#f9f9f9" : "#fff",
                "&:hover": { backgroundColor: "#e3f2fd" },
                transition: "background-color 0.3s ease",
            }}
            >
            {/* Show index as row number */}
            <TableCell>{index + 1}</TableCell>
            <TableCell sx={{ fontWeight: 500 }}>{user.username}</TableCell>
            <TableCell>{user.password}</TableCell>
            </TableRow>
        ))}
    </TableBody>
  </Table>
</TableContainer>

  );
}
