import { Code, Database, Layout, Server, Smartphone, Wrench } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      icon: <Code size={32} />,
      title: 'Frontend Development',
      skills: ['React', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS'],
    },
    {
      icon: <Server size={32} />,
      title: 'Backend Development',
      skills: ['Node.js', 'Express', 'REST APIs', 'Python', 'Java'],
    },
    {
      icon: <Database size={32} />,
      title: 'Databases',
      skills: ['PostgreSQL', 'MongoDB', 'MySQL', 'Supabase', 'Firebase'],
    },
    {
      icon: <Layout size={32} />,
      title: 'UI/UX Design',
      skills: ['Figma', 'Responsive Design', 'Wireframing', 'Prototyping'],
    },
    {
      icon: <Wrench size={32} />,
      title: 'Tools & Technologies',
      skills: ['Git', 'GitHub', 'VS Code', 'Docker', 'Linux', 'AWS'],
    },
    {
      icon: <Smartphone size={32} />,
      title: 'Mobile Development',
      skills: ['React Native', 'Flutter', 'Android', 'iOS'],
    },
  ];

  return (
    <section id="skills" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-4">
          Skills & Expertise
        </h2>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          A comprehensive set of technical skills and expertise across various domains of software development
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="bg-white rounded-lg p-6 shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-blue-100 text-blue-600 rounded-lg">
                  {category.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-800">
                  {category.title}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-white rounded-lg p-8 shadow-lg">
          <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            Proficiency Levels
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { name: 'React & JavaScript', level: 90 },
              { name: 'TypeScript', level: 85 },
              { name: 'Node.js & Express', level: 80 },
              { name: 'Database Management', level: 75 },
              { name: 'Python', level: 70 },
              { name: 'Mobile Development', level: 65 },
            ].map((skill, index) => (
              <div key={index}>
                <div className="flex justify-between mb-2">
                  <span className="text-gray-700 font-medium">{skill.name}</span>
                  <span className="text-blue-600 font-semibold">{skill.level}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className="bg-gradient-to-r from-blue-500 to-blue-600 h-3 rounded-full transition-all duration-1000"
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
