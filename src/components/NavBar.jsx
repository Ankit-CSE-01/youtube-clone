import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Search, Upload, Bell, User, Menu } from "lucide-react";

export default function Navbar() {
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (searchTerm) {
      navigate(`/search/${searchTerm}`);
      setSearchTerm("");
    }
  };

  return (
    <nav className="flex justify-between items-center px-4 py-3 bg-gray-950 sticky top-0 z-50 border-b border-gray-800">
      {/* Left Section - Logo & Menu */}
      <div className="flex items-center gap-4 min-w-max">
        <button className="p-2 hover:bg-gray-800 rounded-full transition">
          <Menu size={24} className="text-white" />
        </button>
        
        <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition">
          <div className="bg-red-600 p-1 rounded-sm">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="white"
              className="w-6 h-6"
            >
              <path d="M19.615 15.472c-1.105-.583-1.905-1.986-1.905-3.472s.8-2.889 1.905-3.472M4 12c0 1.486.8 2.889 1.905 3.472M4 12c0-1.486.8-2.889 1.905-3.472M2.5 12c0 2.21 1.119 4.147 2.796 5.245M2.5 12c0-2.21 1.119-4.147 2.796-5.245" stroke="white" strokeWidth="2" fill="none" />
              <path d="M12 4v16m0-16c-2.21 0-4.147 1.119-5.245 2.796M12 4c2.21 0 4.147 1.119 5.245 2.796" stroke="white" strokeWidth="2" fill="none" />
            </svg>
          </div>
          <span className="text-white font-bold text-xl hidden sm:block">YouTube</span>
        </Link>
      </div>

      {/* Center Section - Search Bar */}
      <form
        onSubmit={handleSubmit}
        className="hidden md:flex items-center flex-1 max-w-md mx-8"
      >
        <div className="flex items-center w-full bg-gray-800 border border-gray-700 rounded-full px-4 focus-within:border-gray-600">
          <input
            className="bg-transparent border-none outline-none w-full text-white placeholder-gray-400 py-2"
            placeholder="Search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button 
            type="submit" 
            className="p-2 hover:bg-gray-700 rounded-full transition text-gray-400"
          >
            <Search size={20} />
          </button>
        </div>
      </form>

      {/* Mobile Search Icon */}
      <button className="md:hidden p-2 hover:bg-gray-800 rounded-full transition text-white">
        <Search size={24} />
      </button>

      {/* Right Section - Icons */}
      <div className="flex items-center gap-2">
        <button className="p-2 hover:bg-gray-800 rounded-full transition text-white" title="Upload">
          <Upload size={24} />
        </button>
        
        <button className="p-2 hover:bg-gray-800 rounded-full transition text-white relative" title="Notifications">
          <Bell size={24} />
          <span className="absolute top-1 right-1 bg-red-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
            3
          </span>
        </button>

        <button className="p-2 hover:bg-gray-800 rounded-full transition text-white flex items-center justify-center" title="Account">
          <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
            <User size={18} />
          </div>
        </button>
      </div>
    </nav>
  );
}


Navbar.jsx