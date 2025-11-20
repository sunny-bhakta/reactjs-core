// 04. Code Splitting
// React.lazy()
// Suspense
// Dynamic imports
// Route-based code splitting

import React, { lazy, Suspense } from 'react';

// Lazy load a component
const LazyComponent = React.lazy(() => import('./LazyComponent'));

function App() {
  return (
    <div>
      <Suspense fallback={<div>Loading...</div>}>
        <LazyComponent />
      </Suspense>
    </div>
  );
}

// Route-based code splitting
const Home = React.lazy(() => import('./pages/Home'));
const About = React.lazy(() => import('./pages/About'));
const Contact = React.lazy(() => import('./pages/Contact'));

function AppWithRoutes() {
  return (
    <Suspense fallback={<div>Loading page...</div>}>
      {/* Routes would go here */}
      <Home />
    </Suspense>
  );
}

export { App, AppWithRoutes };

