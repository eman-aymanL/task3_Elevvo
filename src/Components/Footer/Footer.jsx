import { FaFacebookF, FaLinkedinIn, FaGithub } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-neutral-800 text-white py-10">
      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex flex-col items-center md:items-start gap-2">
          <h3 className="font-bold text-lg">Contact Us</h3>
          <p>Email: elevvo.team@gmail.com</p>
        </div>
        <div className="flex gap-6 text-xl">
          <a target="_blank" href="https://www.facebook.com/profile.php?id=61577328042442" className="hover:text-amber-500"><FaFacebookF /></a>
          <a target="_blank" href="https://github.com/elevvopaths" className="hover:text-amber-500"><FaGithub /></a>
          <a target="_blank" href="https://www.linkedin.com/company/elevvopaths/" className="hover:text-amber-500"><FaLinkedinIn /></a>
        </div>
        <div className="text-center md:text-right text-gray-400">
          © 2025 TaskFlow. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
