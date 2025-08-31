import { Link, useLocation } from "react-router-dom";
import { navLinks } from "../../../Data/Data";
import { useState, useEffect, useContext } from "react";
import { SignInButton, UserButton } from "@clerk/clerk-react";
import { userContext } from "../../Context/UserContext";

export default function Navbar() {
  const location = useLocation();
  const isHomePage = location.pathname === "/";

  // ✅ قلل re-renders باستخدام useCallback
  const [isScrolled, setIsScrolled] = useState(() => !isHomePage);
  const [menuOpen, setMenuOpen] = useState(false);

  // ✅ خلى الـUI يتغير مع الاسكرول
  const scrolledUI = !isHomePage || isScrolled;

  useEffect(() => {
    if (isHomePage) {
      const handleScroll = () => setIsScrolled(window.scrollY > 50);

      // ✅ استخدم passive عشان تقلل الـperformance cost بتاع الـscroll event
      window.addEventListener("scroll", handleScroll, { passive: true });
      handleScroll();

      return () => window.removeEventListener("scroll", handleScroll);
    } else {
      setIsScrolled(true);
    }
  }, [isHomePage]);

  // ✅ اقفل المنيو لما يتغير الرابط
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  // ✅ Clerk user context
  const { isSignedIn } = useContext(userContext);

  return (
    <header
      className={`flex fixed top-0 left-0 right-0 flex-wrap lg:justify-start lg:flex-nowrap z-50 w-full py-5 transition-all duration-300 ${
        scrolledUI ? "bg-white/80 backdrop-blur-sm shadow-lg" : "bg-white"
      }`}
    >
      <nav
        className="relative max-w-[85rem] w-full flex flex-wrap lg:grid lg:grid-cols-12 basis-full items-center px-4 md:px-6 lg:px-8 mx-auto"
        role="navigation"
        aria-label="Main Navigation"
      >
        {/* ========== LOGO ========== */}
        <div className="lg:col-span-3 flex items-center">
          <Link
            className="flex-none rounded-xl text-xl inline-block font-semibold focus:outline-hidden"
            to="/"
            aria-label="Home"
          >
            {/* ✅ SEO: Use descriptive alt */}
            <img
              src="/imgs/logo-green.png"
              alt="Dream Stay Logo"
              width={120}
              height={40}
              loading="lazy"
              className="transition-all duration-300"
            />
          </Link>
        </div>

        {/* ========== ACTION BUTTONS (Search - User - Login) ========== */}
        <div className="flex items-center gap-x-1 lg:gap-x-2 ms-auto py-1 lg:ps-6 lg:order-3 lg:col-span-3">
          {/* 🔎 Search button */}
          <button
            type="button"
            aria-label="Search"
            className={`size-9.5 relative flex justify-center items-center rounded-xl border transition-all duration-300 ${
              scrolledUI
                ? "bg-black border-gray-200 text-black"
                : "bg-black border-white/30 text-white "
            }`}
          >
            <svg
              className="shrink-0 size-4"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="#fff"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="M21 21l-4.34-4.34" />
            </svg>
          </button>

          {/* 👤 User Dashboard */}
          {isSignedIn && (
            <Link
              to="/admin"
              aria-label="Admin Dashboard"
              className={`size-9.5 flex justify-center items-center rounded-xl border transition-all duration-300 ${
                scrolledUI
                  ? "bg-black  border-gray-200  "
                  : "bg-black border-white/30 text-black "
              }`}
            >
              <svg
                className="shrink-0 size-4 text-black"
                fill="none"
                stroke="#fff"
                strokeWidth="2"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
              >
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </Link>
          )}

          {/* 🔑 Login / User button */}
          {!isSignedIn ? (
            <SignInButton mode="modal">
              <button
                type="button"
                aria-label="Login"
                className={`py-2 px-3 inline-flex items-center gap-x-2 text-sm font-medium rounded-xl border transition-all duration-300 ${
                  scrolledUI
                    ? "bg-black text-white border-black hover:bg-gray-800"
                    : "bg-black text-white border-white hover:bg-gray-100"
                }`}
              >
                Login
              </button>
            </SignInButton>
          ) : (
            <div className="ms-2 mt-2 scale-120">
              <UserButton afterSignOutUrl="/" />
            </div>
          )}

          {/* 📱 Mobile Menu Toggle */}
          <div className="lg:hidden">
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label="Toggle navigation"
              className={`size-9.5 flex justify-center items-center rounded-xl border transition-all duration-300 ${
                scrolledUI
                  ? "bg-gray-100 border-gray-200 text-black hover:bg-gray-200"
                  : "bg-white/20 border-white/30 text-white hover:bg-white/30"
              }`}
            >
              {/* burger icon */}
              {!menuOpen ? (
                <svg
                  className="shrink-0 size-6"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <line x1="4" y1="6" x2="20" y2="6" />
                  <line x1="4" y1="12" x2="20" y2="12" />
                  <line x1="4" y1="18" x2="20" y2="18" />
                </svg>
              ) : (
                <svg
                  className="shrink-0 size-6"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M18 6 6 18" />
                  <path d="M6 6 18 18" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* ========== NAV LINKS ========== */}
        <div
          id="mobile-menu"
          className={`${
            menuOpen ? "block" : "hidden"
          } transition-all duration-300 basis-full grow lg:block lg:w-auto lg:basis-auto lg:order-2 lg:col-span-6`}
        >
          <ul className="flex flex-col gap-y-4 lg:flex-row lg:justify-center lg:items-center lg:gap-x-7 mt-5 lg:mt-0">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link
                  to={link.path}
                  onClick={() => setMenuOpen(false)}
                  className={`relative inline-block transition-all duration-300 before:absolute before:-bottom-2 before:start-0 before:w-0 hover:before:w-full before:h-[3px] before:bg-green-600 before:duration-300 ${
                    scrolledUI
                      ? "text-black hover:text-green-700"
                      : "text-black hover:text-green-700"
                  }`}
                >
                  {link.name}
                </Link>
              </li>
            ))}
  
          </ul>
        </div>
      </nav>
    </header>
  );
}
