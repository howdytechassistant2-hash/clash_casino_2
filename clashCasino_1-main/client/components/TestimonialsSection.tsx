export default function TestimonialsSection() {
  const testimonials = [
    {
      name: "Alex M.",
      rating: 5,
      text: "Amazing casino! Fast payouts and excellent customer service. Been playing here for 6 months and love it!",
      badge: "VIP Player",
      country: "🇺🇸"
    },
    {
      name: "Sarah K.",
      rating: 5,
      text: "The bonuses are incredible and the games are fair. Won big on slots last week!",
      badge: "Gold Member",
      country: "🇨🇦"
    },
    {
      name: "Miguel R.",
      rating: 5,
      text: "Secure, professional, and tons of fun. The mobile app works perfectly!",
      badge: "Regular Player",
      country: "🇲🇽"
    },
    {
      name: "Emily L.",
      rating: 5,
      text: "Best online casino I've tried. Great variety of games and amazing support team.",
      badge: "Diamond VIP",
      country: "🇬🇧"
    }
  ];

  const stats = [
    { number: "50K+", label: "Active Players", icon: "👥" },
    { number: "98.5%", label: "Payout Rate", icon: "💰" },
    { number: "4.9/5", label: "Player Rating", icon: "⭐" },
    { number: "24/7", label: "Support", icon: "🛟" }
  ];

  return (
    <div className="bg-gradient-to-br from-black/50 to-purple-900/50 backdrop-blur-sm py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          
          {/* Section Header */}
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent mb-4">
              Trusted by Thousands of Players
            </h3>
            <p className="text-lg text-purple-200">
              Join our community of satisfied players worldwide
            </p>
          </div>

          {/* Stats Row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            {stats.map((stat, index) => (
              <div key={index} className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm rounded-xl p-4 border border-yellow-400/20 text-center">
                <div className="text-3xl mb-2">{stat.icon}</div>
                <div className="text-2xl font-bold text-yellow-300 mb-1">{stat.number}</div>
                <div className="text-sm text-purple-200">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Testimonials Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index} 
                className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm rounded-2xl p-6 border border-purple-400/30 hover:border-yellow-400/50 transition-all duration-300 hover:scale-105"
              >
                {/* Rating Stars */}
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-yellow-400 text-lg">⭐</span>
                  ))}
                </div>
                
                {/* Testimonial Text */}
                <p className="text-purple-100 mb-4 text-sm leading-relaxed">
                  "{testimonial.text}"
                </p>
                
                {/* User Info */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-black font-bold">
                      {testimonial.name.charAt(0)}
                    </div>
                    <div>
                      <div className="text-white font-semibold text-sm flex items-center gap-2">
                        {testimonial.name} {testimonial.country}
                      </div>
                      <div className="text-xs text-yellow-300">{testimonial.badge}</div>
                    </div>
                  </div>
                  <div className="text-xs text-purple-300">✓ Verified Player</div>
                </div>
              </div>
            ))}
          </div>

          {/* Trust Indicator */}
          <div className="text-center mt-8">
            <div className="inline-flex items-center gap-2 bg-green-500/20 border border-green-400/30 rounded-full px-6 py-3">
              <span className="text-lg">✅</span>
              <span className="text-sm font-semibold text-green-300">All reviews verified by independent third party</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
