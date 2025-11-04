import React from 'react';

export function About() {
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">About TaskMaster</h1>
      
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=2000&q=80" 
          alt="Team collaboration" 
          className="w-full h-64 object-cover"
        />
        
        <div className="p-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Our Mission
          </h2>
          <p className="text-gray-600 mb-6">
            TaskMaster is dedicated to revolutionizing how teams work together. We believe in creating 
            tools that make task management intuitive, efficient, and enjoyable. Our platform helps 
            teams stay organized, track progress, and achieve their goals effectively.
          </p>

          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Why Choose TaskMaster?
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <Feature 
              title="Intuitive Design"
              description="Our user-friendly interface makes task management accessible to everyone on your team."
            />
            <Feature 
              title="Time Tracking"
              description="Built-in time tracking helps you understand where your team's time is spent."
            />
            <Feature 
              title="Custom Templates"
              description="Create and reuse task templates to standardize your workflows."
            />
            <Feature 
              title="Performance Insights"
              description="Get detailed analytics about team performance and project progress."
            />
          </div>

          <div className="border-t border-gray-200 pt-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              Our Values
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Value 
                title="Innovation"
                description="We constantly evolve our platform to meet modern workplace needs."
              />
              <Value 
                title="Reliability"
                description="Your data and workflow stability are our top priorities."
              />
              <Value 
                title="Collaboration"
                description="We believe in the power of teams working together seamlessly."
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Feature({ title, description }: { title: string; description: string }) {
  return (
    <div className="bg-gray-50 p-6 rounded-lg">
      <h3 className="text-lg font-semibold text-gray-800 mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
}

function Value({ title, description }: { title: string; description: string }) {
  return (
    <div className="text-center">
      <h3 className="text-lg font-semibold text-gray-800 mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
}