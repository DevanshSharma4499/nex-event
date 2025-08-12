import Navbar from "./Navbar";
import Footer from "./Footer";

const Layout = ({ children }) => {
  return (
    // This flexbox layout is crucial.
    // It makes the div a full-height column.
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-200 flex flex-col">
      <Navbar />
      <main className="flex-grow">{children}</main>
      <Footer />
      {/* <Navbar />
      <main className="flex-grow bg-red-500">{children}</main>
      <Footer /> */}
    </div>
  );
};

export default Layout;
