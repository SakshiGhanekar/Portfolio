import { motion } from "framer-motion";

const Landing = () => {
  return (
    <section
  id="home"
  className="
    relative min-h-screen w-full pt-36
    bg-gray-100
    dark:bg-gradient-to-br dark:from-[#191e32] dark:via-[#1d2b4e] dark:to-[#1a173c]
    transition-colors duration-500
  "
>
      <div className="relative w-full max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-12 md:gap-0 py-12 md:py-0">

        {/* LEFT IMAGE */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center md:justify-start items-center h-full md:pl-10 order-2 md:order-1"
        >
          <img
            src="/Sakshi-passport.png"
            alt="Sakshi Ghanekar"
            className="max-h-[50vh] md:max-h-[80vh] w-auto object-cover rounded-2xl shadow-xl border border-gray-300 dark:border-gray-500 bg-transparent"
          />
        </motion.div>

        {/* RIGHT TEXT */}
        <div className="flex flex-col justify-center items-center md:items-start md:pr-10 order-1 md:order-2 z-10">

          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            {/* BIG HI I'M */}
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white">
              Hi, I’m
            </h1>

            {/* NAME */}
            <h2 className="text-5xl md:text-6xl font-extrabold leading-tight mt-2 bg-gradient-to-r from-[#7c90ff] to-[#E879F9] bg-clip-text text-transparent">
              Sakshi Ghanekar
            </h2>

            {/* ROLE */}
            <p className="text-xl md:text-3xl text-gray-700 dark:text-gray-200 font-semibold mt-4">
              Full-Stack Developer
            </p>
          </div>

          {/* DESCRIPTION */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-center md:text-left mt-6 md:mt-8 max-w-lg"
          >
            <p className="text-lg md:text-3xl leading-relaxed text-gray-600 dark:text-gray-400">
              A Dedicated{" "}
              <span className="text-[#8B9DFF] font-semibold">
                Full-Stack Developer fresher
              </span>{" "}
              Focused on{" "}
              <span className="text-[#E879F9] font-semibold">Learning</span>,{" "}
              <span className="text-[#6a78c7] font-semibold">Creativity</span>,{" "}
              <span className="text-gray-900 dark:text-white">and</span>{" "}
              <span className="text-[#c35ad3] font-semibold">
                Continuous Improvement
              </span>.
            </p>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Landing;
