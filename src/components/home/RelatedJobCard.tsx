import React from 'react';
import { MapPin, Users } from "lucide-react";
import type { Job } from "./JobCard";

export const RelatedJobCard: React.FC<{ job: Job; onClick?: (job: Job) => void }> = ({ job, onClick }) => {
  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-IN', { 
      day: 'numeric', 
      month: 'short' 
    });
  };

  const getDaysLeft = (deadline: string) => {
    const today = new Date();
    const deadlineDate = new Date(deadline);
    const diffTime = deadlineDate.getTime() - today.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  const daysLeft = getDaysLeft(job.deadline);

  return (
    <div 
      className="bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 border border-gray-200 hover:border-blue-300 p-4 cursor-pointer transform hover:scale-105"
      onClick={() => onClick?.(job)}
    >
      <div className="flex items-center gap-2 mb-2">
        {job.isNew && (
          <span className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded-full font-medium">
            NEW
          </span>
        )}
      </div>
      
      <h4 className="text-md font-semibold text-gray-900 mb-1 hover:text-blue-600 cursor-pointer line-clamp-2 transition-colors duration-200">
        {job.title}
      </h4>
      
      <p className="text-blue-600 font-medium text-sm mb-2">{job.organization}</p>
      
      <div className="space-y-1 text-xs text-gray-600 mb-3">
        <div className="flex items-center">
          <MapPin className="w-3 h-3 mr-1 text-gray-400" />
          {job.location}
        </div>
        <div className="flex items-center">
          <Users className="w-3 h-3 mr-1 text-gray-400" />
          {job.vacancies} Vacancies
        </div>
      </div>

      <div className="flex items-center justify-between pt-2 border-t border-gray-100">
        <span className={`text-xs font-medium ${daysLeft <= 7 ? 'text-red-600' : 'text-gray-600'}`}>
          {formatDate(job.deadline)}
        </span>
        <div className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
          Click to view
        </div>
      </div>
    </div>
  );
};