import { Outlet } from "react-router";
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";
import { Suspense } from "react";
import { Loading } from "./Status.jsx";
import OfflineBanner from "./OfflineBanner.jsx";

// Layout wraps every page. <Outlet /> is where the matched child route renders.
function Layout() {
  return (
    <>
      <Header />
      <OfflineBanner />
      <main className="container">
        <Suspense fallback={<Loading />}>
          {" "}
          {/* shown while a lazy page downloads */}
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}

export default Layout;
