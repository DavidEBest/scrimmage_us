import { Link } from 'react-router-dom';

const About = () => {
  const caseStudies = [
    {
      title: "Ethnosh Dayton",
      client: "Local Nonprofit Organizing International Restaurant Meals",
      type: "Website Rebuild",
      tech: ["Wix", "Integrated Ticketing"],
      description: "Rebuilt web presence from scratch after COVID to restart a thriving community around locally owned international restaurant experiences.",
      challenge: "Rebuild web presence from scratch after COVID to restart thriving community with easy ticket purchasing",
      solution: "Story-focused website with beautiful restaurant features and integrated ticket purchasing system for seamless user experience",
      results: ["Meals consistently sell out", "Incredibly easy ticket purchasing for the community", "Successfully restarted post-COVID operations"],
      timeline: "Live website in around 2 weeks",
      gradient: "from-teal-700 to-teal-800",
      links: [
        { type: "Website", url: "https://www.ethnoshdayton.org/" }
      ]
    },
    {
      title: "Fearless Change Mobile App",
      client: "Published Authors with Established Book Series",
      type: "React Native App",
      tech: ["React Native", "iOS/Android Deployment"],
      description: "Transformed a physical card deck with whimsical design into a mobile-friendly experience while maintaining the authors' unique visual style.",
      challenge: "Transform physical card deck and whimsical design into mobile-friendly experience that works across device sizes",
      solution: "React Native app with responsive design that maintained the authors' unique visual style across all device sizes",
      results: ["Authors gave extremely positive feedback", "Physical card design was updated based on approved mobile interface", "Successful cross-platform deployment"],
      timeline: "Couple months to first release",
      gradient: "from-slate-700 to-slate-800",
      links: [
        { type: "App Store", url: "https://apps.apple.com/il/app/fearless-change/id6451222986" },
        { type: "Google Play", url: "https://play.google.com/store/apps/details?id=com.fearlesschange&hl=en_US&pli=1" }
      ]
    },
    {
      title: "The Cancer Cards",
      client: "Kickstarter Creator with Physical Card Deck",
      type: "React Native App",
      tech: ["React Native", "Cross-platform Deployment"],
      description: "Created more than just digitized cards - built an engaging mobile experience with notes, grouping, favoriting, and sharing features.",
      challenge: "Create more than just digitized cards - build engaging mobile experience that takes advantage of device capabilities",
      solution: "Mobile app with notes, grouping, favoriting, and sharing features that leverage mobile device capabilities beyond static cards",
      results: ["Included as free download for Kickstarter supporters", "Most successful internationally due to easy access vs shipping physical decks", "Leveraged similar flow from previous app for faster development"],
      timeline: "Accelerated development using proven patterns",
      gradient: "from-purple-800 to-purple-900",
      links: [
        { type: "App Store", url: "https://apps.apple.com/us/app/the-cancer-cards/id6478838548" },
        { type: "Google Play", url: "https://play.google.com/store/apps/details?id=com.cancercards" }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-700 via-slate-800 to-slate-900 dark:from-slate-900 dark:via-gray-900 dark:to-black">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10 dark:bg-black/30"></div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 drop-shadow-lg">
            Most social impact nonprofits struggle with getting value from their tech investments
          </h1>
          <p className="text-xl text-slate-300 drop-shadow-md">
            It doesn't have to be that way. With the right technology leadership,
            your tools can actually serve your mission instead of getting in the way.
          </p>
        </div>
      </div>

      {/* The Fractional CTO for Social Impact Nonprofits */}
      <div className="bg-white dark:bg-gray-900 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
                The Fractional CTO for Social Impact Nonprofits
              </h2>
              <div className="space-y-4 text-gray-700 dark:text-gray-300 text-lg">
                <p>
                  I'm Dave. I've spent 20+ years writing production code in everything from government
                  research labs to startup pivots to mobile apps you can download from the App Store right now.
                </p>
                <p>
                  But the work that lights me up? Helping mission-driven organizations stop fighting
                  their technology and start using it. I've seen too many nonprofits pour money into
                  tools they were told would "change everything" - and then watch those tools collect dust
                  because nobody thought about implementation, training, or how the pieces fit together.
                </p>
                <p>
                  I bring an approachable, collaborative style. I'm conversational but direct. I ask a
                  lot of questions because I need to understand your <em>why</em> before I touch the <em>how</em>.
                  And I believe the best technology decisions come from listening to the people doing the work.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Common Problems → Real Outcomes
              </h3>
              <div className="space-y-4">
                <div className="bg-slate-800 dark:bg-slate-950 rounded-2xl p-6 text-white">
                  <div className="text-sm font-semibold text-rose-400 mb-1">Problem</div>
                  <p className="mb-3">"We invested $80K in Salesforce and nobody uses it"</p>
                  <div className="text-sm font-semibold text-teal-400 mb-1">Outcome</div>
                  <p className="text-slate-300">Streamlined CRM with automated workflows your team actually follows, generating clean reports for every funder meeting</p>
                </div>
                <div className="bg-slate-800 dark:bg-slate-950 rounded-2xl p-6 text-white">
                  <div className="text-sm font-semibold text-rose-400 mb-1">Problem</div>
                  <p className="mb-3">"Grant reporting takes us two weeks of manual data gathering"</p>
                  <div className="text-sm font-semibold text-teal-400 mb-1">Outcome</div>
                  <p className="text-slate-300">Connected data systems that auto-generate impact reports, cutting reporting time from weeks to hours</p>
                </div>
                <div className="bg-slate-800 dark:bg-slate-950 rounded-2xl p-6 text-white">
                  <div className="text-sm font-semibold text-rose-400 mb-1">Problem</div>
                  <p className="mb-3">"Our ED is the unofficial IT person and it's burning them out"</p>
                  <div className="text-sm font-semibold text-teal-400 mb-1">Outcome</div>
                  <p className="text-slate-300">Clear technology ownership, vendor relationships managed, and a roadmap the whole team understands</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* What Is It Like to Work Together */}
      <div className="bg-slate-100 dark:bg-slate-800 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              What Is It Like to Work Together?
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl p-8 transform hover:scale-105 transition-transform">
              <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Reliability</h3>
              <p className="text-gray-600 dark:text-gray-400">
                I show up when I say I will, deliver what I promise, and communicate proactively
                when things change. Your mission is too important for flaky partnerships.
              </p>
            </div>

            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl p-8 transform hover:scale-105 transition-transform">
              <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Positive Culture</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Technology changes are hard. I bring patience, good humor, and a collaborative
                spirit. Your team will feel supported, not steamrolled.
              </p>
            </div>

            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl p-8 transform hover:scale-105 transition-transform">
              <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Scrimmage Mentality</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Scrimmaging is about practicing how we play. I don't believe in big-bang
                rollouts. We iterate, test, learn, and improve - just like a scrimmage
                before the big game.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Case Studies */}
      <div className="bg-white dark:bg-gray-900 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Past Work
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              Real projects with real results for organizations and creators
            </p>
          </div>

          <div className="space-y-12">
            {caseStudies.map((study, index) => (
              <div key={index} className={`bg-gradient-to-br ${study.gradient} rounded-2xl p-8 text-white`}>
                <div className="grid lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-2">
                    <div className="flex flex-wrap items-center gap-4 mb-4">
                      <h3 className="text-2xl md:text-3xl font-bold">{study.title}</h3>
                      <span className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-sm">
                        {study.type}
                      </span>
                    </div>
                    <p className="text-lg text-white/90 mb-6">{study.description}</p>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-bold mb-2">Challenge</h4>
                        <p className="text-white/80 text-sm">{study.challenge}</p>
                      </div>
                      <div>
                        <h4 className="font-bold mb-2">Solution</h4>
                        <p className="text-white/80 text-sm">{study.solution}</p>
                      </div>
                    </div>

                    {study.timeline && (
                      <div className="mt-4">
                        <h4 className="font-bold mb-2">Timeline</h4>
                        <p className="text-white/80 text-sm">{study.timeline}</p>
                      </div>
                    )}
                  </div>

                  <div className="space-y-6">
                    <div>
                      <h4 className="font-bold mb-3">Tech Stack</h4>
                      <div className="flex flex-wrap gap-2">
                        {study.tech.map((tech, techIndex) => (
                          <span key={techIndex} className="bg-white/10 backdrop-blur-sm px-3 py-1 rounded-full text-sm">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="font-bold mb-3">Results</h4>
                      <ul className="space-y-2">
                        {study.results.map((result, resultIndex) => (
                          <li key={resultIndex} className="flex items-start text-sm">
                            <span className="text-amber-300 mr-2">✓</span>
                            <span className="text-white/90">{result}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {study.links && (
                      <div>
                        <h4 className="font-bold mb-3">View Live</h4>
                        <div className="flex flex-wrap gap-2">
                          {study.links.map((link, linkIndex) => (
                            <a
                              key={linkIndex}
                              href={link.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="bg-white/20 hover:bg-white/30 backdrop-blur-sm px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-2"
                            >
                              {link.type === 'App Store' && '📱'}
                              {link.type === 'Google Play' && '🤖'}
                              {link.type === 'Website' && '🌐'}
                              {link.type}
                            </a>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Footer */}
      <div className="bg-slate-900 dark:bg-gray-950 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Let's Talk About Your Technology Challenges
          </h2>
          <p className="text-xl text-slate-400 mb-8">
            30 minutes. No sales pitch. Just a conversation about what's not working and what could be.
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

export default About;
