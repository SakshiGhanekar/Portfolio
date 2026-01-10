import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

/* ================= IMAGES ================= */
const projectImages = {
  SweetShelf: [
    "/Sweet shop1.png",
    "/Sweet shop2 (2).png",
    "/Sweet shop3 (2).png",
    "/Sweet shop4 (2).png",
    "/Sweet shop5.png",
  ],
  "Plan Wanderly": [
    "/PlanWanderly 1.png",
    "/Planwanderly2.png",
    "/Planwanderly3.png",
    "/Planwanderly4.png",
  ],
  Licensify: [
    "/Licensify 1.png",
    "/Licensify 2.png",
    "/Licensify 3.png",
    "/Licensify 4.png",
    "/Licensify 5.png",
  ],
};

/* ================= PROJECT DATA ================= */
const projects = [
  {
    title: "SweetShelf",
    description:
      "Premium sweet shop platform with modern UI and smooth experience.",
    live: "https://sweet-shelf.vercel.app/",
  },
  {
    title: "Plan Wanderly",
    description:
      "Smart travel planning platform that generates personalized itineraries.",
    live: "https://planwanderly.vercel.app/",
  },
  {
    title: "Licensify",
    description:
      "Enterprise license marketplace to sell unused software subscriptions.",
    live: "https://licensify.vercel.app/",
  },
];

export default function Projects() {
  const [openProject, setOpenProject] = useState(null);
  const [imgIndex, setImgIndex] = useState(0);

  const images = openProject ? projectImages[openProject] : [];

  const nextImg = () =>
    setImgIndex((prev) => (prev + 1) % images.length);

  const prevImg = () =>
    setImgIndex((prev) =>
      prev === 0 ? images.length - 1 : prev - 1
    );

  return (
    <section
      id="projects"
      className="min-h-screen bg-gray-100 dark:bg-[#020617] text-gray-900 dark:text-white py-20 transition-colors duration-500"
    >
      <div className="max-w-7xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white"
        >
          Projects
        </motion.h2>

        {/* PROJECT CARDS */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15 }}
              whileHover={{ y: -8 }}
              className="bg-white dark:bg-white/10 rounded-2xl overflow-hidden border border-gray-300 dark:border-gray-600"
            >
              {/* ✅ FIXED IMAGE */}
              <div className="relative h-48 w-full overflow-hidden">
                <img
                  src={projectImages[project.title]?.[0]}
                  alt={project.title}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>

              <div className="p-6">
                <h3 className="text-xl font-semibold dark:text-white">
                  {project.title}
                </h3>

                <p className="mt-2 text-gray-600 dark:text-gray-300 text-sm">
                  {project.description}
                </p>

                <button
                  onClick={() => {
                    setOpenProject(project.title);
                    setImgIndex(0);
                  }}
                  className="mt-4 text-[#7c90ff] font-semibold flex items-center gap-1 hover:gap-2 transition-all"
                >
                  View Project →
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ================= POPUP MODAL ================= */}
      <AnimatePresence>
        {openProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur flex items-center justify-center px-4"
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="relative bg-white dark:bg-[#020617] rounded-2xl max-w-3xl w-full p-6"
            >
              {/* CLOSE */}
              <button
                onClick={() => setOpenProject(null)}
                className="absolute top-3 right-3 bg-black text-white w-9 h-9 rounded-full flex items-center justify-center"
              >
                ✕
              </button>

              {/* SLIDER */}
              <div className="relative overflow-hidden rounded-xl">
                <motion.img
                  key={imgIndex}
                  src={images[imgIndex]}
                  initial={{ x: 80, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: -80, opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="w-full h-64 object-cover"
                />

                <div className="absolute inset-0 flex justify-between items-center px-4">
                  <button
                    onClick={prevImg}
                    className="bg-black/40 text-white px-3 py-1 rounded-full"
                  >
                    ‹
                  </button>
                  <button
                    onClick={nextImg}
                    className="bg-black/40 text-white px-3 py-1 rounded-full"
                  >
                    ›
                  </button>
                </div>
              </div>

              {/* INFO */}
              <div className="mt-6">
                <h3 className="text-2xl font-bold dark:text-white">
                  {openProject}
                </h3>

                <a
                  href={projects.find(p => p.title === openProject)?.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-4 px-6 py-3 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 text-white font-semibold"
                >
                  Visit Live Site →
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

