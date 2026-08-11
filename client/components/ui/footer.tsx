import { Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-gray-300 mb-2">
            © {new Date().getFullYear()} Meryem Güçlü. All rights reserved.
          </p>
          <p className="text-gray-400 flex items-center justify-center space-x-1">
            <span>Made with</span>
            <Heart size={16} className="text-primary" />
            <span>and lots of learning</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
