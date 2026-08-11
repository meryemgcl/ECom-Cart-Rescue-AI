import { Github, Linkedin, Instagram } from "lucide-react";

const Hero = () => {
  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pastel-white via-pastel-pink-light to-pastel-gray-light"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="mb-8">
          <div className="w-48 h-48 mx-auto mb-8 rounded-full bg-gradient-to-br from-primary to-pastel-pink shadow-2xl overflow-hidden border-4 border-white">
            <img
              src="/placeholder.svg"
              alt="Meryem Güçlü"
              className="w-full h-full object-cover"
            />
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-800 mb-4">
            Hi, I'm <span className="text-primary">Meryem Güçlü</span>
          </h1>

          <p className="text-xl sm:text-2xl text-gray-600 mb-8 font-medium">
            Aspiring Frontend Developer
          </p>

          <p className="text-lg text-gray-500 max-w-2xl mx-auto mb-12 leading-relaxed">
            Passionate about creating beautiful, user-friendly web experiences.
            Currently learning modern web technologies and building my skills in
            frontend development.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <button
              onClick={scrollToContact}
              className="bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-full font-medium transition-all duration-200 transform hover:scale-105 shadow-lg"
            >
              Get In Touch
            </button>

            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                const element = document.getElementById("projects");
                if (element) element.scrollIntoView({ behavior: "smooth" });
              }}
              className="border-2 border-primary text-primary hover:bg-primary hover:text-white px-8 py-4 rounded-full font-medium transition-all duration-200 transform hover:scale-105"
            >
              View My Work
            </a>
          </div>

          <div className="flex justify-center space-x-6">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-gray-600 hover:text-primary hover:shadow-lg transition-all duration-200 transform hover:scale-110"
            >
              <Github size={24} />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-gray-600 hover:text-primary hover:shadow-lg transition-all duration-200 transform hover:scale-110"
            >
              <Linkedin size={24} />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-gray-600 hover:text-primary hover:shadow-lg transition-all duration-200 transform hover:scale-110"
            >
              <Instagram size={24} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
