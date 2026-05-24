import { FaGithub } from "react-icons/fa";
import { Link } from "react-router-dom";

export const Footer = () => {
  return (
    <footer className="mt-auto flex items-center justify-center gap-2 p-4 text-gray-400">
      <p>made by kaili (´◡`)</p>
      <Link className="bg-center" to="https://github.com/plopbloppy/ics4u-a5.git">
        <FaGithub />
      </Link>
    </footer>
  );
};
