import React, { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { getRoleDisplayName, getRoleColor } from "../utils/roleUtils";
import { Link, useLocation } from "react-router-dom";
import { MenuIcon, XIcon } from "./ui/Icons";

const Header = ({ onLogout }) => {
  const { user, userRole, logout, USER_ROLES } = useAuth();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleLogout = async () => {
    try {
      if (onLogout) {
        await onLogout();
      } else {
        const result = await logout();
        if (!result.success) {
          console.error("Logout failed:", result.error);
        }
      }
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <h1 className="text-xl font-semibold text-gray-900">Earthquake App</h1>
            
            {userRole === USER_ROLES.ADMIN && (
              <nav className="hidden md:flex ml-8 gap-4">
                <Link to="/">
                  <span className={`px-3 py-2 rounded-md transition-colors ${
                    location.pathname === "/" 
                      ? "bg-gray-900 text-white" 
                      : "text-gray-600 bg-gray-200 hover:bg-gray-300"
                  }`}>
                    Home
                  </span>
                </Link>
                <Link to="/admin">
                  <span className={`px-3 py-2 rounded-md transition-colors ${
                    location.pathname === "/admin" 
                      ? "bg-gray-900 text-white" 
                      : "text-gray-600 bg-gray-200 hover:bg-gray-300"
                  }`}>
                    Admin Panel
                  </span>
                </Link>
              </nav>
            )}
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-700 truncate max-w-48">
                Welcome, {user?.displayName || user?.email}
              </span>
              <span
                className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                  userRole && getRoleColor(userRole, USER_ROLES)
                }`}
              >
                {userRole && getRoleDisplayName(userRole, USER_ROLES)}
              </span>
            </div>
            <button
              onClick={handleLogout}
              className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
            >
              Sign out
            </button>
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={toggleMobileMenu}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              {isMobileMenuOpen ? (
                <XIcon size="md" className="text-gray-600" />
              ) : (
                <MenuIcon size="md" className="text-gray-600" />
              )}
            </button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 border-t border-gray-200">
              {userRole === USER_ROLES.ADMIN && (
                <>
                  <Link 
                    to="/" 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${
                      location.pathname === "/" 
                        ? "bg-gray-900 text-white" 
                        : "text-gray-700 hover:text-gray-900 hover:bg-gray-100"
                    }`}
                  >
                    Home
                  </Link>
                  <Link 
                    to="/admin" 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${
                      location.pathname === "/admin" 
                        ? "bg-gray-900 text-white" 
                        : "text-gray-700 hover:text-gray-900 hover:bg-gray-100"
                    }`}
                  >
                    Admin Panel
                  </Link>
                </>
              )}
              
              <div className="px-3 py-2 border-t border-gray-200 mt-3 pt-3">
                <div className="flex items-center justify-between">
                  <div className="flex flex-col space-y-1">
                    <span className="text-sm font-medium text-gray-900 truncate">
                      {user?.displayName || user?.email}
                    </span>
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium w-fit ${
                        userRole && getRoleColor(userRole, USER_ROLES)
                      }`}
                    >
                      {userRole && getRoleDisplayName(userRole, USER_ROLES)}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => {
                    handleLogout();
                    setIsMobileMenuOpen(false);
                  }}
                  className="mt-3 w-full inline-flex items-center justify-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
                >
                  Sign out
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Header;
