import { User, Heart, Target } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">
          About Me
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-blue-100 rounded-lg">
                <User className="text-blue-600" size={24} />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Who I Am</h3>
                <p className="text-gray-600">
                  I'm a BTech student with a strong passion for software development and emerging technologies.
                  I love solving complex problems and building applications that make a difference.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-3 bg-blue-100 rounded-lg">
                <Heart className="text-blue-600" size={24} />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">What I Love</h3>
                <p className="text-gray-600">
                  I enjoy working on full-stack development, exploring new frameworks, and contributing to
                  open-source projects. Always eager to learn and adapt to new technologies.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-3 bg-blue-100 rounded-lg">
                <Target className="text-blue-600" size={24} />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">My Goals</h3>
                <p className="text-gray-600">
                  Aiming to become a skilled software engineer, work on innovative projects, and contribute
                  to meaningful technological advancements that solve real-world problems.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-gray-100 rounded-lg p-8">
            <h3 className="text-2xl font-bold text-gray-800 mb-6">Quick Facts</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center pb-3 border-b border-gray-300">
                <span className="text-gray-600 font-medium">Degree:</span>
                <span className="text-gray-800 font-semibold">B.Tech</span>
              </div>
              <div className="flex justify-between items-center pb-3 border-b border-gray-300">
                <span className="text-gray-600 font-medium">Specialization:</span>
                <span className="text-gray-800 font-semibold">Computer Science</span>
              </div>
              <div className="flex justify-between items-center pb-3 border-b border-gray-300">
                <span className="text-gray-600 font-medium">Location:</span>
                <span className="text-gray-800 font-semibold">India</span>
              </div>
              <div className="flex justify-between items-center pb-3 border-b border-gray-300">
                <span className="text-gray-600 font-medium">Experience:</span>
                <span className="text-gray-800 font-semibold">Projects & Internships</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600 font-medium">Languages:</span>
                <span className="text-gray-800 font-semibold">English, Hindi</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
