export default function ContactSection() {
  return (
    <div className="bg-black/50 backdrop-blur-sm py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">

          {/* Contact Header */}
          <div className="text-center mb-8">
            <h3 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent mb-4">
              Contact Us
            </h3>
            <p className="text-purple-200 text-lg">
              Get in touch with us for any questions or assistance
            </p>
          </div>

          {/* Contact Options */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* Facebook Contact */}
            <a
              href="https://facebook.com/clashcasino"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-br from-blue-600/20 to-blue-800/20 backdrop-blur-sm rounded-2xl p-6 border border-blue-400/30 hover:border-blue-400/50 transition-all duration-300 hover:scale-105 group"
            >
              <div className="flex items-center gap-4">
                <div className="text-4xl group-hover:scale-110 transition-transform">
                  📘
                </div>
                <div>
                  <h4 className="text-xl font-bold text-blue-300 mb-2">Facebook</h4>
                  <p className="text-purple-200">Follow us for updates and contact</p>
                  <p className="text-blue-400 font-semibold mt-1">@clashcasino</p>
                </div>
              </div>
            </a>

            {/* Email Contact */}
            <a
              href="mailto:support@clashcasino.com"
              className="bg-gradient-to-br from-green-600/20 to-emerald-800/20 backdrop-blur-sm rounded-2xl p-6 border border-green-400/30 hover:border-green-400/50 transition-all duration-300 hover:scale-105 group"
            >
              <div className="flex items-center gap-4">
                <div className="text-4xl group-hover:scale-110 transition-transform">
                  📧
                </div>
                <div>
                  <h4 className="text-xl font-bold text-green-300 mb-2">Email</h4>
                  <p className="text-purple-200">Send us your questions anytime</p>
                  <p className="text-green-400 font-semibold mt-1">support@clashcasino.com</p>
                </div>
              </div>
            </a>

          </div>

        </div>
      </div>
    </div>
  );
}
