import { Calendar, Clock, MapPin, Star, Users } from "lucide-react";

// Job interface
export interface Job {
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

export const JobCard: React.FC<{ job: Job; onViewDetails: (job: Job) => void }> = ({ job, onViewDetails }) => {
  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-IN', { 
      day: 'numeric', 
      month: 'short', 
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

  return (
    <div 
      className="bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 border border-gray-200 hover:border-blue-300 cursor-pointer transform hover:scale-105"
      onClick={() => onViewDetails(job)}
    >
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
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
            
            <h3 className="text-lg font-semibold text-gray-900 mb-2 hover:text-blue-600 transition-colors duration-200">
              {job.title}
            </h3>
            
            <p className="text-blue-600 font-medium mb-3">{job.organization}</p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-gray-600">
              <div className="flex items-center">
                <MapPin className="w-4 h-4 mr-2 text-gray-400" />
                {job.location}
              </div>
              <div className="flex items-center">
                <Users className="w-4 h-4 mr-2 text-gray-400" />
                {job.vacancies} Vacancies
              </div>
              <div className="flex items-center">
                <Calendar className="w-4 h-4 mr-2 text-gray-400" />
                Salary: {job.salary}
              </div>
              <div className="flex items-center">
                <Clock className="w-4 h-4 mr-2 text-gray-400" />
                {job.experience}
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <div className="flex items-center text-sm">
            <span className={`font-medium ${daysLeft <= 7 ? 'text-red-600' : 'text-gray-600'}`}>
              Last Date: {formatDate(job.deadline)}
            </span>
            <span className={`ml-2 text-xs px-2 py-1 rounded ${
              daysLeft <= 7 ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'
            }`}>
              {daysLeft > 0 ? `${daysLeft} days left` : 'Expired'}
            </span>
          </div>
          
          <div className="text-xs text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
            Click to view details
          </div>
        </div>
      </div>
    </div>
  );
};