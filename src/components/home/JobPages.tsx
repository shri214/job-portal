import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Filter, 
  SlidersHorizontal,
} from 'lucide-react';
import { JobCard, type Job } from './JobCard';
import { JobDetailsPage } from './JobDetail';

// Mock jobs data
const mockJobs: Job[] = [
  {
    id: '1',
    title: 'Assistant Section Officer (ASO)',
    organization: 'Ministry of External Affairs',
    location: 'New Delhi',
    salary: '₹44,900 - ₹1,42,400',
    experience: 'Fresh Graduate',
    education: 'Bachelor Degree',
    category: 'Central Government',
    type: 'Government',
    deadline: '2024-12-15',
    postedDate: '2024-10-01',
    vacancies: 65,
    description: 'Applications are invited for the post of Assistant Section Officer in Ministry of External Affairs. The selected candidates will be responsible for administrative work, file management, correspondence handling, and various other clerical duties as assigned by senior officers.',
    isNew: true,
    isFeatured: true
  },
  {
    id: '2',
    title: 'Probationary Officer (PO)',
    organization: 'State Bank of India',
    location: 'Pan India',
    salary: '₹27,620 - ₹46,680',
    experience: '0-2 Years',
    education: 'Graduate in any discipline',
    category: 'Banking',
    type: 'Banking',
    deadline: '2024-11-30',
    postedDate: '2024-09-28',
    vacancies: 2000,
    description: 'SBI is recruiting for Probationary Officer positions across India. Candidates will undergo training and be posted in various branches.',
    isNew: true
  },
  {
    id: '3',
    title: 'Assistant Loco Pilot (ALP)',
    organization: 'Indian Railways',
    location: 'Various Zones',
    salary: '₹19,900 - ₹63,200',
    experience: 'ITI/Diploma',
    education: 'ITI in relevant trade',
    category: 'Railway',
    type: 'Railway',
    deadline: '2024-12-20',
    postedDate: '2024-09-25',
    vacancies: 5696,
    description: 'Railway Recruitment Board is conducting recruitment for Assistant Loco Pilot positions across various railway zones.',
    isUrgent: true
  },
  {
    id: '4',
    title: 'Combined Defence Services (CDS)',
    organization: 'Union Public Service Commission',
    location: 'All India',
    salary: '₹56,100 - ₹1,77,500',
    experience: 'Fresh Graduate',
    education: 'Bachelor Degree',
    category: 'Defense',
    type: 'Defense',
    deadline: '2024-11-25',
    postedDate: '2024-09-20',
    vacancies: 341,
    description: 'UPSC conducts CDS examination twice a year for admission to Indian Military Academy, Naval Academy, and Air Force Academy.',
    isFeatured: true
  },
  {
    id: '5',
    title: 'Junior Engineer (Civil)',
    organization: 'Staff Selection Commission',
    location: 'All India',
    salary: '₹35,400 - ₹1,12,400',
    experience: '0-1 Year',
    education: 'Diploma/B.Tech in Civil Engineering',
    category: 'Engineering',
    type: 'Government',
    deadline: '2024-12-10',
    postedDate: '2024-09-15',
    vacancies: 1284,
    description: 'SSC is recruiting Junior Engineers for various central government departments and ministries.'
  },
  {
    id: '6',
    title: 'Specialist Officer (IT)',
    organization: 'Punjab National Bank',
    location: 'Pan India',
    salary: '₹31,705 - ₹45,950',
    experience: '1-5 Years',
    education: 'B.Tech/MCA in IT/Computer Science',
    category: 'Banking',
    type: 'Banking',
    deadline: '2024-11-28',
    postedDate: '2024-09-12',
    vacancies: 325,
    description: 'PNB is hiring Specialist Officers in IT department for digital banking initiatives and technology modernization.',
    isNew: true
  }
];

// Mock related jobs for details page
const mockRelatedJobs: Job[] = [
  {
    id: '7',
    title: 'Section Officer',
    organization: 'Ministry of Home Affairs',
    location: 'New Delhi',
    salary: '₹47,600 - ₹1,51,100',
    experience: '2-3 Years',
    education: 'Bachelor Degree',
    category: 'Central Government',
    type: 'Government',
    deadline: '2024-12-18',
    postedDate: '2024-10-05',
    vacancies: 45,
    description: 'Applications invited for Section Officer positions.',
    isNew: true
  },
  {
    id: '8',
    title: 'Under Secretary',
    organization: 'Ministry of Finance',
    location: 'New Delhi',
    salary: '₹56,100 - ₹1,77,500',
    experience: '5+ Years',
    education: 'Master Degree',
    category: 'Central Government', 
    type: 'Government',
    deadline: '2024-12-12',
    postedDate: '2024-09-30',
    vacancies: 25,
    description: 'Senior level positions in Ministry of Finance.'
  }
];

