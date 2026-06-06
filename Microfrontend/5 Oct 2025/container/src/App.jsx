// container/src/App.jsx
import React, { Suspense } from "react";

const Header = React.lazy(() => import("header/Header"));
const Content = React.lazy(() => import("content/Content"));

export default function App() {
  return (
    <div>
      <Suspense fallback={<p>Loading Header...</p>}>
        <Header />
      </Suspense>

      <Suspense fallback={<p>Loading Content...</p>}>
        <Content />
      </Suspense>
    </div>
  );
}
