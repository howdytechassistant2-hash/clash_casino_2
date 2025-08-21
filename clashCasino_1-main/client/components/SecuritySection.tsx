export default function SecuritySection() {
  const securityFeatures = [
    {
      icon: "🔐",
      title: "Secure Gaming",
      description: "Advanced encryption protects all your personal and financial data.",
      color: "from-blue-500/20 to-cyan-500/20",
      borderColor: "border-blue-400/30"
    },
    {
      icon: "🎲",
      title: "Fair Gaming",
      description: "All games use Random Number Generators for fair and random outcomes.",
      color: "from-green-500/20 to-emerald-500/20",
      borderColor: "border-green-400/30"
    },
    {
      icon: "💳",
      title: "Secure Payments",
      description: "Multiple secure payment methods with instant deposits and fast withdrawals.",
      color: "from-purple-500/20 to-violet-500/20",
      borderColor: "border-purple-400/30"
    },
    {
      icon: "🛡️",
      title: "Player Protection",
      description: "Comprehensive security measures to ensure safe and enjoyable gaming.",
      color: "from-orange-500/20 to-red-500/20",
      borderColor: "border-orange-400/30"
    }
  ];

  return (
    <div className="bg-gradient-to-br from-gray-900/50 to-black/50 backdrop-blur-sm py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">

          {/* Section Header */}
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-4">
              Safe & Fair Gaming
            </h3>
            <p className="text-lg text-purple-200 max-w-3xl mx-auto">
              We employ security measures and maintain standards of fairness to ensure your gaming experience is safe, secure, and enjoyable.
            </p>
          </div>

          {/* Security Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {securityFeatures.map((feature, index) => (
              <div
                key={index}
                className={`bg-gradient-to-br ${feature.color} backdrop-blur-sm rounded-2xl p-6 border ${feature.borderColor} hover:scale-105 transition-all duration-300`}
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h4 className="text-xl font-bold text-white mb-3">{feature.title}</h4>
                <p className="text-purple-200 text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>

          {/* Responsible Gaming */}
          <div className="bg-gradient-to-r from-yellow-500/10 to-orange-500/10 backdrop-blur-sm rounded-2xl p-6 border border-yellow-400/30 text-center">
            <h4 className="text-xl font-bold text-yellow-300 mb-4">🎯 Responsible Gaming</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <div className="text-2xl mb-2">🔞</div>
                <div className="text-sm font-semibold text-white mb-1">Age Verification</div>
                <div className="text-xs text-purple-200">18+ only policy</div>
              </div>
              <div>
                <div className="text-2xl mb-2">⏰</div>
                <div className="text-sm font-semibold text-white mb-1">Time Limits</div>
                <div className="text-xs text-purple-200">Set gaming time limits</div>
              </div>
              <div>
                <div className="text-2xl mb-2">🎮</div>
                <div className="text-sm font-semibold text-white mb-1">Gaming Tools</div>
                <div className="text-xs text-purple-200">Responsible gaming options</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
