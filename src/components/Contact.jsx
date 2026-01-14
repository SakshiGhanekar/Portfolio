import { motion, AnimatePresence } from "framer-motion";
import emailjs from "@emailjs/browser";
import { useRef, useState } from "react";

const Contact = () => {
  const formRef = useRef();
  const [showThankYou, setShowThankYou] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs.sendForm(
      "service_4uwggfr",
      "template_8urpsjk",
      formRef.current,
      "FVGpP8DRNbVXSY129"
    ).then(
      () => {
        formRef.current.reset();
        setShowThankYou(true);
      },
      () => alert("❌ Failed to send message")
    );
  };

  return (
    <>
      {/* CONTACT */}
      <section
        id="contact"
        className="
          min-h-screen w-full
          bg-gray-100 text-gray-800
          dark:bg-gradient-to-br dark:from-[#020617] dark:via-[#020617] dark:to-[#0f172a]
          dark:text-white
          flex items-center justify-center
          px-6 py-24
          transition-colors duration-500
        "
      >
        <div className="w-full max-w-4xl flex flex-col items-center">

          <motion.h2 className="text-4xl md:text-5xl font-bold text-center">
            Contact Me
          </motion.h2>

          <p className="mt-4 text-gray-600 dark:text-gray-300 text-center max-w-2xl">
            Feel free to reach out for opportunities, collaboration, or just a friendly conversation.
          </p>

          {/* FORM */}
          <motion.div
            className="
              mt-12 w-full max-w-xl
              bg-white dark:bg-white/5
              border border-gray-300 dark:border-white/10
              backdrop-blur-xl
              rounded-2xl p-8
            "
          >
            <form ref={formRef} onSubmit={sendEmail} className="space-y-5">
              <input
                name="from_name"
                placeholder="Your Name"
                required
                className="
                  w-full px-4 py-3 rounded-lg
                  bg-white dark:bg-black/40
                  text-gray-800 dark:text-white
                  border border-gray-300 dark:border-white/10
                  outline-none
                "
              />

              <input
                name="from_email"
                type="email"
                placeholder="Your Email"
                required
                className="
                  w-full px-4 py-3 rounded-lg
                  bg-white dark:bg-black/40
                  text-gray-800 dark:text-white
                  border border-gray-300 dark:border-white/10
                  outline-none
                "
              />

              <textarea
                name="message"
                rows="4"
                placeholder="Your Message"
                required
                className="
                  w-full px-4 py-3 rounded-lg
                  bg-white dark:bg-black/40
                  text-gray-800 dark:text-white
                  border border-gray-300 dark:border-white/10
                  outline-none
                "
              />

              <button
                type="submit"
                className="
                  w-full py-3 rounded-full
                  bg-gradient-to-r from-indigo-500 to-purple-500
                  text-white font-semibold
                "
              >
                Send Message
              </button>
            </form>

            {/* ✅ SOCIAL ICONS (ADDED) */}
            <div className="mt-8 flex justify-center gap-8">
              {/* EMAIL */}
              <a
                href="mailto:sakshighanekardev@gmail.com"
                aria-label="Email"
                className="hover:scale-110 transition-transform"
              >
                <img
                  src="/Emailemojis.png"
                  alt="Email"
                  className="w-8 h-8 object-contain"
                />
              </a>

              {/* GITHUB */}
              <a
                href="https://github.com/SakshiGhanekar"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="hover:scale-110 transition-transform"
              >
                <img
                  src="/GitHubemojis.png"
                  alt="GitHub"
                  className="w-8 h-8 object-contain"
                />
              </a>

              {/* LINKEDIN */}
              <a
                href="https://www.linkedin.com/in/sakshighanekar/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="hover:scale-110 transition-transform"
              >
                <img
                  src="/linkedinemoji.jpg"
                  alt="LinkedIn"
                  className="w-8 h-8 object-contain"
                />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* THANK YOU OVERLAY */}
      <AnimatePresence>
        {showThankYou && (
          <motion.div
            className="
              fixed inset-0 z-50
              bg-gray-100 dark:bg-gradient-to-br dark:from-[#020617] dark:to-[#0f172a]
              flex items-center justify-center
              transition-colors duration-500
            "
          >
            <div className="text-center px-6">
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white">
                Thank You ✨
              </h2>

              <p className="mt-4 text-gray-600 dark:text-gray-300">
                Thank you for your interest. I’ll get in touch very soon.
              </p>

              <button
                onClick={() => setShowThankYou(false)}
                className="mt-6 px-8 py-3 rounded-full bg-indigo-500 text-white"
              >
                Back to Contact
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Contact;





