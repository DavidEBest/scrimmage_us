import { Link } from 'react-router-dom';

const Services = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-700 via-slate-800 to-slate-900 dark:from-slate-900 dark:via-gray-900 dark:to-black">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10 dark:bg-black/30"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 drop-shadow-lg">
              Fractional CTO Services
              <span className="block text-amber-400 text-3xl md:text-4xl mt-2">for Social Impact Nonprofits</span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto drop-shadow-md">
              Technology leadership that fits your budget and serves your mission
            </p>
          </div>
        </div>
      </div>

      {/* Tier 1: Fractional CTO Leadership */}
      <div className="bg-white dark:bg-gray-900 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-800 dark:bg-slate-950 rounded-2xl p-8 md:p-12 text-white border border-amber-500/30">
            <div className="flex flex-wrap items-center gap-4 mb-6">
              <span className="bg-amber-400 text-gray-900 px-4 py-1 rounded-full text-sm font-bold">Most Popular</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Fractional CTO Leadership Package</h2>
            <p className="text-xl text-slate-300 mb-8 max-w-3xl">
              Ongoing technology leadership for your organization - roughly 10 hours per week of strategic
              guidance, hands-on problem solving, and the kind of tech oversight that keeps everything moving.
            </p>

            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div>
                <h3 className="text-xl font-bold mb-4">What's Included</h3>
                <ul className="space-y-3">
                  {[
                    "Translate your organizational vision into a technology strategy",
                    "Manage vendor relationships and contract negotiations",
                    "Hire, onboard, and manage technical staff or contractors",
                    "Build KPI dashboards and reporting for your board and funders",
                    "Audit and optimize your current tech stack",
                    "Lead system integrations and data migrations",
                    "Create SOPs and documentation your team can follow",
                  ].map((item, i) => (
                    <li key={i} className="flex items-start">
                      <span className="text-amber-400 mr-2">→</span>
                      <span className="text-slate-300">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6">
                <h3 className="text-xl font-bold mb-4">This Service is a Good Fit If...</h3>
                <ul className="space-y-3">
                  {[
                    "You're a $2-10M nonprofit without a full-time CTO",
                    "You've invested in SaaS tools that aren't delivering value",
                    "Your ED or COO is spending too much time on tech decisions",
                    "You need to modernize but don't know where to start",
                    "You're growing and your current tech can't keep up",
                  ].map((item, i) => (
                    <li key={i} className="flex items-start">
                      <span className="text-amber-400 mr-2">✓</span>
                      <span className="text-slate-300">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <a
              href="https://cal.com/scrimmage-us/30min"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-amber-400 hover:bg-amber-500 text-gray-900 font-semibold py-3 px-8 rounded-lg transition-colors duration-200 transform hover:scale-105"
            >
              Schedule a Call to Discuss
            </a>
          </div>
        </div>
      </div>

      {/* Tier 2: Half-Day Strategy Session */}
      <div className="bg-gray-50 dark:bg-gray-800 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-700 dark:bg-slate-900 rounded-2xl p-8 md:p-12 text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Half-Day Consultative Strategy Session</h2>
            <p className="text-xl text-slate-300 mb-8 max-w-3xl">
              A focused deep dive into your current technology landscape. I spend a week preparing,
              then we do a 4-hour working session together. You walk away with clarity.
            </p>

            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div>
                <h3 className="text-xl font-bold mb-4">How It Works</h3>
                <ul className="space-y-3">
                  {[
                    "7 days of prep: I review your tools, contracts, and current setup",
                    "4-hour working session with your leadership team",
                    "Current state audit: what you have, what you're using, what you're wasting",
                    "Prioritized punch list of quick wins and long-term improvements",
                    "Technology roadmap aligned to your strategic plan",
                    "Written summary with actionable next steps",
                  ].map((item, i) => (
                    <li key={i} className="flex items-start">
                      <span className="text-amber-400 mr-2">→</span>
                      <span className="text-slate-300">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6">
                <h3 className="text-xl font-bold mb-4">This Service is a Good Fit If...</h3>
                <ul className="space-y-3">
                  {[
                    "You want a technology assessment before committing to ongoing engagement",
                    "Your board is asking for a technology strategy and you need expert input",
                    "You're considering a major technology investment and want a second opinion",
                    "You need a clear roadmap to bring to your next board meeting",
                  ].map((item, i) => (
                    <li key={i} className="flex items-start">
                      <span className="text-amber-400 mr-2">✓</span>
                      <span className="text-slate-300">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <a
              href="https://cal.com/scrimmage-us/30min"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-amber-400 hover:bg-amber-500 text-gray-900 font-semibold py-3 px-8 rounded-lg transition-colors duration-200 transform hover:scale-105"
            >
              Book a Strategy Session
            </a>
          </div>
        </div>
      </div>

      {/* Tier 3: Ongoing Advisor */}
      <div className="bg-white dark:bg-gray-900 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-teal-800 dark:bg-teal-950 rounded-2xl p-8 md:p-12 text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Fractional CTO Advisor</h2>
            <p className="text-xl text-teal-200 mb-8 max-w-3xl">
              For organizations that have completed an engagement and want to maintain momentum.
              Lightweight, ongoing support to keep your technology on track.
            </p>

            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div>
                <h3 className="text-xl font-bold mb-4">What's Included</h3>
                <ul className="space-y-3">
                  {[
                    "Biweekly sprint planning and check-in calls",
                    "Unlimited email support for technology questions",
                    "Quarterly technology review and roadmap update",
                    "Vendor relationship oversight",
                    "SOPs and process documentation maintenance",
                    "Priority access for urgent technology issues",
                  ].map((item, i) => (
                    <li key={i} className="flex items-start">
                      <span className="text-amber-400 mr-2">→</span>
                      <span className="text-teal-200">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6">
                <h3 className="text-xl font-bold mb-4">This Service is a Good Fit If...</h3>
                <ul className="space-y-3">
                  {[
                    "You've completed a Fractional CTO engagement and want to maintain progress",
                    "Your technology is in good shape but you want ongoing strategic guidance",
                    "You need a technical sounding board for decisions as they come up",
                    "You want to ensure your team stays on track with processes we've established",
                  ].map((item, i) => (
                    <li key={i} className="flex items-start">
                      <span className="text-amber-400 mr-2">✓</span>
                      <span className="text-teal-200">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <a
              href="https://cal.com/scrimmage-us/30min"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-amber-400 hover:bg-amber-500 text-gray-900 font-semibold py-3 px-8 rounded-lg transition-colors duration-200 transform hover:scale-105"
            >
              Let's Talk About Ongoing Support
            </a>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="bg-gray-50 dark:bg-gray-800 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-8">
            <div className="bg-white dark:bg-gray-700 rounded-lg p-6 shadow-sm">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                What makes you different from IT consultants?
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Most IT consultants focus on infrastructure - servers, networks, security patches. I focus on
                strategy and outcomes. How does your technology serve your mission? Are you getting value from
                your investments? Do your systems talk to each other? I work at the intersection of technology
                and organizational goals, not in the server room.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-700 rounded-lg p-6 shadow-sm">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                Do you replace our existing IT support?
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                No. I complement your existing IT. Your IT team or managed service provider handles the
                day-to-day (password resets, hardware, network issues). I handle the strategic layer - making
                sure the right systems are in place and working together to serve your mission.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-700 rounded-lg p-6 shadow-sm">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                How long does a typical engagement last?
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Most Fractional CTO engagements run 6-12 months - enough time to assess, plan, and implement
                meaningful change. Some organizations transition to the Advisor tier after that. The Half-Day
                Strategy Session is a one-time engagement, though many organizations use it as a starting
                point before committing to ongoing work.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-700 rounded-lg p-6 shadow-sm">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                What if we're not sure which service we need?
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                That's exactly what the initial call is for. We'll talk through your situation and I'll
                recommend the right fit. No pressure, no upsell. Sometimes the answer is "you don't need
                me right now" and I'm comfortable saying that.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-slate-900 dark:bg-gray-950 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Get Your Technology Working For Your Mission?
          </h2>
          <p className="text-xl text-slate-400 mb-8">
            Let's have a conversation about where you are and where you want to be.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://cal.com/scrimmage-us/30min"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary transform hover:scale-105 transition-transform"
            >
              Schedule a Call
            </a>
            <Link to="/contact" className="btn-secondary transform hover:scale-105 transition-transform">
              Send a Message
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;
