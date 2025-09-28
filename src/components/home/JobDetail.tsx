import React from 'react';
import { 
  Bookmark, 
  BookOpen, 
  Calendar, 
  ChevronLeft, 
  Download, 
  MapPin, 
  Share2, 
  Star, 
  Users 
} from "lucide-react";
import type { Job } from "./JobCard";
import { RelatedJobCard } from './RelatedJobCard';

// Mock related jobs data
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

export const JobDetailsPage: React.FC<{ 
  job: Job; 
  onBack: () => void; 
  onRelatedJobClick: (job: Job) => void;
  relatedJobs?: Job[] 
}> = ({ 
  job, 
  onBack, 
  onRelatedJobClick,
  relatedJobs = mockRelatedJobs 
}) => {
  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-IN', { 
      day: 'numeric', 
      month: 'long', 
      year: 'numeric' 
    });
  };

  const getDaysLeft = (deadline: string) => {
    const today = new Date();
    const deadlineDate = new Date(deadline);
    const diffTime = deadlineDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const daysLeft = getDaysLeft(job.deadline);

  const handleApplyNow = () => {
    alert('Redirecting to application page...');
  };

  const handleDownloadPDF = () => {
    alert('Downloading job notification PDF...');
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: job.title,
        text: `Check out this job opportunity: ${job.title} at ${job.organization}`,
        url: window.location.href
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Job URL copied to clipboard!');
    }
  };

  const handleBookmark = () => {
    alert('Job bookmarked successfully!');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Back Button */}
        <button
          onClick={onBack}
          className="flex items-center text-blue-600 hover:text-blue-700 mb-6 font-medium transition-colors duration-200"
        >
          <ChevronLeft className="w-5 h-5 mr-1" />
          Back to Jobs
        </button>

        {/* Job Header */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-6">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-3">
                {job.isNew && (
                  <span className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded-full font-medium">
                    NEW
                  </span>
                )}
                {job.isUrgent && (
                  <span className="bg-orange-100 text-orange-800 text-xs px-2 py-1 rounded-full font-medium">
                    URGENT
                  </span>
                )}
                {job.isFeatured && (
                  <span className="bg-purple-100 text-purple-800 text-xs px-2 py-1 rounded-full font-medium flex items-center">
                    <Star className="w-3 h-3 mr-1" />
                    FEATURED
                  </span>
                )}
              </div>
              
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{job.title}</h1>
              <p className="text-xl text-blue-600 font-semibold mb-4">{job.organization}</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div className="flex items-center">
                  <MapPin className="w-4 h-4 mr-2 text-gray-400" />
                  <span className="text-gray-600">Location: </span>
                  <span className="font-medium ml-1">{job.location}</span>
                </div>
                <div className="flex items-center">
                  <Users className="w-4 h-4 mr-2 text-gray-400" />
                  <span className="text-gray-600">Vacancies: </span>
                  <span className="font-medium ml-1">{job.vacancies}</span>
                </div>
                <div className="flex items-center">
                  <Calendar className="w-4 h-4 mr-2 text-gray-400" />
                  <span className="text-gray-600">Salary: </span>
                  <span className="font-medium ml-1">{job.salary}</span>
                </div>
                <div className="flex items-center">
                  <BookOpen className="w-4 h-4 mr-2 text-gray-400" />
                  <span className="text-gray-600">Education: </span>
                  <span className="font-medium ml-1">{job.education}</span>
                </div>
              </div>
            </div>

            {/* Action Panel */}
            <div className="lg:ml-8 mt-6 lg:mt-0">
              <div className="bg-blue-50 rounded-lg p-4 text-center min-w-64">
                <div className={`text-3xl font-bold mb-2 ${daysLeft <= 7 ? 'text-red-600' : 'text-blue-600'}`}>
                  {daysLeft > 0 ? `${daysLeft} Days` : 'Expired'}
                </div>
                <div className="text-sm text-gray-600 mb-4">
                  Application Deadline: {formatDate(job.deadline)}
                </div>
                
                <div className="space-y-3">
                  <button 
                    onClick={handleApplyNow}
                    className="w-full px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 font-semibold"
                    disabled={daysLeft <= 0}
                  >
                    {daysLeft > 0 ? 'Apply Now' : 'Application Closed'}
                  </button>
                  
                  <button 
                    onClick={handleDownloadPDF}
                    className="w-full px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-200 flex items-center justify-center"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Download Notification
                  </button>
                  
                  <div className="flex space-x-2">
                    <button 
                      onClick={handleShare}
                      className="flex-1 px-3 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-200 flex items-center justify-center"
                    >
                      <Share2 className="w-4 h-4 mr-1" />
                      Share
                    </button>
                    <button 
                      onClick={handleBookmark}
                      className="flex-1 px-3 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-200 flex items-center justify-center"
                    >
                      <Bookmark className="w-4 h-4 mr-1" />
                      Save
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6 border-t border-gray-200">
            <div className="text-center">
              <div className="text-xl font-semibold text-gray-900">₹{job.salary.split('-')[0].trim()}</div>
              <div className="text-sm text-gray-600">Starting Salary</div>
            </div>
            <div className="text-center">
              <div className="text-xl font-semibold text-gray-900">{job.vacancies}</div>
              <div className="text-sm text-gray-600">Total Vacancies</div>
            </div>
            <div className="text-center">
              <div className="text-xl font-semibold text-gray-900">{job.experience}</div>
              <div className="text-sm text-gray-600">Experience Required</div>
            </div>
            <div className="text-center">
              <div className="text-xl font-semibold text-gray-900">{job.type}</div>
              <div className="text-sm text-gray-600">Job Type</div>
            </div>
          </div>
        </div>

        {/* Job Details */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <div className="prose max-w-none">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Job Description</h2>
            <p className="text-gray-700 mb-6 leading-relaxed">{job.description}</p>

            <h3 className="text-xl font-semibold text-gray-900 mb-3">Eligibility Criteria</h3>
            <div className="bg-gray-50 rounded-lg p-4 mb-6">
              <ul className="space-y-2 text-gray-700">
                <li><strong>Education:</strong> {job.education}</li>
                <li><strong>Experience:</strong> {job.experience}</li>
                <li><strong>Age Limit:</strong> 18-30 years (relaxation as per government norms)</li>
                <li><strong>Nationality:</strong> Indian Citizen</li>
              </ul>
            </div>

            <h3 className="text-xl font-semibold text-gray-900 mb-3">Important Dates</h3>
            <div className="bg-blue-50 rounded-lg p-4 mb-6">
              <ul className="space-y-2 text-gray-700">
                <li><strong>Notification Released:</strong> {formatDate(job.postedDate)}</li>
                <li><strong>Online Application Starts:</strong> {formatDate(job.postedDate)}</li>
                <li><strong>Last Date to Apply:</strong> <span className={daysLeft <= 7 ? 'text-red-600 font-semibold' : ''}>{formatDate(job.deadline)}</span></li>
                <li><strong>Exam Date:</strong> To be announced</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Related Jobs */}
        {relatedJobs.length > 0 && (
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">Related Jobs</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedJobs.map((relatedJob) => (
                <RelatedJobCard 
                  key={relatedJob.id} 
                  job={relatedJob} 
                  onClick={onRelatedJobClick}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};