import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { 
  Heart, Home, Church, Calendar, BookOpen, FileText,
  Plus, DollarSign, Menu, X, Search, Mail, GraduationCap, Info, MessageSquare, School, CalendarPlus, Baby
} from "lucide-react";
import { Button } from "@/components/ui/button";
import NewsletterSignup from "@/components/NewsletterSignup";

// All nav items in flat list (used by mobile menu)
const navigationItems = [
  { title: "Home", url: createPageUrl("Home"), icon: Home },
  { title: "Find Providers", url: "/providers", icon: Search },
  { title: "Find Schools", url: "/schools", icon: School },
  { title: "Find Daycares", url: "/find-daycares", icon: Baby },
  { title: "Faith Communities", url: createPageUrl("FaithResources"), icon: Church },
  { title: "Educational Resources", url: "/resources", icon: GraduationCap },
  { title: "Guides", url: "/guides", icon: FileText },
  { title: "Stories & News", url: createPageUrl("Blog"), icon: BookOpen },
  { title: "Events Calendar", url: createPageUrl("Events"), icon: Calendar },
  { title: "About", url: "/about", icon: Info },
  { title: "Submit Provider", url: "/submit-provider", icon: Plus },
  { title: "Submit Event", url: "/submit-event", icon: CalendarPlus },
  { title: "Submit Daycare", url: "/submit-daycare", icon: Baby },
  { title: "Donate", url: createPageUrl("Donate"), icon: DollarSign },
];

// Desktop nav grouped into 2 rows
const navGroups = [
  {
    items: [
      { title: "Home", url: createPageUrl("Home"), icon: Home },
      { title: "Find Providers", url: "/providers", icon: Search },
      { title: "Find Schools", url: "/schools", icon: School },
      { title: "Find Daycares", url: "/find-daycares", icon: Baby },
      { title: "Faith Communities", url: createPageUrl("FaithResources"), icon: Church },
      { title: "Resources", url: "/resources", icon: GraduationCap },
      { title: "Guides", url: "/guides", icon: FileText },
    ],
  },
  {
    items: [
      { title: "Stories & News", url: createPageUrl("Blog"), icon: BookOpen },
      { title: "Events", url: createPageUrl("Events"), icon: Calendar },
      { title: "About", url: "/about", icon: Info },
      { title: "Submit Provider", url: "/submit-provider", icon: Plus },
      { title: "Submit Event", url: "/submit-event", icon: CalendarPlus },
      { title: "Submit Daycare", url: "/submit-daycare", icon: Baby },
      { title: "Donate", url: createPageUrl("Donate"), icon: DollarSign },
    ],
  },
];

