const Footer = () => {
  return (
    <footer className="bg-[#020617] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-6">
        <p className="text-center text-sm text-gray-400">
          © {new Date().getFullYear()} Sakshi Ghanekar. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
