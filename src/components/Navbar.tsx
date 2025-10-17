import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

// Define proper TypeScript interfaces
interface NavItemWithDropdown {
  label: string;
  dropdown: Array<{ path: string; label: string }>;
}

interface NavItemWithPath {
  label: string;
  path: string;
}

type NavItem = NavItemWithDropdown | NavItemWithPath;

// Helper function to check if item has dropdown
const hasDropdown = (item: NavItem): item is NavItemWithDropdown => {
  return 'dropdown' in item && Array.isArray((item as NavItemWithDropdown).dropdown);
};

// Helper function to check if item has path
const hasPath = (item: NavItem): item is NavItemWithPath => {
  return 'path' in item && typeof (item as NavItemWithPath).path === 'string';
};

export function Navbar() {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const isActive = (path: string) => location === path;

  // Dropdown menu data with proper typing
  const navItems: NavItem[] = [
    {
      label: "About Us",
      dropdown: [
        { path: "/mission-vision", label: "Our Mission & Vision" },
        { path: "/objectives", label: "Our Objectives" },
        { path: "/team", label: "Our Team" },
        { path: "/gallery", label: "Gallery" },
      ],
    },
    {
      label: "Research Areas",
      dropdown: [
        { path: "/coastal-community", label: "Coastal Community" },
        { path: "/maritime-law", label: "Maritime Law" },
        { path: "/non-traditional-security", label: "Non-traditional Security Threat" },
        { path: "/coastal-ecosystem", label: "Coastal & Maritime Eco-system" },
        { path: "/sdg", label: "Sustainable Development Goals (SDG's)" },
      ],
    },
    {
      label: "Events",
      dropdown: [
        { path: "/calendar", label: "Calendar" },
        { path: "/conference", label: "Conference" },
        { path: "/seminars", label: "Seminars" },
        { path: "/webinars", label: "Webinars" },
        { path: "/other-events", label: "Other Events" },
      ],
    },
    {
      label: "Library",
      dropdown: [
        { path: "/publication", label: "Publication" },
        { path: "/articles", label: "Articles" },
        { path: "/magazines", label: "Magazines" },
        { path: "/research-report", label: "Research Report" },
      ],
    },
    {
      label: "Blogs",
      dropdown: [
        { path: "/documentary", label: "Documentary" },
        { path: "/podcast", label: "Podcast" },
        { path: "/data-collection", label: "Data Collection" },
      ],
    },
    {
      label: "Career",
      dropdown: [
        { path: "/internship", label: "Internship" },
      ],
    },
    {
      label: "Join Us",
      path: "/join-us",
    },
  ];

  const handleDropdownToggle = (label: string) => {
    setActiveDropdown(activeDropdown === label ? null : label);
  };

  const closeAllMenus = () => {
    setMobileMenuOpen(false);
    setActiveDropdown(null);
  };

  // Helper function to check if any dropdown item is active
  const isDropdownActive = (item: NavItemWithDropdown) => {
    return item.dropdown.some(subItem => isActive(subItem.path));
  };

  return (
    <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur-md border-b shadow-sm">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link 
            href="/" 
            className="flex items-center relative px-5 py-5 -ml-3" 
            data-testid="link-home"
            onClick={closeAllMenus}
          >
            <img src="/logo.jpeg" alt="logo" className="absolute left-0 h-10 w-auto"/>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <div key={item.label} className="relative group">
                {hasDropdown(item) ? (
                  // Dropdown item
                  <button
                    className={`flex items-center px-4 py-2 rounded-md text-sm font-medium transition-colors hover-elevate ${
                      isDropdownActive(item) 
                        ? "text-primary border-b-2 border-primary" 
                        : "text-foreground"
                    }`}
                    onClick={() => handleDropdownToggle(item.label)}
                  >
                    {item.label}
                    <ChevronDown className={`ml-1 h-4 w-4 transition-transform ${
                      activeDropdown === item.label ? 'rotate-180' : ''
                    }`} />
                  </button>
                ) : hasPath(item) ? (
                  // Regular link item
                  <Link 
                    href={item.path}
                    className={`px-4 py-2 rounded-md text-sm font-medium transition-colors hover-elevate ${
                      isActive(item.path)
                        ? "text-primary border-b-2 border-primary"
                        : "text-foreground"
                    }`}
                    onClick={closeAllMenus}
                  >
                    {item.label}
                  </Link>
                ) : null}

                {/* Desktop Dropdown Menu */}
                {hasDropdown(item) && (
                  <div className={`absolute top-full left-0 mt-1 w-64 bg-background border rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 ${
                    activeDropdown === item.label ? 'opacity-100 visible' : ''
                  }`}>
                    <div className="py-2">
                      {item.dropdown.map((subItem) => (
                        <Link
                          key={subItem.path}
                          href={subItem.path}
                          className={`block px-4 py-2 text-sm transition-colors ${
                            isActive(subItem.path)
                              ? "bg-primary/10 text-primary"
                              : "text-foreground hover:bg-accent"
                          }`}
                          onClick={closeAllMenus}
                        >
                          {subItem.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-2 border-t" data-testid="mobile-menu">
            {navItems.map((item) => (
              <div key={item.label}>
                {hasDropdown(item) ? (
                  // Mobile dropdown item
                  <div>
                    <button
                      className={`flex items-center justify-between w-full px-4 py-3 rounded-md text-sm font-medium transition-colors hover-elevate ${
                        isDropdownActive(item)
                          ? "bg-primary/10 text-primary"
                          : "text-foreground"
                      }`}
                      onClick={() => handleDropdownToggle(item.label)}
                    >
                      {item.label}
                      <ChevronDown className={`h-4 w-4 transition-transform ${
                        activeDropdown === item.label ? 'rotate-180' : ''
                      }`} />
                    </button>
                    
                    {/* Mobile dropdown content */}
                    {activeDropdown === item.label && (
                      <div className="ml-4 mt-2 space-y-2 border-l-2 border-border pl-4">
                        {item.dropdown.map((subItem) => (
                          <Link
                            key={subItem.path}
                            href={subItem.path}
                            className={`block px-4 py-2 rounded-md text-sm transition-colors ${
                              isActive(subItem.path)
                                ? "bg-primary/10 text-primary"
                                : "text-foreground hover:bg-accent"
                            }`}
                            onClick={closeAllMenus}
                          >
                            {subItem.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : hasPath(item) ? (
                  // Mobile regular link
                  <Link 
                    href={item.path}
                    className={`block px-4 py-3 rounded-md text-sm font-medium transition-colors hover-elevate ${
                      isActive(item.path)
                        ? "bg-primary/10 text-primary"
                        : "text-foreground"
                    }`}
                    onClick={closeAllMenus}
                  >
                    {item.label}
                  </Link>
                ) : null}
              </div>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}