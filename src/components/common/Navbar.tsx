import React, { useState, useEffect, useRef } from 'react';
import { 
  Briefcase, 
  Home, 
  FileText, 
  Award, 
  BookOpen, 
  Bell, 
  Menu, 
  X, 
  ChevronDown,
  CheckCircle,
  Globe
} from 'lucide-react';

interface NavbarProps {
  className?: string;
}

interface DropdownItem {
  label: string;
  href: string;
  description?: string;
}

interface NavItem {
  label: string;
  href: string;
  icon: React.ReactNode;
  dropdown?: DropdownItem[];
}

const Navbar: React.FC<NavbarProps> = ({ className = '' }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [notifications] = useState(3);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Navigation items configuration
  const navItems: NavItem[] = [
    {
      label: 'Home',
      href: '/',
      icon: <Home className="w-4 h-4" />
    },
    {
      label: 'Latest Jobs',
      href: '/jobs',
      icon: <Briefcase className="w-4 h-4" />,
      dropdown: [
        { label: 'Central Government', href: '/jobs/central', description: 'UPSC, SSC, and other central govt positions' },
        { label: 'State Government', href: '/jobs/state', description: 'State-wise government job openings' },
        { label: 'Banking & Finance', href: '/jobs/banking', description: 'SBI, IBPS, RBI and other banking jobs' },
        { label: 'Railway', href: '/jobs/railway', description: 'Indian Railways recruitment notifications' },
        { label: 'Defense', href: '/jobs/defense', description: 'Army, Navy, Air Force opportunities' },
        { label: 'Teaching', href: '/jobs/teaching', description: 'Education sector job openings' }
      ]
    },
    {
      label: 'Results',
      href: '/results',
      icon: <CheckCircle className="w-4 h-4" />,
      dropdown: [
        { label: 'UPSC Results', href: '/results/upsc', description: 'Civil services and other UPSC exam results' },
        { label: 'SSC Results', href: '/results/ssc', description: 'Staff Selection Commission results' },
        { label: 'Banking Results', href: '/results/banking', description: 'Bank exam results and merit lists' },
        { label: 'Railway Results', href: '/results/railway', description: 'Railway recruitment board results' },
        { label: 'State Results', href: '/results/state', description: 'State government exam results' }
      ]
    },
    {
      label: 'Admit Card',
      href: '/admit-card',
      icon: <FileText className="w-4 h-4" />
    },
    {
      label: 'Answer Key',
      href: '/answer-key',
      icon: <Award className="w-4 h-4" />
    },
    {
      label: 'Syllabus',
      href: '/syllabus',
      icon: <BookOpen className="w-4 h-4" />
    }
  ];

  const languages = [
    { code: 'hi', name: 'हिंदी', flag: '🇮🇳' },
    { code: 'en', name: 'English', flag: '🇬🇧' },
    { code: 'bn', name: 'বাংলা', flag: '🇮🇳' },
    { code: 'ta', name: 'தமிழ்', flag: '🇮🇳' }
  ];

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setActiveDropdown(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Handle mobile menu and body scroll
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }

    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isMobileMenuOpen]);



  // Handle dropdown toggle
  const toggleDropdown = (label: string) => {
    setActiveDropdown(activeDropdown === label ? null : label);
  };

  return (
    <>
      {/* Top Bar */}
      <div className="bg-slate-800 text-white py-2 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center space-x-6">
              <span className="flex items-center">
                <Bell className="w-4 h-4 mr-2 text-yellow-400" />
                Latest: UPSC CSE 2024 Results Declared
              </span>
            </div>
            <div className="flex items-center space-x-4">
              <span>📧 info@sarkariresult.com</span>
              <span>📞 +91-11-XXXX-XXXX</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className={`bg-white shadow-lg sticky top-0 z-40 border-b border-gray-200 ${className}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            
            {/* Logo Section */}
            <div className="flex items-center">
              <div className="flex-shrink-0 flex items-center">
                <div className="bg-blue-600 rounded-lg p-2 mr-3">
                  <Briefcase className="w-8 h-8 text-white" />
                </div>
                <div className="hidden sm:block">
                  <h1 className="text-2xl font-bold text-gray-900">SarkariResult</h1>
                  <p className="text-sm text-blue-600 font-medium">Government Job Portal</p>
                </div>
                <div className="sm:hidden">
                  <h1 className="text-xl font-bold text-gray-900">SarkariResult</h1>
                </div>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-8" ref={dropdownRef}>
              {navItems.map((item) => (
                <div key={item.label} className="relative">
                  {item.dropdown ? (
                    <div className="group">
                      <button
                        className={`flex items-center px-3 py-2 text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors duration-200 ${
                          activeDropdown === item.label ? 'text-blue-600' : ''
                        }`}
                        onClick={() => toggleDropdown(item.label)}
                        onMouseEnter={() => setActiveDropdown(item.label)}
                      >
                        <span className="mr-2">{item.label}</span>
                        <ChevronDown 
                          className={`w-4 h-4 transition-transform duration-200 ${
                            activeDropdown === item.label ? 'rotate-180' : ''
                          }`} 
                        />
                      </button>
                      
                      {/* Mega Dropdown */}
                      <div 
                        className={`absolute left-0 top-full mt-1 w-80 bg-white rounded-lg shadow-xl border border-gray-200 py-4 ${
                          activeDropdown === item.label ? 'block' : 'hidden'
                        }`}
                        onMouseLeave={() => setActiveDropdown(null)}
                      >
                        <div className="px-4 py-2 border-b border-gray-100 mb-2">
                          <h3 className="text-sm font-semibold text-gray-900 flex items-center">
                            {item.icon}
                            <span className="ml-2">{item.label}</span>
                          </h3>
                        </div>
                        {item.dropdown.map((dropdownItem) => (
                          <a 
                            key={dropdownItem.label} 
                            href={dropdownItem.href} 
                            className="block px-4 py-3 hover:bg-blue-50 transition-colors duration-200 group"
                          >
                            <div className="font-medium text-gray-900 group-hover:text-blue-600 text-sm">
                              {dropdownItem.label}
                            </div>
                            {dropdownItem.description && (
                              <div className="text-xs text-gray-500 mt-1 leading-relaxed">
                                {dropdownItem.description}
                              </div>
                            )}
                          </a>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <a 
                      href={item.href} 
                      className="px-3 py-2 text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors duration-200 flex items-center"
                    >
                      <span>{item.label}</span>
                    </a>
                  )}
                </div>
              ))}
            </div>

            <div className="flex items-center space-x-4">
              <button className="relative p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200">
                <Bell className="w-5 h-5" />
                {notifications > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-medium">
                    {notifications}
                  </span>
                )}
              </button>

              {/* Language Selector */}
              <div className="relative hidden sm:block">
                <button
                  className="flex items-center px-3 py-2 text-sm font-medium text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200"
                  onClick={() => toggleDropdown('language')}
                >
                  <Globe className="w-4 h-4 mr-2" />
                  <span className="hidden md:inline">हिंदी</span>
                  <ChevronDown className="w-3 h-3 ml-1" />
                </button>
                
                <div className={`absolute right-0 top-full mt-1 w-48 bg-white rounded-lg shadow-xl border border-gray-200 py-2 ${
                  activeDropdown === 'language' ? 'block' : 'hidden'
                }`}>
                  {languages.map((lang) => (
                    <button 
                      key={lang.code} 
                      className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors duration-200"
                    >
                      <span className="mr-2">{lang.flag}</span>
                      {lang.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Mobile Menu Button */}
              <button
                className="lg:hidden p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200"
                onClick={() => setIsMobileMenuOpen(true)}
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`fixed inset-y-0 left-0 z-50 w-80 bg-white shadow-xl transform transition-transform duration-300 ease-in-out lg:hidden ${
        isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div className="flex flex-col h-full">
          
          {/* Mobile Menu Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <div className="flex items-center">
              <div className="bg-blue-600 rounded-lg p-2 mr-3">
                <Briefcase className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-gray-900">SarkariResult</h2>
                <p className="text-sm text-blue-600">Government Jobs</p>
              </div>
            </div>
            <button
              className="p-2 text-gray-500 hover:text-gray-700 rounded-lg"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <X className="w-6 h-6" />
            </button>
          </div>


          {/* Mobile Menu Links */}
          <div className="flex-1 overflow-y-auto py-4">
            <nav className="space-y-2 px-4">
              {navItems.map((item) => (
                <div key={item.label}>
                  {item.dropdown ? (
                    <>
                      <button
                        className="flex items-center justify-between w-full text-left px-3 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition-colors duration-200"
                        onClick={() => toggleDropdown(`mobile-${item.label}`)}
                      >
                        <div className="flex items-center">
                          {item.icon}
                          <span className="ml-3 font-medium">{item.label}</span>
                        </div>
                        <ChevronDown
                          className={`w-4 h-4 transition-transform duration-200 ${
                            activeDropdown === `mobile-${item.label}` ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      <div className={`ml-6 space-y-1 ${activeDropdown === `mobile-${item.label}` ? 'block' : 'hidden'}`}>
                        {item.dropdown.map((dropdownItem) => (
                          <a
                            key={dropdownItem.label}
                            href={dropdownItem.href}
                            className="block px-3 py-2 text-sm text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors duration-200"
                            onClick={() => setIsMobileMenuOpen(false)}
                          >
                            {dropdownItem.label}
                          </a>
                        ))}
                      </div>
                    </>
                  ) : (
                    <a
                      href={item.href}
                      className="flex items-center px-3 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition-colors duration-200"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {item.icon}
                      <span className="ml-3 font-medium">{item.label}</span>
                    </a>
                  )}
                </div>
              ))}
            </nav>
          </div>

          {/* Mobile Language Selector */}
          <div className="p-6 border-t border-gray-200">
            <h3 className="text-sm font-semibold text-gray-700 mb-3">Language / भाषा</h3>
            <div className="grid grid-cols-2 gap-2">
              {languages.map((lang) => (
                <button 
                  key={lang.code} 
                  className="flex items-center justify-center px-3 py-2 text-sm border border-gray-300 rounded-lg hover:border-blue-500 hover:text-blue-600 transition-colors duration-200"
                >
                  <span className="mr-2">{lang.flag}</span>
                  {lang.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </>
  );
};

export default Navbar;