import { BookOpen, Heart, Target } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-gray-800 mb-4">
            About Me
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-lg text-gray-600 leading-relaxed">
              Hello! I'm Meryem, a passionate and ambitious beginner in the
              world of web development. I'm currently pursuing my studies in
              computer science while dedicating my free time to learning modern
              web technologies.
            </p>

            <p className="text-lg text-gray-600 leading-relaxed">
              My journey into programming started with curiosity about how
              websites work, and it has grown into a deep passion for creating
              beautiful, functional, and user-friendly web experiences. I love
              the process of turning ideas into reality through code.
            </p>

            <p className="text-lg text-gray-600 leading-relaxed">
              When I'm not coding, you can find me exploring design trends,
              learning about UI/UX principles, or working on personal projects
              that challenge me to grow as a developer.
            </p>
          </div>

          <div className="space-y-6">
            <div className="bg-pastel-pink-light p-6 rounded-2xl shadow-sm">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white mr-4">
                  <BookOpen size={24} />
                </div>
                <h3 className="font-display text-xl font-semibold text-gray-800">
                  Education
                </h3>
              </div>
              <p className="text-gray-600">
                Currently studying Computer Science, focusing on web development
                and software engineering principles.
              </p>
            </div>

            <div className="bg-pastel-gray-light p-6 rounded-2xl shadow-sm">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white mr-4">
                  <Heart size={24} />
                </div>
                <h3 className="font-display text-xl font-semibold text-gray-800">
                  Interests
                </h3>
              </div>
              <p className="text-gray-600">
                Web Development, UI/UX Design, Frontend Technologies, and
                creating beautiful digital experiences.
              </p>
            </div>

            <div className="bg-pastel-white p-6 rounded-2xl shadow-sm border border-pastel-gray">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white mr-4">
                  <Target size={24} />
                </div>
                <h3 className="font-display text-xl font-semibold text-gray-800">
                  Goals
                </h3>
              </div>
              <p className="text-gray-600">
                To become a skilled frontend developer and contribute to
                meaningful projects that make a positive impact.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
