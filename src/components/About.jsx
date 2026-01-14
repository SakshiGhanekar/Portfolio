import { motion } from "framer-motion";

const About = () => {
  return (
    <section
      id="about"
      className="
        min-h-screen w-full flex items-center
        bg-gray-100
        dark:bg-gradient-to-br dark:from-[#0f172a] dark:via-[#020617] dark:to-[#020617]
        transition-colors duration-500
      "
    >
      <div className="max-w-6xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white"
        >
          About
        </motion.h2>

        {/* ABOUT HEADING */}

        {/* PARAGRAPH 1 – ABOUT ME */}
<motion.p
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8, delay: 0.1 }}
  className="mt-6 text-xl md:text-2xl leading-relaxed text-gray-700 dark:text-gray-300 max-w-4xl"
>
  I am a{" "}
  <span className="font-semibold text-indigo-600 dark:text-indigo-400">
    motivated and passionate fresher
  </span>{" "}
  with a strong interest in building{" "}
  <span className="font-semibold">
    modern, user-friendly digital experiences
  </span>.
  I enjoy working on real-world projects, learning new technologies, and
  continuously improving my development skills.
</motion.p>

{/* PARAGRAPH 2 – SKILLS & MINDSET */}
<motion.p
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8, delay: 0.2 }}
  className="mt-6 text-xl md:text-2xl leading-relaxed text-gray-700 dark:text-gray-300 max-w-4xl"
>
  I have a keen interest in{" "}
  <span className="font-semibold text-indigo-600 dark:text-indigo-400">
    coding, problem-solving, and debugging
  </span>,
  and I enjoy facing challenges that help me grow as a developer.
  I believe in writing{" "}
  <span className="font-semibold">
    clean, efficient, and scalable code
  </span>{" "}
  that delivers real value to users.
</motion.p>

{/* PARAGRAPH 3 – CREATIVITY & PROFESSIONAL APPROACH */}
<motion.p
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8, delay: 0.3 }}
  className="mt-6 text-xl md:text-2xl leading-relaxed text-gray-700 dark:text-gray-300 max-w-4xl"
>
  Along with development, I have creative interests such as{" "}
  <span className="font-semibold">photo editing</span> and{" "}
  <span className="font-semibold">video editing</span>, which help me build a
  strong sense of design and user experience.
  I am always eager to{" "}
  <span className="font-semibold text-indigo-600 dark:text-indigo-400">
    learn, adapt, and contribute positively
  </span>{" "}
  to a professional development environment.
</motion.p>



      </div>
    </section>
  );
};

export default About;
