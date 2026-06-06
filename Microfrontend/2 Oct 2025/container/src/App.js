import React, { Suspense } from "react";

// Lazy load microfrontend components
const Header = React.lazy(() => import("header/Header"));
const Sidebar = React.lazy(() => import("sidebar/Sidebar"));
const Content = React.lazy(() => import("content/Content"));
const Footer = React.lazy(() => import("footer/Footer"));

function App() {
  return (
    <div
      style={{
        width: "980px",
        margin: "20px auto",
        border: "2px solid red",
        padding: "15px",
        boxSizing: "border-box",
      }}
    >
      <Suspense fallback={<div>Loading...</div>}>
        {/* Header */}
        <Header />

        {/* Main section with Sidebar and Content */}
        <div
          style={{
            display: "flex",
            gap: "15px",
            marginTop: "15px",
            alignItems: "flex-start",
          }}
        >
          <Sidebar />
          <Content />
        </div>

        {/* Footer */}
        <Footer />
      </Suspense>
    </div>
  );
}

export default App;
