import { useEffect, useState } from "react";
import ContactSection from "@/components/ContactSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import SecuritySection from "@/components/SecuritySection";
import ProfessionalFooter from "@/components/ProfessionalFooter";

export default function Index() {
  const [currentGameSet, setCurrentGameSet] = useState(0);
  const totalSets = 3;

  // Auto-cycle through game sets
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentGameSet((prev) => (prev + 1) % totalSets);
    }, 4000); // Change every 4 seconds

    return () => clearInterval(interval);
  }, []);

  // Game images arrays for different sets
  const gameImageSets = [
    [
      "https://cdn.builder.io/api/v1/image/assets%2Fffae681dbcd7461980d77d5e3a05910d%2F5ce7e7d467824dcebcc499837461b494?format=webp&width=800", // Wild West
      "https://cdn.builder.io/api/v1/image/assets%2Fffae681dbcd7461980d77d5e3a05910d%2F676863d99148455dacaf996d3db1d0a0?format=webp&width=800", // Epic Summer
      "https://cdn.builder.io/api/v1/image/assets%2Fffae681dbcd7461980d77d5e3a05910d%2F13a6e4fce42646698daa68b432174178?format=webp&width=800", // Hexa Keno
      "https://cdn.builder.io/api/v1/image/assets%2Fffae681dbcd7461980d77d5e3a05910d%2F661bc7756f004db69fc598f36831189e?format=webp&width=800", // Life of Luxury
      "https://cdn.builder.io/api/v1/image/assets%2Fffae681dbcd7461980d77d5e3a05910d%2Faa734cc2458944989b9c9cc32f4e1b18?format=webp&width=800", // Diamond Riches
      "https://cdn.builder.io/api/v1/image/assets%2Fffae681dbcd7461980d77d5e3a05910d%2F89887fce12d142eea4e1771da7b6136f?format=webp&width=800", // Black & White Double Jackpot
      "https://cdn.builder.io/api/v1/image/assets%2Fffae681dbcd7461980d77d5e3a05910d%2F727012a48e1c47c9ac032772c4451ef6?format=webp&width=800", // Epic Vault
      "https://cdn.builder.io/api/v1/image/assets%2Fffae681dbcd7461980d77d5e3a05910d%2F5f37e2167a9c41a0abf500ba066bf403?format=webp&width=800", // Cash Zone
      "https://cdn.builder.io/api/v1/image/assets%2Fffae681dbcd7461980d77d5e3a05910d%2F6cc0f16176fc40afbe3e9a7e26425c92?format=webp&width=800", // 45 President
      "https://cdn.builder.io/api/v1/image/assets%2Fffae681dbcd7461980d77d5e3a05910d%2Fdc2a0e38768a4988b73111c0eaee865f?format=webp&width=800", // Glitz
    ],
    [
      "https://cdn.builder.io/api/v1/image/assets%2Fffae681dbcd7461980d77d5e3a05910d%2Fb9a923ad5ddc4aa69612fc10a5bc3708?format=webp&width=800", // Rainbow Riches
      "https://cdn.builder.io/api/v1/image/assets%2Fffae681dbcd7461980d77d5e3a05910d%2F87749a58099b47d4b58d98e36ac137b5?format=webp&width=800", // Hex Gems
      "https://cdn.builder.io/api/v1/image/assets%2Fffae681dbcd7461980d77d5e3a05910d%2F905a5792806442e7967b4eb9da10c3b1?format=webp&width=800", // Perfect Purple Jackpots
      "https://cdn.builder.io/api/v1/image/assets%2Fffae681dbcd7461980d77d5e3a05910d%2F7fbdf1ef675b4d2cb6c3966b923a8088?format=webp&width=800", // Cherry Valentine
      "https://cdn.builder.io/api/v1/image/assets%2Fffae681dbcd7461980d77d5e3a05910d%2Fb4a91b9365ea4a9ab274052cf0435447?format=webp&width=800", // Loteria Don
      "https://cdn.builder.io/api/v1/image/assets%2Fffae681dbcd7461980d77d5e3a05910d%2F4d71c28d1ee54af2bd441e737fbd7c7c?format=webp&width=800", // Super Stars
      "https://cdn.builder.io/api/v1/image/assets%2Fffae681dbcd7461980d77d5e3a05910d%2Ff78948bc73774d48bc8a1ce3563d4851?format=webp&width=800", // Crystal Clovers
      "https://cdn.builder.io/api/v1/image/assets%2Fffae681dbcd7461980d77d5e3a05910d%2F12c62a98147d4adb985b9e5576052350?format=webp&width=800", // Mega 10x Pay
      "https://cdn.builder.io/api/v1/image/assets%2Fffae681dbcd7461980d77d5e3a05910d%2Fb1ceda9e71c0423ab9b52bc2c19215a3?format=webp&width=800", // Wild Royale Gold
      "https://cdn.builder.io/api/v1/image/assets%2Fffae681dbcd7461980d77d5e3a05910d%2F5c254c1b16fe47509881a8cb559f7244?format=webp&width=800", // Bonus Hot 7s
    ],
    [
      "https://cdn.builder.io/api/v1/image/assets%2Fffae681dbcd7461980d77d5e3a05910d%2F1c778b67579e4f71b337b99f82eccf26?format=webp&width=800", // Lucky7
      "https://cdn.builder.io/api/v1/image/assets%2Fffae681dbcd7461980d77d5e3a05910d%2F0c3e521c4399407981e9bffde80d7d5c?format=webp&width=800", // Mega Money Machine
      "https://cdn.builder.io/api/v1/image/assets%2Fffae681dbcd7461980d77d5e3a05910d%2F81ec7c820a6d44efab022579e248fa0a?format=webp&width=800", // Spin Golden Wheel
      "https://cdn.builder.io/api/v1/image/assets%2Fffae681dbcd7461980d77d5e3a05910d%2Ff1d234b6cc9a4a14b426b5658fad01eb?format=webp&width=800", // Jackpot Inferno
      "https://cdn.builder.io/api/v1/image/assets%2Fffae681dbcd7461980d77d5e3a05910d%2F2674faeee4864afba9e2a050e9db6db0?format=webp&width=800", // Big Bass Bonanza
      "https://cdn.builder.io/api/v1/image/assets%2Fffae681dbcd7461980d77d5e3a05910d%2F39a8f83cd30d454d81c379174173c03b?format=webp&width=800", // Fruit Mary
      "https://cdn.builder.io/api/v1/image/assets%2Fffae681dbcd7461980d77d5e3a05910d%2F5e3a9d7429ca42359277b21f4acbec92?format=webp&width=800", // Megaball Deluxe
      "https://cdn.builder.io/api/v1/image/assets%2Fffae681dbcd7461980d77d5e3a05910d%2Fcd546073a1ae405495da998dc4b36f06?format=webp&width=800", // Buffalo Keno
      "https://cdn.builder.io/api/v1/image/assets%2Fffae681dbcd7461980d77d5e3a05910d%2Fbbb778eccb934b5cb9fdd1a865d140b6?format=webp&width=800", // Farm Life
      "https://cdn.builder.io/api/v1/image/assets%2Fffae681dbcd7461980d77d5e3a05910d%2F9250d67d363a49a6b4246920dd8db7f8?format=webp&width=800", // Cash Cow
    ],
  ];

  const badges = [
    ["HOT", "NEW", "VIP", "🔥", "HOT", "NEW", "VIP", "HOT", "���", "HOT"],
    ["NEW", "VIP", "HOT", "🔥", "HOT", "VIP", "NEW", "HOT", "🔥", "HOT"],
    ["🔥", "HOT", "VIP", "HOT", "NEW", "HOT", "🔥", "VIP", "HOT", "NEW"],
  ];

  const badgeColors = {
    HOT: "bg-orange-500",
    NEW: "bg-blue-500",
    VIP: "bg-purple-500",
    "🔥": "bg-red-500",
  };

  const nextSet = () => {
    setCurrentGameSet((prev) => (prev + 1) % totalSets);
  };

  const prevSet = () => {
    setCurrentGameSet((prev) => (prev - 1 + totalSets) % totalSets);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-violet-900 text-white">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        {/* Background Video */}
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover opacity-30"
          >
            <source
              src="https://videos.pexels.com/video-files/7608145/7608145-sd_960_540_25fps.mp4"
              type="video/mp4"
            />
          </video>
          <div className="absolute inset-0 bg-gradient-to-r from-purple-900/80 to-violet-900/80"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 container mx-auto px-4 py-20 min-h-screen flex items-center">
          <div className="max-w-4xl mx-auto text-center">
            {/* Logo/Brand - Using uploaded image */}
            <div className="mb-8 relative">
              <div className="relative inline-block">
                <img
                  src="https://cdn.builder.io/api/v1/image/assets%2Fffae681dbcd7461980d77d5e3a05910d%2F5f2c42bdf5254b2d8d995e0d58a8b626?format=webp&width=800"
                  alt="Clash Casino Games Logo"
                  className="h-32 md:h-40 lg:h-48 w-auto mx-auto drop-shadow-2xl"
                  style={{
                    filter:
                      "drop-shadow(0 0 20px rgba(255, 215, 0, 0.5)) drop-shadow(0 10px 30px rgba(0, 0, 0, 0.3))",
                  }}
                />
              </div>
            </div>

            {/* Catchy Quotes */}
            <div className="mb-12 space-y-6">
              <h2 className="text-2xl md:text-3xl text-yellow-300 font-bold leading-tight">
                "Where Legends Are Made"
              </h2>
              <p className="text-lg md:text-xl text-purple-200 max-w-3xl mx-auto leading-relaxed">
                Experience the ultimate rush with industry-leading security,
                certified fair gaming, and instant payouts. Your jackpot awaits
                at the most trusted online casino.
              </p>
              <div className="flex flex-wrap justify-center gap-4 text-sm">
                <div className="flex items-center gap-2 bg-blue-500/20 rounded-full px-4 py-2 border border-blue-400/30">
                  <span className="text-blue-400">🔒</span>
                  <span className="text-blue-300 font-medium">
                    Secure Gaming
                  </span>
                </div>
                <div className="flex items-center gap-2 bg-green-500/20 rounded-full px-4 py-2 border border-green-400/30">
                  <span className="text-green-400">🎲</span>
                  <span className="text-green-300 font-medium">Fair Play</span>
                </div>
                <div className="flex items-center gap-2 bg-purple-500/20 rounded-full px-4 py-2 border border-purple-400/30">
                  <span className="text-purple-400">⭐</span>
                  <span className="text-purple-300 font-medium">
                    5-Star Rated
                  </span>
                </div>
              </div>
            </div>

            {/* Call to Action */}
            <div className="space-y-6 mb-16">
              <div className="relative">
                <a
                  href="https://interface.clashcasino.xin/v1/user/register?code=1AZu1e"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center gap-3 whitespace-nowrap rounded-xl text-lg font-semibold ring-offset-background transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 px-10 py-4 h-auto bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black shadow-lg hover:shadow-xl transform hover:scale-[1.02] cursor-pointer border border-yellow-400/50 hover:border-yellow-300 relative overflow-hidden"
                >
                  <div className="flex items-center gap-2">
                    <svg
                      className="w-5 h-5 transition-transform group-hover:scale-110"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.707l-3-3a1 1 0 00-1.414 1.414L10.586 9H7a1 1 0 100 2h3.586l-1.293 1.293a1 1 0 101.414 1.414l3-3a1 1 0 000-1.414z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span>Get Started Now</span>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </a>
              </div>
              <div className="text-center space-y-2">
                <p className="text-sm text-purple-300">
                  🎁{" "}
                  <strong className="text-yellow-300">
                    $5,000 Welcome Bonus
                  </strong>{" "}
                  • 🎰 <strong className="text-yellow-300">500+ Games</strong> •
                  ⚡{" "}
                  <strong className="text-yellow-300">Instant Payouts</strong>
                </p>
                <p className="text-xs text-purple-400">
                  18+ • Play Responsibly • Terms & Conditions Apply
                </p>
              </div>
            </div>

            {/* Games Section */}
            <div className="mb-16">
              <h3 className="text-3xl md:text-4xl font-bold text-center mb-8 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                Enjoy Variety of games
              </h3>

              {/* Games Grid with Neon Frame - Animated Carousel */}
              <div className="relative max-w-6xl mx-auto">
                <div className="bg-gradient-to-br from-cyan-500/20 via-blue-600/20 to-purple-600/20 p-6 rounded-3xl border-2 border-cyan-400/50 shadow-2xl backdrop-blur-sm">
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/10 to-blue-500/10 rounded-3xl animate-pulse"></div>

                  <div className="relative overflow-hidden">
                    <div
                      className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 transition-all duration-700 ease-in-out"
                      style={{
                        transform: `translateX(${currentGameSet * -2}px)`,
                        opacity: 1,
                      }}
                      key={currentGameSet}
                    >
                      {gameImageSets[currentGameSet].map((imageSrc, index) => (
                        <div
                          key={`${currentGameSet}-${index}`}
                          className="relative rounded-lg shadow-lg transform transition-all duration-700 ease-in-out animate-fadeIn hover:scale-105 bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-600/30"
                          style={{
                            animationDelay: `${index * 0.1}s`,
                            aspectRatio: "1 / 1",
                          }}
                        >
                          <img
                            src={imageSrc}
                            alt={`Casino Game ${index + 1}`}
                            className="w-full h-full object-contain p-1 transition-transform duration-700"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/10 pointer-events-none"></div>
                          <div className="absolute top-1 left-1">
                            <div
                              className={`text-xs ${badgeColors[badges[currentGameSet][index]]} text-white px-2 py-1 rounded-full font-bold shadow-lg transition-all duration-500`}
                            >
                              {badges[currentGameSet][index]}
                            </div>
                          </div>

                          {/* Shimmer effect for extra animation */}
                          <div className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/10 to-transparent transform skew-x-12 pointer-events-none"></div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Navigation Arrows */}
                  <button
                    onClick={prevSet}
                    className="absolute left-2 top-1/2 -translate-y-1/2 bg-cyan-500/30 hover:bg-cyan-500/50 text-white p-2 rounded-full backdrop-blur-sm border border-cyan-400/30 transition-all duration-300 hover:scale-110"
                  >
                    ←
                  </button>
                  <button
                    onClick={nextSet}
                    className="absolute right-2 top-1/2 -translate-y-1/2 bg-cyan-500/30 hover:bg-cyan-500/50 text-white p-2 rounded-full backdrop-blur-sm border border-cyan-400/30 transition-all duration-300 hover:scale-110"
                  >
                    →
                  </button>
                </div>

                {/* Pagination Dots */}
                <div className="flex justify-center mt-6 gap-2">
                  {Array.from({ length: totalSets }).map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentGameSet(index)}
                      className={`w-3 h-3 rounded-full transition-all duration-300 ${
                        index === currentGameSet
                          ? "bg-cyan-400 scale-125"
                          : "bg-white/30 hover:bg-white/50"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Animated Elements */}
            <div className="absolute top-20 left-10 animate-bounce">
              <div className="text-6xl">💰</div>
            </div>
            <div className="absolute top-40 right-10 animate-pulse">
              <div className="text-4xl">✨</div>
            </div>
            <div className="absolute bottom-20 left-20 animate-spin">
              <div className="text-5xl">🎲</div>
            </div>
          </div>
        </div>
      </div>

      {/* Trust Indicators Section */}
      <div className="relative z-10 bg-black/50 backdrop-blur-sm py-8">
        <div className="container mx-auto px-4 text-center">
          <div className="flex flex-wrap justify-center items-center gap-8 text-yellow-400">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🔒</span>
              <span className="font-semibold">Secure Gaming</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">🏆</span>
              <span className="font-semibold">Award Winning</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">💯</span>
              <span className="font-semibold">100% Fair Play</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">🎁</span>
              <span className="font-semibold">Daily Bonuses</span>
            </div>
          </div>
        </div>
      </div>

      {/* Testimonials Section */}
      <TestimonialsSection />

      {/* Security Section */}
      <SecuritySection />

      {/* Contact Section */}
      <ContactSection />

      {/* Professional Footer */}
      <ProfessionalFooter />
    </div>
  );
}
