import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-700 via-slate-800 to-slate-900 dark:from-slate-900 dark:via-gray-900 dark:to-black">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10 dark:bg-black/30"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 drop-shadow-lg">
              Get the technology leadership
              <span className="block text-amber-400">your mission deserves</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-4xl mx-auto mb-12 drop-shadow-md">
              I help social impact nonprofits get real value from their tech investments
              without wasting another year on tools that don't deliver.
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
              <Link to="/services" className="btn-secondary transform hover:scale-105 transition-transform">
                View Services
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Benefits Section */}
      <div className="bg-white dark:bg-gray-900 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              What You Get
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              Real results for organizations doing real work
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-8 rounded-2xl transform hover:scale-105 transition-transform">
              <div className="w-10 h-10 rounded-lg bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center mb-4">
                <span className="text-amber-600 dark:text-amber-400 font-bold text-lg">$</span>
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">Actual ROI From Your SaaS</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Stop paying for Salesforce, HubSpot, and a dozen other tools you're barely using. Get the value you were promised.
              </p>
            </div>

            <div className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-8 rounded-2xl transform hover:scale-105 transition-transform">
              <div className="w-10 h-10 rounded-lg bg-teal-100 dark:bg-teal-900/30 flex items-center justify-center mb-4">
                <span className="text-teal-600 dark:text-teal-400 font-bold text-lg">%</span>
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">Tech Leadership Without Full-Time Cost</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Get a CTO-level partner guiding your technology decisions at a fraction of a full-time hire.
              </p>
            </div>

            <div className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-8 rounded-2xl transform hover:scale-105 transition-transform">
              <div className="w-10 h-10 rounded-lg bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center mb-4">
                <span className="text-purple-600 dark:text-purple-400 font-bold text-lg">#</span>
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">Data & Reporting for Funders</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Clean impact data and automated reporting so you can show funders exactly what their investment accomplished.
              </p>
            </div>

            <div className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-8 rounded-2xl transform hover:scale-105 transition-transform">
              <div className="w-10 h-10 rounded-lg bg-rose-100 dark:bg-rose-900/30 flex items-center justify-center mb-4">
                <span className="text-rose-600 dark:text-rose-400 font-bold text-lg">&</span>
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">A Strategy Your Board Gets</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Clear, jargon-free technology roadmaps that make sense to your board, your team, and your funders.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Problem Section */}
      <div className="bg-slate-800 dark:bg-slate-950 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Technology Leadership That Moves Your Mission Forward
          </h2>
          <div className="space-y-6 text-lg text-slate-300">
            <p>
              You invested in the tools. You sat through the demos. You signed the contracts.
              And now? Half your team is still using spreadsheets, your data lives in five
              different places, and nobody can pull a report without calling that one person
              who "knows how the system works."
            </p>
            <p>
              Sound familiar? That's <span className="text-amber-400 font-semibold">technical buyer's remorse</span> - and
              it's the most common problem I see in social impact nonprofits. You don't need
              more software. You need someone who can make the software you already have actually work for you.
            </p>
          </div>
        </div>
      </div>

      {/* What is a Fractional CTO */}
      <div className="bg-white dark:bg-gray-900 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              What is a Fractional CTO?
            </h2>
          </div>
          <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-8 text-gray-700 dark:text-gray-300 space-y-4">
            <p className="text-lg">
              A Fractional CTO is a part-time technology executive who provides the strategic leadership
              of a full-time Chief Technology Officer - without the $200K+ salary.
            </p>
            <p className="text-lg">
              For nonprofits in the $5-15M range, you've likely outgrown "the person on staff who's good
              with computers" but you're not ready for a full-time technology executive. That gap is
              exactly where I work.
            </p>
            <p className="text-lg">
              I become your technology partner - someone who understands both the mission-driven world
              you operate in and the technical landscape you're navigating. I translate between your
              program team and your vendors, between your board and your IT needs, between where you
              are now and where you need to be.
            </p>
          </div>
        </div>
      </div>

      {/* Service Tiers Preview */}
      <div className="bg-slate-100 dark:bg-slate-800 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              How We Can Work Together
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl p-8 transform hover:scale-105 transition-transform">
              <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Half-Day Strategy Session</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                A deep dive into your current tech stack. Four hours of focused work with a week of prep,
                delivering a clear punch list and roadmap.
              </p>
              <Link to="/services" className="text-amber-600 dark:text-amber-400 font-semibold hover:text-amber-500">
                Learn More →
              </Link>
            </div>

            <div className="bg-white dark:bg-slate-900 border-2 border-amber-400 dark:border-amber-500 rounded-2xl p-8 transform hover:scale-105 transition-transform">
              <div className="text-sm font-semibold text-amber-600 dark:text-amber-400 mb-2">Most Popular</div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Fractional CTO</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Ongoing technology leadership - roughly 10 hours per week of strategic guidance,
                vendor management, and hands-on problem solving.
              </p>
              <Link to="/services" className="text-amber-600 dark:text-amber-400 font-semibold hover:text-amber-500">
                Learn More →
              </Link>
            </div>

            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl p-8 transform hover:scale-105 transition-transform">
              <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Ongoing Advisor</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Post-engagement support with biweekly sprint planning, unlimited email access,
                and SOPs to keep your team on track.
              </p>
              <Link to="/services" className="text-amber-600 dark:text-amber-400 font-semibold hover:text-amber-500">
                Learn More →
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Why I Care */}
      <div className="bg-white dark:bg-gray-900 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Why I Care About This Work
            </h2>
          </div>
          <div className="bg-slate-800 dark:bg-slate-950 rounded-2xl p-8 text-slate-200">
            <p className="text-lg mb-4">
              After 20+ years writing production code - from government research labs to startup pivots
              to mobile apps in the App Store - I kept seeing the same thing: organizations doing
              incredible work, held back by technology that wasn't serving them.
            </p>
            <p className="text-lg mb-4">
              The nonprofits I've worked with don't need bleeding-edge tech. They need someone who
              listens, understands their mission, and makes the tools they already have work together.
              Someone who can talk to the board and the vendor in the same afternoon.
            </p>
            <p className="text-lg">
              That's what I do. I'm Dave, and I bring a conversational, collaborative approach to
              technology leadership. I'm direct but friendly, and I believe the best tech decisions
              come from understanding the <em>why</em> before touching the <em>how</em>.
            </p>
          </div>
        </div>
      </div>

      {/* Let's Get Started - 3 Steps */}
      <div className="bg-slate-100 dark:bg-slate-800 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Let's Get Started
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              Three steps to technology that actually serves your mission
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl p-8 text-center">
              <div className="w-12 h-12 rounded-full bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center mx-auto mb-4">
                <span className="text-amber-600 dark:text-amber-400 font-bold text-xl">1</span>
              </div>
              <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Chat</h3>
              <p className="text-gray-600 dark:text-gray-400">
                We hop on a 30-minute call. You tell me what's frustrating you about your technology.
                I listen and ask questions. No sales pitch.
              </p>
            </div>
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl p-8 text-center">
              <div className="w-12 h-12 rounded-full bg-teal-100 dark:bg-teal-900/30 flex items-center justify-center mx-auto mb-4">
                <span className="text-teal-600 dark:text-teal-400 font-bold text-xl">2</span>
              </div>
              <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Strategy</h3>
              <p className="text-gray-600 dark:text-gray-400">
                I dig into your current stack, talk to your team, and build a clear roadmap
                with priorities your board will understand.
              </p>
            </div>
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl p-8 text-center">
              <div className="w-12 h-12 rounded-full bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center mx-auto mb-4">
                <span className="text-purple-600 dark:text-purple-400 font-bold text-xl">3</span>
              </div>
              <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Technology Transformation</h3>
              <p className="text-gray-600 dark:text-gray-400">
                We execute the plan together - fixing what's broken, connecting what's disconnected,
                and building what's missing.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* What Does a Fractional CTO Do */}
      <div className="bg-white dark:bg-gray-900 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              What Does a Fractional CTO Do?
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              For nonprofits, it looks like this:
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              { title: "Technology Strategy", desc: "Align your tech investments with your strategic plan and mission goals" },
              { title: "System Audits", desc: "Figure out what you're paying for, what you're actually using, and where the gaps are" },
              { title: "Vendor Management", desc: "Be the technical voice in vendor conversations so you stop getting oversold" },
              { title: "Data & Reporting", desc: "Connect your systems so impact data flows to funders without manual work" },
              { title: "Team Processes", desc: "Build simple, sustainable workflows your staff will actually follow" },
              { title: "Board Communication", desc: "Translate technology decisions into language your board can evaluate and support" },
            ].map((item, i) => (
              <div key={i} className="flex items-start bg-gray-50 dark:bg-gray-800 rounded-lg p-6">
                <span className="text-amber-500 dark:text-amber-400 mr-3 mt-1 text-lg font-bold">→</span>
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-white mb-1">{item.title}</h3>
                  <p className="text-gray-600 dark:text-gray-300">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* How to Know if You Need a Fractional CTO */}
      <div className="bg-gray-50 dark:bg-gray-800 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              How to Know if You Need a Fractional CTO
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              If any of these sound familiar, we should talk.
            </p>
          </div>

          <div className="space-y-4">
            {[
              "You're the ED or COO and you've become the unofficial IT person",
              "Your Salesforce instance is sitting there barely used after a six-figure investment",
              "Grant reporting involves copying data between three different systems by hand",
              "You have five SaaS tools that don't talk to each other",
              "Your board keeps asking about 'digital transformation' and nobody knows where to start",
              "You've been burned by a vendor or consultant who overpromised and underdelivered",
              "Your team dreads the technology they're supposed to use every day",
              "You know your data could tell a better impact story but you can't get it out of your systems",
            ].map((item, i) => (
              <div key={i} className="flex items-start bg-white dark:bg-gray-700 rounded-lg p-5 shadow-sm">
                <span className="text-amber-500 dark:text-amber-400 mr-3 mt-0.5 font-bold">✓</span>
                <p className="text-gray-700 dark:text-gray-300">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Footer */}
      <div className="bg-slate-900 dark:bg-gray-950 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Get The Technology Expertise Your Mission Needs
          </h2>
          <p className="text-xl text-slate-400 mb-8">
            Let's talk about what's not working and how to fix it. No sales pitch, just a conversation.
          </p>
          <a
            href="https://cal.com/scrimmage-us/30min"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-accent transform hover:scale-105 transition-transform inline-block"
          >
            Schedule a Call
          </a>
        </div>
      </div>
    </div>
  );
};

export default Home;
