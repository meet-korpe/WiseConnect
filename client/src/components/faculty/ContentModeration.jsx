import React, { useState } from 'react';
import { 
  Shield,
  ChevronDown,
  Check,
  X,
  Eye,
  FileText
} from 'lucide-react';
import FacultySidebar from './FacultySidebar';

const ContentModeration = () => {
  const [activeNav, setActiveNav] = useState('Content Moderation');
  const [contentTypeFilter, setContentTypeFilter] = useState('All Content Types');
  const [statusFilter, setStatusFilter] = useState('All Status');

  const handleNavClick = (navId) => {
    setActiveNav(navId);
  };

  const contentItems = [
    {
      id: 1,
      user: { name: 'John Smith', initials: 'JS', color: 'bg-green-500' },
      type: 'Forum Post',
      category: 'Career Discussions',
      text: '"Looking for advice on transitioning from academia to industry. What are the key skills I should focus on developing?"',
      posted: '2 hours ago',
      flaggedBy: 'AI for review',
      status: 'Pending',
      statusColor: 'bg-yellow-100 text-yellow-800',
      actions: ['Approve', 'Reject', 'View Full Content']
    },
    {
      id: 2,
      user: { name: 'Sarah Anderson', initials: 'SA', color: 'bg-orange-500' },
      type: 'Event Submission',
      category: 'Networking',
      text: '"Tech Startup Networking Mixer - Join us for an evening of networking with fellow entrepreneurs and industry professionals."',
      posted: '4 hours ago',
      flaggedBy: 'Auto-flagged for manual review',
      status: 'Flagged',
      statusColor: 'bg-red-100 text-red-800',
      actions: ['Approve', 'Reject', 'Request Changes']
    },
    {
      id: 3,
      user: { name: 'Michael Chen', initials: 'MC', color: 'bg-blue-500' },
      type: 'Forum Post',
      category: 'Technical Discussions',
      text: '"Has anyone worked with React hooks extensively? I\'m having trouble with useEffect dependencies and would love some guidance."',
      posted: '6 hours ago',
      flaggedBy: 'AI for review',
      status: 'Pending',
      statusColor: 'bg-yellow-100 text-yellow-800',
      actions: ['Approve', 'Reject', 'View Full Content']
    },
    {
      id: 4,
      user: { name: 'Emily Rodriguez', initials: 'ER', color: 'bg-purple-500' },
      type: 'Event Submission',
      category: 'Workshops',
      text: '"Data Science Workshop Series - Learn Python, SQL, and Machine Learning fundamentals in our comprehensive 8-week program."',
      posted: '1 day ago',
      flaggedBy: 'Auto-flagged for manual review',
      status: 'Flagged',
      statusColor: 'bg-red-100 text-red-800',
      actions: ['Approve', 'Reject', 'Request Changes']
    }
  ];

  const Dropdown = ({ label, options, selected, onSelect }) => (
    <div className="relative inline-block text-left">
      <button
        type="button"
        className="inline-flex justify-center w-full rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        onClick={() => {
          // For now, just cycle through options
          const currentIndex = options.indexOf(selected);
          const nextIndex = (currentIndex + 1) % options.length;
          onSelect(options[nextIndex]);
        }}
      >
        {selected}
        <ChevronDown className="-mr-1 ml-2 h-5 w-5" aria-hidden="true" />
      </button>
    </div>
  );

  const ContentCard = ({ item }) => (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 relative">
      <span className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-medium ${item.statusColor}`}>
        {item.status}
      </span>
      
      <div className="flex items-center mb-4">
        <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold mr-3 ${item.user.color}`}>
          {item.user.initials}
        </div>
        <div>
          <h3 className="text-lg font-semibold text-gray-900">{item.user.name}</h3>
          <p className="text-sm text-gray-500">{item.type} • {item.category}</p>
        </div>
      </div>
      
      <p className="text-gray-700 mb-4 italic">{item.text}</p>
      
      <p className="text-sm text-gray-500 mb-6">Posted {item.posted} • Flagged by {item.flaggedBy}</p>
      
      <div className="flex space-x-3">
        {item.actions.map((action, index) => (
          <button
            key={index}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors flex items-center ${
              action === 'Approve' 
                ? 'bg-green-500 text-white hover:bg-green-600'
                : action === 'Reject' 
                ? 'bg-red-500 text-white hover:bg-red-600'
                : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
            }`}
          >
            {action === 'Approve' && <Check className="w-4 h-4 mr-1" />}
            {action === 'Reject' && <X className="w-4 h-4 mr-1" />}
            {action === 'View Full Content' && <Eye className="w-4 h-4 mr-1" />}
            {action === 'Request Changes' && <FileText className="w-4 h-4 mr-1" />}
            {action}
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <FacultySidebar activeNav={activeNav} onNavClick={handleNavClick} />
      
      {/* Main Content */}
      <div className="ml-64 p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Content Moderation</h1>
          <p className="text-gray-600 text-lg">
            Review and moderate user-generated content, approve submissions, and maintain community standards.
          </p>
        </div>

        {/* Filter Dropdowns */}
        <div className="flex space-x-4 mb-8">
          <Dropdown
            label="Content Type"
            options={['All Content Types', 'Forum Post', 'Event Submission', 'User Profile', 'Comments']}
            selected={contentTypeFilter}
            onSelect={setContentTypeFilter}
          />
          <Dropdown
            label="Status"
            options={['All Status', 'Pending', 'Flagged', 'Approved', 'Rejected']}
            selected={statusFilter}
            onSelect={setStatusFilter}
          />
        </div>

        {/* Content Cards */}
        <div className="space-y-6">
          {contentItems.map((item) => (
            <ContentCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ContentModeration;

