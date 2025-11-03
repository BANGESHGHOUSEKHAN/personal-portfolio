import { ExternalLink, Github } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: 'Employee Enrollment System',
      description:
        'A full-stack HR management system to simplify onboarding and employee tracking. Built with React, Node.js, Express, and MongoDB. Includes secure role-based authentication, employee data management, leave tracking, and salary modules. Designed reusable UI components and real-time dashboards, improving HR efficiency by 60%.',
      technologies: ['React', 'Node.js', 'PostgreSQL', 'Stripe'],
      github: 'https://github.com/BANGESHGHOUSEKHAN',
      // live: 'https://example.com',
      image: 'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      title: 'Full stack e-commerce website',
      description:
        'Developed a food-based shopping platform with JWT authentication, product management,and cart functionality. Built REST APIs using Express.js, integrated MongoDB for scalable storage, and optimized performance with efficient query handling. Enhanced user experience through dynamic filtering and responsive Tailwind UI.',
      technologies: ['React', 'Firebase', 'Tailwind CSS', 'TypeScript'],
      github: 'https://github.com/BANGESHGHOUSEKHAN',
      // live: 'https://example.com',
      image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      title: 'Automatic Traffic Controller using IoT & ML',
      description:
        'Researched intelligent traffic signal systems using Internet of Things (IoT) and Machine Learning (Support Vector Machine – SVM, Convolutional Neural Network – CNN, Long Short-Term Memory – LSTM) for real-time traffic optimization.',
      technologies: ['React', 'Weather API', 'Chart.js', 'CSS3'],
      github: 'https://github.com',
      live: 'https://example.com',
      image: 'https://images.pexels.com/photos/1118873/pexels-photo-1118873.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
   
  ];

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-4">
          Featured Projects
        </h2>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          A showcase of my recent work and personal projects demonstrating various technical skills and problem-solving abilities
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col"
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                />
              </div>

              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  {project.title}
                </h3>
                <p className="text-gray-600 mb-4 flex-1">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition-colors duration-300"
                  >
                    <Github size={18} />
                    Code
                  </a>
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-300"
                  >
                    <ExternalLink size={18} />
                    Live
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