export default function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // /featured is a sales funnel: logo + one way back, no site nav or footer links.
  if (location.pathname === "/featured" || location.pathname === "/featured/") {
    return (
      <div className="min-h-screen bg-white">
        <header className="bg-white border-b border-blue-100 sticky top-0 z-[1100] shadow-sm">
          <div className="px-4 sm:px-6 py-2 flex items-center justify-between">
            <Link to={createPageUrl("Home")} className="flex items-center gap-3">
              <img src="/logo.png" alt="Florida Autism Services" className="h-10 sm:h-12 w-auto" />
            </Link>
            <Link to="/providers" className="text-sm text-gray-500 hover:text-teal-700 transition-colors">
              &larr; Back to directory
            </Link>
          </div>
        </header>
        <main className="min-h-screen">{children}</main>
        <footer className="bg-gradient-to-r from-blue-900 to-green-900 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 text-center text-blue-100 text-sm">
            <p>&copy; 2026 Florida Autism Services. Built with love for the neurodivergent community.</p>
          </div>
        </footer>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-green-50">
      {/* Desktop Header */}
      <header className="hidden lg:block bg-white/95 backdrop-blur-sm border-b border-blue-100 sticky top-0 z-[1100] shadow-sm">
        <div className="px-6 py-2">
          <div className="flex items-start gap-4">
            {/* Logo */}
            <Link to={createPageUrl("Home")} className="flex items-center gap-3 group flex-shrink-0">
              <img
                src="/logo.png"
                alt="Florida Autism Services"
                className="h-12 w-auto"
              />
              <div className="hidden xl:block">
                <h1 className="text-lg font-bold text-gray-900 leading-tight">Florida Autism Services</h1>
                <p className="text-xs text-gray-600">Your guide to neurodivergent-friendly resources</p>
              </div>
            </Link>

            {/* Navigation */}
            <nav className="flex-1 flex flex-col gap-1.5">
              {navGroups.map((group, gi) => (
                <div key={gi} className="flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <Link
                      key={item.title}
                      to={item.url}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
                        location.pathname === item.url
                          ? "bg-blue-700 text-white shadow-md"
                          : "bg-blue-600 text-white hover:bg-blue-700"
                      }`}
                    >
                      <item.icon className="w-3.5 h-3.5" />
                      <span>{item.title}</span>
                    </Link>
                  ))}
                </div>
              ))}
            </nav>
          </div>
        </div>
      </header>

      {/* Mobile Header */}
      <header className="lg:hidden bg-white border-b border-blue-100 sticky top-0 z-[1100] shadow-sm">
        <div className="px-3 sm:px-4 py-2">
          <div className="flex items-center justify-between">
            <Link to={createPageUrl("Home")} className="flex items-center gap-2">
              <img 
                src="/logo.png" 
                alt="Florida Autism Services" 
                className="h-9 sm:h-10 w-auto"
              />
              <div className="hidden xs:block">
                <h1 className="text-sm sm:text-base font-bold text-gray-900 leading-tight">FL Autism Services</h1>
              </div>
            </Link>
            
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden h-10 w-10"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <nav className="border-t border-blue-100 bg-white max-h-[calc(100vh-60px)] overflow-y-auto">
            {navigationItems.map((item) => (
              <Link
                key={item.title}
                to={item.url}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center gap-3 px-4 py-3.5 border-b border-blue-50 active:bg-blue-50 ${
                  location.pathname === item.url
                    ? "bg-blue-50 text-blue-700"
                    : "text-gray-700"
                }`}
              >
                <item.icon className="w-5 h-5 flex-shrink-0" />
                <span className="font-medium">{item.title}</span>
              </Link>
            ))}
          </nav>
        )}
      </header>

      {/* Main Content */}
      <main className="min-h-screen">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-blue-900 to-green-900 text-white mt-12 sm:mt-16 lg:mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10 lg:py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
            <div className="sm:col-span-2 lg:col-span-1">
              <div className="flex items-center gap-3 mb-4">
                <img 
                  src="/logo.png" 
                  alt="Florida Autism Services" 
                  className="h-8 sm:h-10 w-auto"
                />
                <h3 className="text-lg sm:text-xl font-bold text-white">Florida Autism Services</h3>
              </div>
              <p className="text-blue-100 leading-relaxed text-sm sm:text-base">
                Connecting Florida's neurodivergent community with resources, support, and understanding.
              </p>
              <NewsletterSignup variant="footer" />
            </div>
            
            <div>
              <h4 className="font-semibold mb-3 sm:mb-4 text-base sm:text-lg text-white">Quick Links</h4>
              <ul className="space-y-1.5 sm:space-y-2 text-sm sm:text-base">
                <li><Link to="/providers" className="text-blue-100 hover:text-white transition-colors">Find Providers</Link></li>
                <li><Link to="/schools" className="text-blue-100 hover:text-white transition-colors">Find Schools</Link></li>
                <li><Link to="/find-daycares" className="text-blue-100 hover:text-white transition-colors">Find Daycares</Link></li>
                <li><Link to={createPageUrl("FaithResources")} className="text-blue-100 hover:text-white transition-colors">Faith Communities</Link></li>
                <li><Link to="/resources" className="text-blue-100 hover:text-white transition-colors">Educational Resources</Link></li>
                <li><Link to="/guides" className="text-blue-100 hover:text-white transition-colors">Guides</Link></li>
                <li><Link to={createPageUrl("Events")} className="text-blue-100 hover:text-white transition-colors">Events</Link></li>
                <li><Link to={createPageUrl("Blog")} className="text-blue-100 hover:text-white transition-colors">Stories & News</Link></li>
                <li><Link to="/newsletter" className="text-blue-100 hover:text-white transition-colors">Newsletter</Link></li>
                <li><Link to="/about" className="text-blue-100 hover:text-white transition-colors">About</Link></li>
                <li><Link to="/privacy-policy" className="text-blue-100 hover:text-white transition-colors">Privacy Policy</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-3 sm:mb-4 text-base sm:text-lg text-white">Get Involved</h4>
              <ul className="space-y-1.5 sm:space-y-2 text-sm sm:text-base">
                <li><Link to={createPageUrl("Donate")} className="text-blue-100 hover:text-white transition-colors">Support Our Mission</Link></li>
                <li><Link to="/submit-provider" className="text-blue-100 hover:text-white transition-colors">Submit Provider</Link></li>
                <li><Link to="/submit-event" className="text-blue-100 hover:text-white transition-colors">Submit Event</Link></li>
                <li><Link to="/submit-daycare" className="text-blue-100 hover:text-white transition-colors">Submit Daycare</Link></li>
                <li><Link to="/contact" className="text-blue-100 hover:text-white transition-colors">Contact</Link></li>
                <li><Link to="/featured" className="text-blue-100 hover:text-white transition-colors">For Providers</Link></li>
              </ul>
              <div className="mt-4 sm:mt-6 space-y-2">
                <a href="mailto:info@floridaautismservices.com" className="flex items-center gap-2 text-blue-100 hover:text-white transition-colors text-sm sm:text-base">
                  <Mail className="w-4 h-4 flex-shrink-0" />
                  <span className="break-all">info@floridaautismservices.com</span>
                </a>
              </div>
            </div>
          </div>
          
          <div className="border-t border-white/20 pt-6 sm:pt-8 text-center text-blue-100 text-sm sm:text-base">
            <p>&copy; 2026 Florida Autism Services. Built with love for the neurodivergent community.</p>
            <p className="mt-2 text-xs sm:text-sm">Celebrating neurodiversity across the Sunshine State</p>
          </div>
        </div>
      </footer>
    </div>
  );
}