import {
  Code,
  Database,
  GitBranch,
  Palette,
  Globe,
  Smartphone,
} from "lucide-react";

const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend Development",
      icon: <Code size={24} />,
      skills: [
        { name: "HTML", level: 85 },
        { name: "CSS", level: 80 },
        { name: "JavaScript", level: 70 },
        { name: "React", level: 60 },
      ],
    },
    {
      title: "Programming Languages",
      icon: <Database size={24} />,
      skills: [
        { name: "Python", level: 75 },
        { name: "C#", level: 65 },
        { name: "Java", level: 55 },
      ],
    },
    {
      title: "Tools & Technologies",
      icon: <GitBranch size={24} />,
      skills: [
        { name: "Git", level: 70 },
        { name: "VS Code", level: 90 },
        { name: "Figma", level: 65 },
      ],
    },
  ];

  const additionalSkills = [
    { icon: <Palette size={20} />, name: "UI/UX Design" },
    { icon: <Globe size={20} />, name: "Responsive Design" },
    { icon: <Smartphone size={20} />, name: "Mobile-First Development" },
  ];

  return (
    <section id="skills" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-gray-800 mb-4">
            My Skills
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full mb-4"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Here are the technologies and tools I'm currently working with and
            continuously improving.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="bg-pastel-gray-light p-6 rounded-2xl shadow-sm"
            >
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white mr-4">
                  {category.icon}
                </div>
                <h3 className="font-display text-xl font-semibold text-gray-800">
                  {category.title}
                </h3>
              </div>

              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium text-gray-700">
                        {skill.name}
                      </span>
                      <span className="text-sm text-gray-500">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-primary to-pastel-pink h-2 rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="bg-pastel-pink-light p-8 rounded-2xl">
          <h3 className="font-display text-2xl font-semibold text-gray-800 text-center mb-8">
            Additional Interests & Learning Areas
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {additionalSkills.map((skill, index) => (
              <div
                key={index}
                className="flex items-center space-x-3 bg-white p-4 rounded-xl shadow-sm"
              >
                <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white">
                  {skill.icon}
                </div>
                <span className="font-medium text-gray-700">{skill.name}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-600 italic">
            "The beautiful thing about learning is that no one can take it away
            from you." - B.B. King
          </p>
        </div>
      </div>
    </section>
  );
};

export default Skills;
