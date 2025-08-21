import { Link, useLocation } from "react-router-dom";

export default function Navigation() {
  const location = useLocation();

  const navItems = [
    { path: "/", label: "Home", icon: "🎰" },
    { path: "/rewards", label: "Rewards", icon: "🎁" },
  ];

  return (
    <nav className="fixed top-6 right-6 z-50 group">
      {/* Menu Icon */}
      <div className="bg-gradient-to-br from-yellow-500/20 to-orange-600/20 backdrop-blur-md border border-yellow-400/40 rounded-xl p-3 shadow-2xl hover:shadow-yellow-400/20 transition-all duration-300 cursor-pointer">
        <div className="flex flex-col gap-1">
          <div className="w-6 h-0.5 bg-yellow-400 rounded-full transition-all duration-300 group-hover:rotate-45 group-hover:translate-y-1.5"></div>
          <div className="w-6 h-0.5 bg-yellow-400 rounded-full transition-all duration-300 group-hover:opacity-0"></div>
          <div className="w-6 h-0.5 bg-yellow-400 rounded-full transition-all duration-300 group-hover:-rotate-45 group-hover:-translate-y-1.5"></div>
        </div>
      </div>

      {/* Dropdown Menu */}
      <div className="absolute top-full right-0 mt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
        <div className="bg-gradient-to-br from-black/90 to-purple-900/90 backdrop-blur-xl border border-yellow-400/30 rounded-xl shadow-2xl min-w-48 overflow-hidden">
          {/* Menu Header */}
          <div className="px-4 py-3 border-b border-yellow-400/20 bg-gradient-to-r from-yellow-500/10 to-orange-600/10">
            <h3 className="text-yellow-300 font-bold text-sm uppercase tracking-wider">Navigation</h3>
          </div>

          {/* Menu Items */}
          <div className="py-2">
            {navItems.map((item, index) => (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 transition-all duration-200 hover:bg-yellow-500/10 hover:border-r-2 hover:border-yellow-400 relative group/item ${
                  location.pathname === item.path
                    ? 'bg-yellow-500/20 border-r-2 border-yellow-400 text-yellow-200'
                    : 'text-white'
                }`}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <span className="text-xl transition-transform duration-200 group-hover/item:scale-110">
                  {item.icon}
                </span>
                <span className="font-medium">
                  {item.label}
                </span>

                {/* Active indicator */}
                {location.pathname === item.path && (
                  <div className="absolute right-2 w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></div>
                )}

                {/* Hover effect */}
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-yellow-400 to-orange-500 transform scale-y-0 group-hover/item:scale-y-100 transition-transform duration-200 origin-center"></div>
              </Link>
            ))}
          </div>

          {/* Menu Footer */}
          <div className="px-4 py-2 border-t border-yellow-400/20 bg-gradient-to-r from-purple-600/10 to-violet-600/10">
            <p className="text-xs text-purple-300 text-center">Clash Casino</p>
          </div>
        </div>
      </div>
    </nav>
  );
}
