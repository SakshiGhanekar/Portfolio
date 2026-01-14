import { motion } from "framer-motion";

/* ================= ANIMATION VARIANTS ================= */

// Section container (stagger effect)
const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

// Section title animation
const titleVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

// Skill group animation
const groupVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

// Skill chip animation
const chipVariants = {
  hidden: {
    opacity: 0,
    scale: 0.85,
    filter: "blur(6px)",
  },
  visible: {
    opacity: 1,
    scale: 1,
    filter: "blur(0px)",
    transition: {
      type: "spring",
      stiffness: 260,
      damping: 18,
    },
  },
};

/* ================= SKILL CHIP ================= */

const SkillChip = ({ skill }) => (
  <motion.span
    variants={chipVariants}
    whileHover={{
      y: -8,
      scale: 1.08,
      boxShadow: "0 20px 40px rgba(124,144,255,0.35)",
    }}
    className="
      group inline-flex items-center gap-3
      px-6 py-3 rounded-full cursor-pointer
      bg-white dark:bg-white/10
      border border-gray-300 dark:border-gray-600
      text-gray-800 dark:text-gray-200
      font-medium
      transition-all duration-300
      hover:bg-gradient-to-r hover:from-[#7c90ff] hover:to-[#E879F9]
      hover:text-white
    "
  >
    {skill}
    <span className="transition-transform duration-300 group-hover:translate-x-2">
      →
    </span>
  </motion.span>
);

/* ================= MAIN COMPONENT ================= */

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
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="max-w-6xl mx-auto px-6"
      >
        {/* Heading */}
        <motion.h2
          variants={titleVariants}
          className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white"
        >
          Skills
        </motion.h2>

        {/* Skill Groups */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-12">

          {/* Programming Languages */}
          <motion.div variants={groupVariants}>
            <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-4">
              Programming Languages
            </h3>
            <div className="flex flex-wrap gap-4">
              {["JavaScript", "TypeScript", "C", "C++", "PHP"].map((skill) => (
                <SkillChip key={skill} skill={skill} />
              ))}
            </div>
          </motion.div>

          {/* Frontend */}
          <motion.div variants={groupVariants}>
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
              ].map((skill) => (
                <SkillChip key={skill} skill={skill} />
              ))}
            </div>
          </motion.div>

          {/* Backend */}
          <motion.div variants={groupVariants}>
            <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-4">
              Backend
            </h3>
            <div className="flex flex-wrap gap-4">
              {["Node.js", "Express.js", "REST APIs"].map((skill) => (
                <SkillChip key={skill} skill={skill} />
              ))}
            </div>
          </motion.div>

          {/* Database & Tools */}
          <motion.div variants={groupVariants}>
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
              ].map((skill) => (
                <SkillChip key={skill} skill={skill} />
              ))}
            </div>
          </motion.div>

        </div>
      </motion.div>
    </section>
  );
};

export default Skills;

