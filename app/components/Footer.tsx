const Footer = () => {
  return (
    <footer className="relative text-sm text-zinc-500 dark:text-zinc-400 text-center py-8">
      {/* Gradient top border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-sky-500/40 to-transparent" />
      <p>
        Crafted with precision using{" "}
        <span className="font-semibold text-zinc-700 dark:text-zinc-300">Next.js</span>{" "}
        &amp;{" "}
        <span className="font-semibold text-zinc-700 dark:text-zinc-300">Tailwind CSS</span>{" "}
        by Russell Ly
      </p>
    </footer>
  );
};

export default Footer;
