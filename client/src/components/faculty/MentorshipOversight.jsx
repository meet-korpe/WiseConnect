import React, { useState } from 'react';
import { 
  Users, 
  Clock, 
  CheckCircle,
  Eye,
  Check,
  FileText
} from 'lucide-react';
import FacultySidebar from './FacultySidebar';

const MentorshipOversight = () => {
  const [activeNav, setActiveNav] = useState('Mentorship Oversight');

  const handleNavClick = (navId) => {
    setActiveNav(navId);
  };

  const mentorshipStats = [
    { value: '89', label: 'Active Mentorships', color: 'bg-green-500', icon: <Users className="w-5 h-5" /> },
    { value: '12', label: 'Pending Matches', color: 'bg-orange-500', icon: <Clock className="w-5 h-5" /> },
    { value: '156', label: 'Total Connections', color: 'bg-blue-500', icon: <CheckCircle className="w-5 h-5" /> }
  ];

  const mentorshipData = [
    {
      id: 1,
      mentor: {
        name: 'Sarah Anderson',
        title: 'Software Engineer',
        avatar: 'SA',
        avatarColor: 'bg-orange-500'
      },
      mentee: {
        name: 'John Smith',
        title: 'CS Student',
        avatar: 'JS',
        avatarColor: 'bg-green-500'
      },
      status: 'Active',
      statusColor: 'bg-green-100 text-green-800',
      startDate: 'Nov 15, 2024',
      actions: [
        { label: 'View Details', color: 'bg-blue-600 hover:bg-blue-700 text-white', icon: <Eye className="w-4 h-4" /> }
      ]
    },
    {
      id: 2,
      mentor: {
        name: 'Michael Johnson',
        title: 'Product Manager',
        avatar: 'MJ',
        avatarColor: 'bg-orange-500'
      },
      mentee: {
        name: 'Emily Martinez',
        title: 'Business Student',
        avatar: 'EM',
        avatarColor: 'bg-green-500'
      },
      status: 'Pending',
      statusColor: 'bg-orange-100 text-orange-800',
      startDate: 'Dec 1, 2024',
      actions: [
        { label: 'Approve', color: 'bg-green-600 hover:bg-green-700 text-white', icon: <Check className="w-4 h-4" /> },
        { label: 'Review', color: 'bg-gray-100 hover:bg-gray-200 text-gray-600', icon: <FileText className="w-4 h-4" /> }
      ]
    },
    {
      id: 3,
      mentor: {
        name: 'David Chen',
        title: 'Data Scientist',
        avatar: 'DC',
        avatarColor: 'bg-orange-500'
      },
      mentee: {
        name: 'Lisa Wang',
        title: 'Data Science Student',
        avatar: 'LW',
        avatarColor: 'bg-green-500'
      },
      status: 'Active',
      statusColor: 'bg-green-100 text-green-800',
      startDate: 'Oct 20, 2024',
      actions: [
        { label: 'View Details', color: 'bg-blue-600 hover:bg-blue-700 text-white', icon: <Eye className="w-4 h-4" /> }
      ]
    },
    {
      id: 4,
      mentor: {
        name: 'Rachel Green',
        title: 'UX Designer',
        avatar: 'RG',
        avatarColor: 'bg-orange-500'
      },
      mentee: {
        name: 'Alex Thompson',
        title: 'Design Student',
        avatar: 'AT',
        avatarColor: 'bg-green-500'
      },
      status: 'Pending',
      statusColor: 'bg-orange-100 text-orange-800',
      startDate: 'Dec 5, 2024',
      actions: [
        { label: 'Approve', color: 'bg-green-600 hover:bg-green-700 text-white', icon: <Check className="w-4 h-4" /> },
        { label: 'Review', color: 'bg-gray-100 hover:bg-gray-200 text-gray-600', icon: <FileText className="w-4 h-4" /> }
      ]
    },
    {
      id: 5,
      mentor: {
        name: 'James Wilson',
        title: 'Marketing Director',
        avatar: 'JW',
        avatarColor: 'bg-orange-500'
      },
      mentee: {
        name: 'Sofia Rodriguez',
        title: 'Marketing Student',
        avatar: 'SR',
        avatarColor: 'bg-green-500'
      },
      status: 'Active',
      statusColor: 'bg-green-100 text-green-800',
      startDate: 'Sep 10, 2024',
      actions: [
        { label: 'View Details', color: 'bg-blue-600 hover:bg-blue-700 text-white', icon: <Eye className="w-4 h-4" /> }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <FacultySidebar activeNav={activeNav} onNavClick={handleNavClick} />

      {/* Main Content */}
      <div className="ml-64 p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Mentorship Oversight</h1>
          <p className="text-gray-600 text-lg">
            Monitor and manage mentorship relationships, approve new matches, and track mentorship progress.
          </p>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {mentorshipStats.map((stat, index) => (
            <div key={index} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-3xl font-bold text-gray-900">{stat.value}</div>
                  <div className="text-sm text-gray-600 mt-1">{stat.label}</div>
                </div>
                <div className={`w-1 h-16 ${stat.color} rounded-full`}></div>
              </div>
            </div>
          ))}
        </div>

        {/* Mentorship Table */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Mentorship Connections</h3>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Mentor
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Mentee
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Start Date
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {mentorshipData.map((mentorship) => (
                  <tr key={mentorship.id} className="hover:bg-gray-50">
                    {/* Mentor Column */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className={`w-10 h-10 ${mentorship.mentor.avatarColor} rounded-full flex items-center justify-center mr-4`}>
                          <span className="text-white font-medium text-sm">{mentorship.mentor.avatar}</span>
                        </div>
                        <div>
                          <div className="text-sm font-medium text-gray-900">{mentorship.mentor.name}</div>
                          <div className="text-sm text-gray-500">{mentorship.mentor.title}</div>
                        </div>
                      </div>
                    </td>

                    {/* Mentee Column */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className={`w-10 h-10 ${mentorship.mentee.avatarColor} rounded-full flex items-center justify-center mr-4`}>
                          <span className="text-white font-medium text-sm">{mentorship.mentee.avatar}</span>
                        </div>
                        <div>
                          <div className="text-sm font-medium text-gray-900">{mentorship.mentee.name}</div>
                          <div className="text-sm text-gray-500">{mentorship.mentee.title}</div>
                        </div>
                      </div>
                    </td>

                    {/* Status Column */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${mentorship.statusColor}`}>
                        {mentorship.status}
                      </span>
                    </td>

                    {/* Start Date Column */}
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {mentorship.startDate}
                    </td>

                    {/* Actions Column */}
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex space-x-2">
                        {mentorship.actions.map((action, index) => (
                          <button
                            key={index}
                            className={`px-3 py-1 rounded-md text-xs font-medium transition-colors flex items-center ${action.color}`}
                          >
                            <span className="mr-1">{action.icon}</span>
                            {action.label}
                          </button>
                        ))}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MentorshipOversight;

