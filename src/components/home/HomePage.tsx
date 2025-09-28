import React, { useState } from 'react';
import { 
  Search, 
  Briefcase, 
  TrendingUp, 
  Users, 
  Award, 
  ChevronRight, 
} from 'lucide-react';
import JobsPage from './JobPages';

// Job interface (same as JobCard)
interface Job {
  id: string;
  title: string;
  organization: string;
  location: string;
  salary: string;
  experience: string;
  education: string;
  category: string;
  type: 'Government' | 'PSU' | 'Banking' | 'Railway' | 'Defense';
  deadline: string;
  postedDate: string;
  vacancies: number;
  description: string;
  isNew?: boolean;
  isUrgent?: boolean;
  isFeatured?: boolean;
}

interface HomePageProps {
  onNavigateToJobs?: () => void;
  onViewJob?: (job: Job) => void;
}




const HomePage: React.FC<HomePageProps> = ({ onNavigateToJobs }) => {
  const [searchQuery, setSearchQuery] = useState('');
  
  const [stats] = useState({
    totalJobs: 15420,
    newJobs: 234,
    applications: 89567,
    companies: 1250
  });

  const handleSearch = () => {
    if (searchQuery.trim()) {
      console.log('Search query:', searchQuery);
      // Call onNavigateToJobs or handle search
      if (onNavigateToJobs) {
        onNavigateToJobs();
      }
    }
  };



  const handleNavigateToJobs = () => {
    console.log('Navigate to jobs page');
    if (onNavigateToJobs) {
      onNavigateToJobs();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              Find Your Dream <span className="text-yellow-400">Government Job</span>
            </h1>
            <p className="text-xl mb-8 text-blue-100">
              Latest government job notifications, results, and admit cards - all in one place
            </p>
            
            {/* Search Bar */}
            <div className="max-w-2xl mx-auto">
              <div className="flex flex-col sm:flex-row gap-4 bg-white rounded-lg p-2">
                <input
                  type="text"
                  placeholder="Search for jobs, organizations, or categories..."
                  className="flex-1 px-4 py-3 text-gray-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                />
                <button 
                  onClick={handleSearch}
                  className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 flex items-center justify-center"
                >
                  <Search className="w-5 h-5 mr-2" />
                  Search Jobs
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { 
                label: 'Total Jobs', 
                value: stats.totalJobs.toLocaleString(), 
                icon: <Briefcase className="w-8 h-8" />, 
                color: 'blue' 
              },
              { 
                label: 'New This Month', 
                value: stats.newJobs.toLocaleString(), 
                icon: <TrendingUp className="w-8 h-8" />, 
                color: 'green' 
              },
              { 
                label: 'Applications', 
                value: stats.applications.toLocaleString(), 
                icon: <Users className="w-8 h-8" />, 
                color: 'purple' 
              },
              { 
                label: 'Organizations', 
                value: stats.companies.toLocaleString(), 
                icon: <Award className="w-8 h-8" />, 
                color: 'orange' 
              }
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className={`inline-flex items-center justify-center w-16 h-16 bg-${stat.color}-100 text-${stat.color}-600 rounded-full mb-4`}>
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Featured Jobs Section */}
      <div className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Featured Jobs</h2>
              <p className="text-gray-600">Hand-picked opportunities for you</p>
            </div>
            <button 
              onClick={handleNavigateToJobs}
              className="flex items-center text-blue-600 hover:text-blue-700 font-medium"
            >
              View All Jobs
              <ChevronRight className="w-5 h-5 ml-1" />
            </button>
          </div>
          
          <div className="grid grid-cols-1  gap-6">
            <JobsPage/>
          </div>
        </div>
      </div>

      {/* Quick Categories */}
      <div className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">Popular Categories</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {[
              { name: 'Banking', icon: '🏦', count: 245 },
              { name: 'Railway', icon: '🚂', count: 186 },
              { name: 'Defense', icon: '⚔️', count: 98 },
              { name: 'Teaching', icon: '📚', count: 324 },
              { name: 'Police', icon: '👮', count: 156 },
              { name: 'Medical', icon: '🏥', count: 89 }
            ].map((category, index) => (
              <button
                key={index}
                onClick={handleNavigateToJobs}
                className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 text-center border border-gray-200 hover:border-blue-300"
              >
                <div className="text-4xl mb-2">{category.icon}</div>
                <h3 className="font-semibold text-gray-900 mb-1">{category.name}</h3>
                <p className="text-sm text-gray-600">{category.count} Jobs</p>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Updates */}
      {/* <div className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Recent Updates</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Latest Job Notifications</h3>
              <div className="space-y-4">
                {recentJobs.map((job) => (
                  <div key={job.id} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-b-0">
                    <div>
                      <h4 className="font-medium text-gray-900 hover:text-blue-600 cursor-pointer"
                          onClick={() => handleViewJob(job)}>
                        {job.title}
                      </h4>
                      <p className="text-sm text-gray-600">{job.organization}</p>
                    </div>
                    <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                      {new Date(job.postedDate).toLocaleDateString()}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Important Links</h3>
              <div className="space-y-3">
                {[
                  { title: 'UPSC Official Website', url: 'https://upsc.gov.in' },
                  { title: 'SSC Official Website', url: 'https://ssc.nic.in' },
                  { title: 'Railway Recruitment Board', url: 'https://rrbcdg.gov.in' },
                  { title: 'IBPS Official Website', url: 'https://ibps.in' },
                  { title: 'SBI Careers', url: 'https://sbi.co.in/careers' }
                ].map((link, index) => (
                  <a 
                    key={index} 
                    href={link.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center justify-between py-2 text-blue-600 hover:text-blue-700"
                  >
                    <span>{link.title}</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div> */}
    </div>
  );
};

export default HomePage;