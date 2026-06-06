import React, { Suspense } from "react";

const Header = React.lazy(() => import("header/Header"));
const Sidebar = React.lazy(() => import("sidebar/Sidebar"));
const Content = React.lazy(() => import("content/Content"));
const Footer = React.lazy(() => import("footer/Footer"));

export default function App() {
  return (
    <div style={{ width: "980px", margin: "auto", border: "2px dashed red" }}>
      <Suspense fallback={<div>Loading...</div>}>
        <Header />
        <div style={{ display: "flex", gap: "15px", marginTop: "15px" }}>
          <Sidebar />
          <Content />
        </div>
        <Footer />
      </Suspense>
    </div>
  );
}
