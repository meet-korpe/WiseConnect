import React from 'react';
import { Search, Users, MessageCircle, Calendar, Briefcase, FileUp as FileUser } from 'lucide-react';

const FeaturesSection = () => {
  const features = [
    {
      icon: Search,
      title: 'Smart Alumni Search',
      description: 'Find alumni based on industry, company, skills, or interests using our intelligent search system.'
    },
    {
      icon: Users,
      title: 'Mentorship Programs',
      description: 'Connect with experienced alumni for guidance, career advice, and professional development.'
    },
    {
      icon: MessageCircle,
      title: 'Discussion Forums',
      description: 'Engage in topic-based discussions, share knowledge, and build lasting professional relationships.'
    },
    {
      icon: Calendar,
      title: 'Events & Meetups',
      description: 'Discover and participate in alumni events, webinars, and networking opportunities.'
    },
    {
      icon: Briefcase,
      title: 'Career Opportunities',
      description: 'Access exclusive job postings, internships, and career opportunities shared by alumni.'
    },
    {
      icon: FileUser,
      title: 'Resume Sharing',
      description: 'Share your resume with alumni and get valuable feedback to improve your career prospects.'
    }
  ];

  return (
    <section id="features" className="py-16 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 font-serif">
            Why Choose WiseConnect?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our platform offers comprehensive tools to facilitate meaningful connections between students and alumni.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <div className="mb-4">
                  <IconComponent className="h-10 w-10 text-gray-800" />
                </div>
                <h4 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h4>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;