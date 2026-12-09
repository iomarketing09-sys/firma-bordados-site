/** Design: Color que Trabaja — keep the staging experience focused as a single accessible corporate landing page. */
import { Suspense, lazy } from "react";
import ErrorBoundary from "./components/ErrorBoundary";
import Home from "./pages/Home";
import PrivacyNotice from "./pages/PrivacyNotice";

// Lazy: the article embeds its images as data URIs, so its chunk loads only on the article route.
const BlogBordadoVsSerigrafia = lazy(() => import("./pages/BlogBordadoVsSerigrafia"));
const BlogCuantoCuestaBordarUnLogo = lazy(() => import("./pages/BlogCuantoCuestaBordarUnLogo"));

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";

  return (
    <ErrorBoundary>
      {path === "/blog/bordado-vs-serigrafia" ? (
        <Suspense fallback={<div className="min-h-screen bg-white" />}>
          <BlogBordadoVsSerigrafia />
        </Suspense>
      ) : path === "/blog/cuanto-cuesta-bordar-un-logo" ? (
        <Suspense fallback={<div className="min-h-screen bg-white" />}>
          <BlogCuantoCuestaBordarUnLogo />
        </Suspense>
      ) : path === "/privacidad" ? (
        <PrivacyNotice />
      ) : (
        <Home />
      )}
    </ErrorBoundary>
  );
}