// Main Jobs Page Component
const JobsPage: React.FC = () => {
  const [jobs] = useState(mockJobs);
  const [filteredJobs, setFilteredJobs] = useState(mockJobs);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedType, setSelectedType] = useState('all');
  const [sortBy, setSortBy] = useState('latest');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);

  const categories = ['all', 'Central Government', 'Banking', 'Railway', 'Defense', 'Engineering', 'Teaching'];
  const types = ['all', 'Government', 'PSU', 'Banking', 'Railway', 'Defense'];

  useEffect(() => {
    let filtered = jobs;

    // Apply search filter
    if (searchQuery) {
      filtered = filtered.filter(job =>
        job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.organization.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Apply category filter
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(job => job.category === selectedCategory);
    }

    // Apply type filter
    if (selectedType !== 'all') {
      filtered = filtered.filter(job => job.type === selectedType);
    }

    // Apply sorting
    filtered = filtered.sort((a, b) => {
      switch (sortBy) {
        case 'latest':
          return new Date(b.postedDate).getTime() - new Date(a.postedDate).getTime();
        case 'deadline':
          return new Date(a.deadline).getTime() - new Date(b.deadline).getTime();
        case 'vacancies':
          return b.vacancies - a.vacancies;
        case 'salary':
          return b.salary.localeCompare(a.salary);
        default:
          return 0;
      }
    });

    setFilteredJobs(filtered);
  }, [searchQuery, selectedCategory, selectedType, sortBy, jobs]);

  const handleViewJob = (job: Job) => {
    console.log('Job clicked:', job.title); // Debug log
    setSelectedJob(job);
  };

  const handleBackToJobs = () => {
    console.log('Going back to jobs list'); // Debug log
    setSelectedJob(null);
  };

  const handleRelatedJobClick = (job: Job) => {
    console.log('Related job clicked:', job.title); // Debug log
    setSelectedJob(job);
    // Scroll to top when viewing new job
    window.scrollTo(0, 0);
  };

  const clearAllFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedType('all');
    setSortBy('latest');
  };

  // If a job is selected, show job details
  if (selectedJob) {
    return (
      <JobDetailsPage 
        job={selectedJob} 
        onBack={handleBackToJobs}
        onRelatedJobClick={handleRelatedJobClick}
        relatedJobs={mockRelatedJobs.filter(rJob => rJob.id !== selectedJob.id)}
      />
    );
  }

  // Otherwise, show jobs listing
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* Mobile Filters Toggle */}
        <div className="lg:hidden mb-6">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center px-4 py-2 bg-white border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
          >
            <SlidersHorizontal className="w-4 h-4 mr-2" />
            Filters & Sort
          </button>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Filters Sidebar */}
          <div className={`lg:w-80 ${showFilters ? 'block' : 'hidden lg:block'}`}>
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
              <div className="flex items-center mb-6">
                <Filter className="w-5 h-5 mr-2 text-gray-600" />
                <h2 className="text-lg font-semibold text-gray-900">Filters</h2>
              </div>

              {/* Search */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Search Jobs</label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search by title, organization..."
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                </div>
              </div>

              {/* Category Filter */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                <select
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                >
                  {categories.map(category => (
                    <option key={category} value={category}>
                      {category === 'all' ? 'All Categories' : category}
                    </option>
                  ))}
                </select>
              </div>

              {/* Type Filter */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Job Type</label>
                <select
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                >
                  {types.map(type => (
                    <option key={type} value={type}>
                      {type === 'all' ? 'All Types' : type}
                    </option>
                  ))}
                </select>
              </div>

              {/* Sort By */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Sort By</label>
                <select
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="latest">Latest First</option>
                  <option value="deadline">Deadline</option>
                  <option value="vacancies">Most Vacancies</option>
                  <option value="salary">Salary</option>
                </select>
              </div>

              {/* Clear Filters */}
              <button
                onClick={clearAllFilters}
                className="w-full px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors duration-200"
              >
                Clear All Filters
              </button>
            </div>
          </div>

          {/* Jobs Grid */}
          <div className="flex-1">
            <div className="mb-4">
              <h1 className="text-2xl font-bold text-gray-900 mb-2">Government Jobs</h1>
              <p className="text-gray-600">
                Found {filteredJobs.length} job{filteredJobs.length !== 1 ? 's' : ''} matching your criteria
              </p>
            </div>

            {filteredJobs.length > 0 ? (
              <>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {filteredJobs.map((job) => (
                    <JobCard 
                      key={job.id} 
                      job={job} 
                      onViewDetails={handleViewJob} 
                    />
                  ))}
                </div>

                {/* Load More Button */}
                <div className="mt-8 text-center">
                  <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200">
                    Load More Jobs
                  </button>
                </div>
              </>
            ) : (
              <div className="bg-white rounded-lg shadow-md p-12 text-center">
                <div className="text-gray-400 mb-4">
                  <Search className="w-16 h-16 mx-auto" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No jobs found</h3>
                <p className="text-gray-600 mb-4">
                  Try adjusting your search criteria or filters to find more jobs.
                </p>
                <button
                  onClick={clearAllFilters}
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobsPage;