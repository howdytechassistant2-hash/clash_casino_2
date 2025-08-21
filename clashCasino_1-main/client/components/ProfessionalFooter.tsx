export default function ProfessionalFooter() {
  return (
    <footer className="bg-gradient-to-br from-gray-900 via-black to-purple-900 text-white">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">

          {/* Company Info */}
          <div className="text-center md:text-left">
            <h5 className="text-lg font-bold text-yellow-300 mb-4">Clash Casino</h5>
            <p className="text-sm text-purple-200 mb-6">
              Premier online casino offering world-class gaming experiences with exciting games and great rewards.
            </p>
          </div>

          {/* Contact Us */}
          <div className="text-center md:text-right">
            <h5 className="text-lg font-bold text-yellow-300 mb-4">Contact Us</h5>
            <div className="flex justify-center md:justify-end gap-6">
              <a
                href="https://facebook.com/clashcasino"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors"
              >
                <div className="text-2xl">📘</div>
                <span className="text-sm">Facebook</span>
              </a>
              <a
                href="mailto:support@clashcasino.com"
                className="flex items-center gap-2 text-green-400 hover:text-green-300 transition-colors"
              >
                <div className="text-2xl">📧</div>
                <span className="text-sm">Email</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-purple-400/20 pt-6">
          <div className="text-center">
            <div className="text-sm text-purple-300 mb-2">
              © 2024 Clash Casino. All rights reserved.
            </div>
            <div className="text-xs text-purple-400">
              🔞 18+ Only • Play Responsibly
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
