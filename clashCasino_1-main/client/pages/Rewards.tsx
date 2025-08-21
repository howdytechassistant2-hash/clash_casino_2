import { Link } from "react-router-dom";
import ContactSection from "@/components/ContactSection";
import ProfessionalFooter from "@/components/ProfessionalFooter";

export default function Rewards() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-violet-900 text-white">
      {/* Hero Section with Background */}
      <div className="relative overflow-hidden">
        {/* Background Video */}
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover opacity-20"
          >
            <source src="https://videos.pexels.com/video-files/7608145/7608145-sd_960_540_25fps.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-r from-purple-900/90 to-violet-900/90"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 container mx-auto px-4 py-20">
          <div className="max-w-6xl mx-auto">

            {/* Logo Section */}
            <div className="text-center mb-12">
              <Link to="/" className="inline-block group">
                <img
                  src="https://cdn.builder.io/api/v1/image/assets%2Fffae681dbcd7461980d77d5e3a05910d%2F5f2c42bdf5254b2d8d995e0d58a8b626?format=webp&width=800"
                  alt="Clash Casino Games Logo - Back to Home"
                  className="h-24 md:h-28 lg:h-32 w-auto mx-auto drop-shadow-2xl transition-all duration-300 group-hover:scale-110 group-hover:drop-shadow-lg cursor-pointer"
                  style={{
                    filter: 'drop-shadow(0 0 15px rgba(255, 215, 0, 0.4)) drop-shadow(0 5px 20px rgba(0, 0, 0, 0.3))'
                  }}
                />
                <p className="text-sm text-yellow-300/80 mt-2 font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  ← Back to Home
                </p>
              </Link>
            </div>

            {/* Page Header */}
            <div className="text-center mb-16">
              <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent mb-4">
                Rewards & Bonuses
              </h1>
              <p className="text-xl text-purple-200">
                Unlock exclusive rewards and maximize your gaming experience
              </p>
            </div>

            {/* Daily Rewards & Bonuses Section */}
            <div className="mb-16">
              <h3 className="text-3xl md:text-4xl font-bold text-center mb-8 bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
                Daily Rewards & Bonuses
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                {/* Welcome Bonus */}
                <div className="bg-gradient-to-br from-yellow-500/20 to-orange-500/20 backdrop-blur-sm rounded-2xl p-6 border border-yellow-400/30 hover:border-yellow-400/50 transition-all duration-300">
                  <div className="text-3xl mb-3 text-center">🎁</div>
                  <h4 className="text-lg font-bold text-yellow-300 mb-2 text-center">Welcome Bonus</h4>
                  <div className="text-2xl font-bold text-white text-center mb-2">500%</div>
                  <p className="text-sm text-purple-200 text-center">Up to $5,000 bonus on first deposit</p>
                </div>

                {/* Daily Login */}
                <div className="bg-gradient-to-br from-purple-500/20 to-violet-500/20 backdrop-blur-sm rounded-2xl p-6 border border-purple-400/30 hover:border-purple-400/50 transition-all duration-300">
                  <div className="text-3xl mb-3 text-center">📅</div>
                  <h4 className="text-lg font-bold text-purple-300 mb-2 text-center">Daily Login</h4>
                  <div className="text-2xl font-bold text-white text-center mb-2">50</div>
                  <p className="text-sm text-purple-200 text-center">Free spins every day</p>
                </div>

                {/* Cashback */}
                <div className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 backdrop-blur-sm rounded-2xl p-6 border border-green-400/30 hover:border-green-400/50 transition-all duration-300">
                  <div className="text-3xl mb-3 text-center">💰</div>
                  <h4 className="text-lg font-bold text-green-300 mb-2 text-center">Weekly Cashback</h4>
                  <div className="text-2xl font-bold text-white text-center mb-2">15%</div>
                  <p className="text-sm text-purple-200 text-center">Get back on your losses</p>
                </div>

                {/* VIP Rewards */}
                <div className="bg-gradient-to-br from-pink-500/20 to-rose-500/20 backdrop-blur-sm rounded-2xl p-6 border border-pink-400/30 hover:border-pink-400/50 transition-all duration-300">
                  <div className="text-3xl mb-3 text-center">👑</div>
                  <h4 className="text-lg font-bold text-pink-300 mb-2 text-center">VIP Rewards</h4>
                  <div className="text-2xl font-bold text-white text-center mb-2">2X</div>
                  <p className="text-sm text-purple-200 text-center">Double comp points</p>
                </div>
              </div>
            </div>

            {/* This Week's Special Bonuses */}
            <div className="mb-16">
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-purple-300/20">
                <h4 className="text-xl font-bold text-center mb-6 text-yellow-300">🗓️ This Week's Special Bonuses</h4>
                <div className="grid grid-cols-2 md:grid-cols-7 gap-2">
                  {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((day, index) => (
                    <div key={day} className={`text-center p-3 rounded-lg ${index === new Date().getDay() - 1 ? 'bg-yellow-500/30 border border-yellow-400' : 'bg-white/5'}`}>
                      <div className="text-xs font-semibold text-purple-300 mb-1">{day.slice(0, 3)}</div>
                      <div className="text-lg">
                        {['🎰', '💎', '🍀', '⚡', '🎊', '🔥', '💫'][index]}
                      </div>
                      <div className="text-xs text-purple-200 mt-1">
                        {['Slot Bonus', 'VIP Day', 'Lucky Spins', 'Flash Bonus', 'Party Mode', 'Hot Deals', 'Mega Rewards'][index]}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Loyalty Program */}
            <div className="mb-16">
              <div className="bg-gradient-to-r from-purple-600/20 to-pink-600/20 backdrop-blur-sm rounded-2xl p-6 border border-purple-400/30">
                <div className="text-center">
                  <h4 className="text-xl font-bold text-purple-300 mb-4">🏆 Loyalty Program</h4>
                  <div className="flex justify-center items-center gap-4 mb-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-yellow-400">Level 5</div>
                      <div className="text-sm text-purple-200">Gold Status</div>
                    </div>
                    <div className="text-2xl">•</div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-yellow-400">2,450</div>
                      <div className="text-sm text-purple-200">Comp Points</div>
                    </div>
                  </div>
                  <div className="bg-gray-700 rounded-full h-3 mb-2">
                    <div className="bg-gradient-to-r from-yellow-400 to-orange-500 h-3 rounded-full" style={{width: '75%'}}></div>
                  </div>
                  <p className="text-sm text-purple-200">750 points until Diamond Level</p>
                </div>
              </div>
            </div>

            {/* Call to Action */}
            <div className="text-center">
              <div className="relative">
                <a
                  href="https://interface.clashcasino.xin/v1/user/register?code=1AZu1e"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center gap-3 whitespace-nowrap rounded-xl text-lg font-semibold ring-offset-background transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 px-10 py-4 h-auto bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white shadow-lg hover:shadow-xl transform hover:scale-[1.02] cursor-pointer border border-purple-500/50 hover:border-purple-400 relative overflow-hidden"
                >
                  <div className="flex items-center gap-2">
                    <svg className="w-5 h-5 transition-transform group-hover:scale-110" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    <span>Claim Rewards</span>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </a>
              </div>
              <p className="text-sm text-purple-300 mt-4">
                🎁 Up to <strong className="text-yellow-300">$5,000 Welcome Bonus</strong> • 💰 <strong className="text-yellow-300">15% Weekly Cashback</strong>
              </p>
            </div>

          </div>
        </div>
      </div>

      {/* Contact Section */}
      <ContactSection />

      {/* Professional Footer */}
      <ProfessionalFooter />
    </div>
  );
}
