import React from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, Briefcase, UserCheck, Settings, Check } from 'lucide-react';

const UserTypesSection = () => {
  const userTypes = [
    {
      icon: GraduationCap,
      title: 'Students',
      color: 'emerald',
      benefits: [
        'Connect with alumni',
        'Find mentors',
        'Access career guidance',
        'Join discussion forums',
        'Attend events'
      ],
      buttonText: 'Get Started as Student',
      route: '/student-login'
    },
    {
      icon: Briefcase,
      title: 'Alumni',
      color: 'amber',
      benefits: [
        'Mentor students',
        'Share opportunities',
        'Host events',
        'Give back to community',
        'Network with peers'
      ],
      buttonText: 'Join as Alumni',
      route: '/alumni-login'
    },
    {
      icon: UserCheck,
      title: 'Faculty',
      color: 'blue',
      benefits: [
        'Moderate discussions',
        'Organize events',
        'Monitor activities',
        'Support students',
        'Generate reports'
      ],
      buttonText: 'Faculty Coordinator Login',
      route: '/faculty-login'
    },
    {
      icon: Settings,
      title: 'Admin',
      color: 'red',
      benefits: [
        'Manage users',
        'System configuration',
        'Analytics dashboard',
        'Content moderation',
        'Platform oversight'
      ],
      buttonText: 'Admin Login',
      route: '/admin-login'
    }
  ];

  const getColorClasses = (color) => {
    switch (color) {
      case 'emerald':
        return {
          border: 'border-emerald-500',
          icon: 'text-emerald-500',
          title: 'text-emerald-500',
          check: 'text-emerald-500',
          button: 'bg-emerald-500 hover:bg-emerald-600'
        };
      case 'amber':
        return {
          border: 'border-amber-500',
          icon: 'text-amber-500',
          title: 'text-amber-500',
          check: 'text-amber-500',
          button: 'bg-amber-500 hover:bg-amber-600'
        };
      case 'blue':
        return {
          border: 'border-blue-500',
          icon: 'text-blue-500',
          title: 'text-blue-500',
          check: 'text-blue-500',
          button: 'bg-blue-500 hover:bg-blue-600'
        };
      case 'red':
        return {
          border: 'border-red-500',
          icon: 'text-red-500',
          title: 'text-red-500',
          check: 'text-red-500',
          button: 'bg-red-500 hover:bg-red-600'
        };
      default:
        return {
          border: 'border-gray-500',
          icon: 'text-gray-500',
          title: 'text-gray-500',
          check: 'text-gray-500',
          button: 'bg-gray-500 hover:bg-gray-600'
        };
    }
  };

  return (
    <section id="user-types" className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 font-serif">
            Join Your Community
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose your role and start building meaningful connections today.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {userTypes.map((userType, index) => {
            const IconComponent = userType.icon;
            const colors = getColorClasses(userType.color);
            
            return (
              <div
                key={index}
                className={`bg-white rounded-xl shadow-sm border-2 ${colors.border} p-6 text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300`}
              >
                <div className="mb-4">
                  <IconComponent className={`h-12 w-12 ${colors.icon} mx-auto`} />
                </div>
                <h4 className={`text-xl font-semibold ${colors.title} mb-4`}>{userType.title}</h4>
                
                <ul className="text-left mb-6 space-y-2">
                  {userType.benefits.map((benefit, benefitIndex) => (
                    <li key={benefitIndex} className="flex items-center text-gray-600">
                      <Check className={`h-4 w-4 ${colors.check} mr-2 flex-shrink-0`} />
                      {benefit}
                    </li>
                  ))}
                </ul>
                
                <Link
                  to={userType.route}
                  className={`block w-full ${colors.button} text-white py-3 px-4 rounded-lg font-medium transition-colors text-center`}
                >
                  {userType.buttonText}
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default UserTypesSection;