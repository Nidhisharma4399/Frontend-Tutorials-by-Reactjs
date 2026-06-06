import React, { Suspense } from "react";

const Header = React.lazy(() => import("header/Header"));
const Sidebar = React.lazy(() => import("sidebar/Sidebar"));
const Content = React.lazy(() => import("content/Content"));
const Footer = React.lazy(() => import("footer/Footer"));

function App() {
  return (
    <div>
      <Suspense fallback={<div>Loading...</div>}>
        <Header />
        <div style={{ display: "flex" }}>
          <Sidebar />
          <Content />
        </div>
        <Footer />
      </Suspense>
    </div>
  );
}

export default App;
