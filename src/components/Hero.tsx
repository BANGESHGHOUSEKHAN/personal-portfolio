import { Github, Linkedin, Mail, Download } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-gray-100 pt-16">
      <div className="container mx-auto px-4 py-16">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-800 mb-4">
              Hi, I'm <span className="text-blue-600">Bangesh Ghouse Khan</span>
            </h1>
            <h2 className="text-2xl md:text-3xl text-gray-600 mb-6">
              BTech Student & Aspiring Developer
            </h2>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl">
              Passionate about technology and software development. Currently pursuing Bachelor of Technology
              with a focus on building innovative solutions and learning cutting-edge technologies.
            </p>

            <div className="flex flex-wrap gap-4 justify-center md:justify-start mb-8">
              <a
                href="#contact"
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-300"
              >
                Get In Touch
              </a>
              <a
  href="https://example.com/your-cv.pdf"
  target="_blank"
  rel="noopener noreferrer"
>
  <button className="px-6 py-3 border-2 border-blue-600 text-blue-600 rounded-lg hover:bg-blue-600 hover:text-white transition-colors duration-300 flex items-center gap-2">
    <Download size={20} />
    Download CV
  </button>
</a>
            </div>

            <div className="flex gap-4 justify-center md:justify-start">
              <a
                href="https://github.com/BANGESHGHOUSEKHAN"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-gray-800 text-white rounded-full hover:bg-gray-700 transition-colors duration-300"
              >
                <Github size={24} />
              </a>
              <a
                href="https://www.linkedin.com/in/bangeshghousekhan/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors duration-300"
              >
                <Linkedin size={24} />
              </a>
              <a
                href="mailto:ghousekhanbangesh@gmail.com"
                className="p-3 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors duration-300"
              >
                <Mail size={24} />
              </a>
            </div>
          </div>

          <div className="flex-1 flex justify-center">
            <div className="w-64 h-64 md:w-80 md:h-80 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center shadow-2xl">
              <div className="text-white text-6xl md:text-8xl font-bold"><img
                src="/Rajesh.jpg"
                alt="Rajesh"
                className="w-full h-full object-cover"
              /></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
