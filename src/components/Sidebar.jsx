import { Home, Play, Heart, Clock, ThumbsUp, Download, Trash2, Settings, HelpCircle } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

export default function Sidebar() {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  const subscriptions = [
    { name: "Muse India", color: "bg-red-500" },
    { name: "Muse Asia", color: "bg-yellow-500" },
    { name: "The Lallantop", color: "bg-blue-500" },
    { name: "Unacademy", color: "bg-purple-500" },
    { name: "Aaj Tek", color: "bg-pink-500" },
    { name: "Testbook", color: "bg-green-500" },
    { name: "Zee News", color: "bg-orange-500" },
  ];

  return (
    <aside className="w-64 bg-gray-950 border-r border-gray-800 overflow-y-auto fixed left-0 top-16 h-[calc(100vh-64px)] hidden sm:block">
      {/* Main Section */}
      <div className="p-3 border-b border-gray-800">
        <Link
          to="/"
          className={`flex items-center gap-4 px-3 py-2 rounded-lg transition ${
            isActive("/")
              ? "bg-gray-800 text-white"
              : "text-gray-300 hover:bg-gray-800"
          }`}
        >
          <Home size={24} />
          <span className="font-medium">Home</span>
        </Link>

        <div className="flex items-center gap-4 px-3 py-2 rounded-lg text-gray-300 hover:bg-gray-800 transition cursor-pointer mt-2">
          <Play size={24} />
          <span className="font-medium">Shorts</span>
        </div>
      </div>

      {/* Subscriptions Section */}
      <div className="p-3 border-b border-gray-800">
        <h3 className="font-bold text-white text-sm mb-3 px-3">
          Subscriptions
        </h3>

        <div className="space-y-2">
          {subscriptions.map((sub, idx) => (
            <div
              key={idx}
              className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-300 hover:bg-gray-800 transition cursor-pointer"
            >
              <div className={`w-8 h-8 rounded-full ${sub.color}`}></div>
              <span className="text-sm">{sub.name}</span>
              <span className="ml-auto text-red-500 text-xs">●</span>
            </div>
          ))}
        </div>

        <div className="text-gray-400 hover:text-white text-sm px-3 py-2 cursor-pointer transition">
          Show more
        </div>
      </div>

      {/* You Section */}
      <div className="p-3 border-b border-gray-800">
        <h3 className="font-bold text-white text-sm mb-3 px-3">You</h3>

        <div className="space-y-1">
          <div className="flex items-center gap-4 px-3 py-2 rounded-lg text-gray-300 hover:bg-gray-800 transition cursor-pointer">
            <Clock size={20} />
            <span className="text-sm">History</span>
          </div>

          <div className="flex items-center gap-4 px-3 py-2 rounded-lg text-gray-300 hover:bg-gray-800 transition cursor-pointer">
            <Play size={20} />
            <span className="text-sm">Playlists</span>
          </div>

          <div className="flex items-center gap-4 px-3 py-2 rounded-lg text-gray-300 hover:bg-gray-800 transition cursor-pointer">
            <Clock size={20} />
            <span className="text-sm">Watch Later</span>
          </div>

          <div className="flex items-center gap-4 px-3 py-2 rounded-lg text-gray-300 hover:bg-gray-800 transition cursor-pointer">
            <ThumbsUp size={20} />
            <span className="text-sm">Liked videos</span>
          </div>

          <div className="flex items-center gap-4 px-3 py-2 rounded-lg text-gray-300 hover:bg-gray-800 transition cursor-pointer">
            <Play size={20} />
            <span className="text-sm">Your videos</span>
          </div>

          <div className="flex items-center gap-4 px-3 py-2 rounded-lg text-gray-300 hover:bg-gray-800 transition cursor-pointer">
            <Download size={20} />
            <span className="text-sm">Downloads</span>
          </div>
        </div>

        <div className="text-gray-400 hover:text-white text-sm px-3 py-2 cursor-pointer transition">
          Show more
        </div>
      </div>

      {/* Settings Section */}
      <div className="p-3">
        <div className="space-y-1">
          <div className="flex items-center gap-4 px-3 py-2 rounded-lg text-gray-300 hover:bg-gray-800 transition cursor-pointer">
            <Settings size={20} />
            <span className="text-sm">Settings</span>
          </div>

          <div className="flex items-center gap-4 px-3 py-2 rounded-lg text-gray-300 hover:bg-gray-800 transition cursor-pointer">
            <HelpCircle size={20} />
            <span className="text-sm">Help</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
