import React from "react";
import { Link } from "@reach/router";

export default function Nav() {
  return (
    <nav style={{ background: "#333", color: "white", padding: "10px" }}>
      <Link to="/home" style={{ color: "white", margin: "0 10px" }}>Home</Link>
      <Link to="/about" style={{ color: "white", margin: "0 10px" }}>About</Link>
    </nav>
  );
}
