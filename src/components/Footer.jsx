import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-gray-900 via-slate-900 to-gray-900 dark:from-gray-950 dark:via-slate-950 dark:to-gray-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-5 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <Link to="/" className="text-3xl font-bold bg-gradient-to-r from-amber-400 to-orange-500 dark:from-amber-300 dark:to-orange-400 bg-clip-text text-transparent mb-6 block">
              Scrimmage
            </Link>
            <p className="text-gray-300 dark:text-gray-400 text-lg mb-6 leading-relaxed">
              Fractional CTO for social impact nonprofits. I help mission-driven organizations get
              <span className="text-yellow-400 dark:text-yellow-300 font-semibold"> real value from their technology investments</span>.
            </p>
            <div className="flex items-center space-x-4">
              <div className="bg-gradient-to-r from-slate-600 to-slate-500 dark:from-slate-700 dark:to-slate-600 w-12 h-12 rounded-full flex items-center justify-center text-xl">
                📧
              </div>
              <div>
                <div className="text-white font-semibold">Ready to talk technology?</div>
                <a href="https://cal.com/scrimmage-us/30min" target="_blank" rel="noopener noreferrer" className="text-yellow-400 dark:text-yellow-300 hover:text-yellow-300 dark:hover:text-yellow-200 transition-colors">
                  Schedule a call →
                </a>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-yellow-400 dark:text-yellow-300">Services</h3>
            <ul className="space-y-3 text-gray-300 dark:text-gray-400">
              <li><Link to="/services" className="hover:text-white transition-colors">Fractional CTO</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">Strategy Session</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">Ongoing Advisor</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-yellow-400 dark:text-yellow-300">Company</h3>
            <ul className="space-y-3 text-gray-300 dark:text-gray-400">
              <li><Link to="/about" className="hover:text-white transition-colors">About</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">Services</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-yellow-400 dark:text-yellow-300">Resources</h3>
            <ul className="space-y-3 text-gray-300 dark:text-gray-400">
              <li><a href="https://cal.com/scrimmage-us/30min" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Free Consultation</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-700 dark:border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-6 mb-4 md:mb-0">
              <p className="text-gray-400 dark:text-gray-500">
                &copy; 2026 Scrimmage. Built with{' '}
                <span className="text-red-400">♥</span>{' '}
                for social impact.
              </p>
            </div>

          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
