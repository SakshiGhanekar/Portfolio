import { motion } from "framer-motion";

const skillFade = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.5,
    },
  }),
};

const SkillChip = ({ skill, index }) => (
  <motion.span
    custom={index}
    initial="hidden"
    whileInView="visible"
    variants={skillFade}
    whileHover={{ y: -6, scale: 1.05 }}
    transition={{ type: "spring", stiffness: 300, damping: 15 }}
    className="
      group inline-flex items-center gap-3
      px-5 py-3 rounded-full cursor-pointer
      bg-white dark:bg-white/10
      border border-gray-300 dark:border-gray-600
      text-gray-800 dark:text-gray-200
      font-medium
      transition-all duration-300
      hover:bg-gradient-to-r hover:from-[#7c90ff] hover:to-[#E879F9]
      hover:text-white
      shadow-md hover:shadow-xl
    "
  >
    {skill}
    <span className="transition-transform duration-300 group-hover:translate-x-2">
      →
    </span>
  </motion.span>
);

const Skills = () => {
  return (
    <section
      id="skills"
      className="
        min-h-screen w-full flex items-center
        bg-gray-100
        dark:bg-gradient-to-br dark:from-[#020617] dark:via-[#020617] dark:to-[#0f172a]
        transition-colors duration-500
      "
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white"
        >
          Skills
        </motion.h2>

        {/* Skill Groups */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-10">

          {/* Programming Languages */}
          <div>
            <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-4">
              Programming Languages
            </h3>
            <div className="flex flex-wrap gap-4">
              {["JavaScript", "TypeScript", "C", "C++", "PHP"].map((skill, i) => (
                <SkillChip key={skill} skill={skill} index={i} />
              ))}
            </div>
          </div>

          {/* Frontend */}
          <div>
            <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-4">
              Frontend
            </h3>
            <div className="flex flex-wrap gap-4">
              {[
                "React.js",
                "HTML5",
                "CSS3",
                "Tailwind CSS",
                "Responsive Design",
              ].map((skill, i) => (
                <SkillChip key={skill} skill={skill} index={i} />
              ))}
            </div>
          </div>

          {/* Backend */}
          <div>
            <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-4">
              Backend
            </h3>
            <div className="flex flex-wrap gap-4">
              {["Node.js", "Express.js", "REST APIs"].map((skill, i) => (
                <SkillChip key={skill} skill={skill} index={i} />
              ))}
            </div>
          </div>

          {/* Database & Tools */}
          <div>
            <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-4">
              Database & Tools
            </h3>
            <div className="flex flex-wrap gap-4">
              {[
                "MySQL",
                "Git",
                "GitHub",
                "Postman",
                "VS Code",
                "Eclipse",
              ].map((skill, i) => (
                <SkillChip key={skill} skill={skill} index={i} />
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Skills;
