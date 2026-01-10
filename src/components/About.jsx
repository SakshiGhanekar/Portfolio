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

{/* PARAGRAPH 1 – EDUCATION */}
<motion.p
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8, delay: 0.1 }}
  className="mt-6 text-xl md:text-2xl leading-relaxed text-gray-700 dark:text-gray-300 max-w-4xl"
>
  I completed my{" "}
  <span className="font-semibold text-indigo-600 dark:text-indigo-400">
    10th standard in 2020
  </span>{" "}
  and{" "}
  <span className="font-semibold text-indigo-600 dark:text-indigo-400">
    12th in 2022
  </span>{" "}
  from a <span className="font-semibold">science background</span>. In 2022, I began my engineering journey at{" "}
  <span className="font-semibold text-indigo-600 dark:text-indigo-400">
    D. Y. Patil College of Engineering, Ambi, Pune
  </span>, where I am currently pursuing{" "}
  <span className="font-semibold">B.Tech in Information Technology</span>.
</motion.p>

{/* PARAGRAPH 2 – HOBBIES & INTEREST */}
<motion.p
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8, delay: 0.2 }}
  className="mt-6 text-xl md:text-2xl leading-relaxed text-gray-700 dark:text-gray-300 max-w-4xl"
>
  My hobbies include <span className="font-semibold">photo editing</span>,{" "}
  <span className="font-semibold">video editing</span>, and{" "}
  <span className="font-semibold">running</span>. Over time, I developed a strong interest in{" "}
  <span className="font-semibold text-indigo-600 dark:text-indigo-400">
    coding
  </span>, where I enjoy{" "}
  <span className="font-semibold">facing challenges</span> and{" "}
  <span className="font-semibold">debugging problems smartly</span>.  
  I genuinely enjoy learning new things and continuously upgrading my skills.
</motion.p>

{/* PARAGRAPH 3 – PROFESSIONAL SUMMARY */}
<motion.p
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8, delay: 0.3 }}
  className="mt-6 text-xl md:text-2xl leading-relaxed text-gray-700 dark:text-gray-300 max-w-4xl"
>
  I am a{" "}
  <span className="font-semibold text-indigo-600 dark:text-indigo-400">
    dedicated and motivated fresher
  </span>{" "}
  with a strong interest in building{" "}
  <span className="font-semibold">
    meaningful and user-friendly digital experiences
  </span>. I believe in creating{" "}
  <span className="font-semibold">clean, efficient solutions</span> that provide{" "}
  <span className="font-semibold">real value</span> and a smooth user experience.
</motion.p>


      </div>
    </section>
  );
};

export default About;
