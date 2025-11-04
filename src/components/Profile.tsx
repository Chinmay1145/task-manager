import React from 'react';
import { Mail, Phone, MapPin, Calendar } from 'lucide-react';

export function Profile() {
  const userProfile = {
    name: 'Chinmay Pingle',
    role: 'Senior Developer',
    email: 'chinmay@example.com',
    phone: '+91 7589 235 789',
    location: 'Mumbai, India',
    joinDate: '2023-01-15',
    skills: ['React', 'TypeScript', 'Node.js', 'Project Management'],
    bio: 'Experienced developer with a focus on web applications and team leadership.'
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="bg-indigo-600 h-32"></div>
        <div className="px-6 py-4 -mt-16">
          <div className="flex items-end">
            <div className="w-32 h-32 bg-white rounded-full border-4 border-white overflow-hidden">
              <div className="w-full h-full bg-indigo-100 flex items-center justify-center text-2xl font-bold text-indigo-600">
                {userProfile.name.split(' ').map(n => n[0]).join('')}
              </div>
            </div>
            <div className="ml-6 mb-4">
              <h1 className="text-2xl font-bold text-gray-900">{userProfile.name}</h1>
              <p className="text-gray-600">{userProfile.role}</p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Contact Information</h2>
              <div className="space-y-3">
                <div className="flex items-center text-gray-600">
                  <Mail className="w-4 h-4 mr-2" />
                  {userProfile.email}
                </div>
                <div className="flex items-center text-gray-600">
                  <Phone className="w-4 h-4 mr-2" />
                  {userProfile.phone}
                </div>
                <div className="flex items-center text-gray-600">
                  <MapPin className="w-4 h-4 mr-2" />
                  {userProfile.location}
                </div>
                <div className="flex items-center text-gray-600">
                  <Calendar className="w-4 h-4 mr-2" />
                  Joined {new Date(userProfile.joinDate).toLocaleDateString()}
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Skills</h2>
              <div className="flex flex-wrap gap-2">
                {userProfile.skills.map(skill => (
                  <span
                    key={skill}
                    className="px-3 py-1 bg-indigo-100 text-indigo-800 rounded-full text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">About</h2>
            <p className="text-gray-600">{userProfile.bio}</p>
          </div>
        </div>
      </div>
    </div>
  );
}