import { GraduationCap, Award, Book } from 'lucide-react';

const Education = () => {
  const education = [
    {
      degree: 'Bachelor of Technology (B.Tech)',
      field: 'Computer Science and Engineering',
      institution: 'Jain University',
      duration: '2022 - 2026',
      grade: 'CGPA: 8.1/10',
      description:
        'Focused on software engineering, data structures, algorithms, web development, and machine learning. Active participant in coding competitions and tech events.',
    },
    {
      degree: 'Higher Secondary Education',
      field: 'CBSE',
      institution: 'Penchal reddy high school',
      duration: '2020 - 2022',
      grade: 'Percentage: 76.5%',
      description:
      '“CBSE education promotes that CBSE helps students develop deep understanding and practical skills, not just memorize for exams.',
    },
  ];


  return (
    <section id="education" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-4">
          Education 
        </h2>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          My academic journey and professional certifications that have shaped my technical expertise
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {education.map((edu, index) => (
            <div
              key={index}
              className="bg-white rounded-lg p-6 shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <div className="flex items-start gap-4">
                <div className="p-3 bg-blue-100 rounded-lg">
                  <GraduationCap className="text-blue-600" size={32} />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-800 mb-1">
                    {edu.degree}
                  </h3>
                  <p className="text-lg text-blue-600 font-semibold mb-2">
                    {edu.field}
                  </p>
                  <p className="text-gray-600 font-medium mb-1">
                    {edu.institution}
                  </p>
                  <div className="flex flex-wrap gap-4 text-sm text-gray-500 mb-3">
                    <span>{edu.duration}</span>
                    <span className="font-semibold text-gray-700">{edu.grade}</span>
                  </div>
                  <p className="text-gray-600">{edu.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

    
      </div>
    </section>
  );
};

export default Education;
