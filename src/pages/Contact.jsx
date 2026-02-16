import { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const apiUrl = process.env.NODE_ENV === 'development'
        ? 'http://localhost:3001/api/contact'
        : '/api/contact';

      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: `${formData.firstName} ${formData.lastName}`.trim(),
          email: formData.email,
          message: formData.message,
        }),
      });

      const result = await response.json();

      if (response.ok) {
        setSubmitStatus({ type: 'success', message: result.message });
        setFormData({ firstName: '', lastName: '', email: '', message: '' });
      } else {
        setSubmitStatus({ type: 'error', message: result.error });
      }
    } catch (error) {
      setSubmitStatus({
        type: 'error',
        message: 'Failed to send message. Please try again later.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-700 via-slate-800 to-slate-900 dark:from-slate-900 dark:via-gray-900 dark:to-black">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10 dark:bg-black/30"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 drop-shadow-lg">
              Let's Talk
            </h1>
            <p className="text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto drop-shadow-md">
              Ready to get real value from your <span className="text-amber-400 font-semibold">technology investments</span>? Start here.
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-900 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Schedule Call - Primary CTA */}
            <div className="space-y-8">
              <div className="bg-slate-800 dark:bg-slate-950 p-8 rounded-2xl text-white">
                <h2 className="text-3xl font-bold mb-4">Schedule a Call</h2>
                <p className="text-slate-300 mb-6 text-lg">
                  The best way to get started is a 30-minute conversation. No sales pitch - just
                  a discussion about your technology challenges and whether I can help.
                </p>
                <a
                  href="https://cal.com/scrimmage-us/30min"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full bg-amber-400 hover:bg-amber-500 text-gray-900 font-semibold py-3 px-6 rounded-lg transition-colors duration-200 text-center transform hover:scale-105"
                >
                  Schedule a 30-Minute Call
                </a>
              </div>

              {/* Quick Info */}
              <div className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-8 rounded-2xl">
                <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">What to Expect</h3>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <span className="text-amber-500 dark:text-amber-400 mr-3 mt-0.5 font-semibold">1.</span>
                    <p className="text-gray-600 dark:text-gray-300">We'll discuss your current technology landscape and pain points</p>
                  </div>
                  <div className="flex items-start">
                    <span className="text-amber-500 dark:text-amber-400 mr-3 mt-0.5 font-semibold">2.</span>
                    <p className="text-gray-600 dark:text-gray-300">I'll ask questions about your mission, team, and goals</p>
                  </div>
                  <div className="flex items-start">
                    <span className="text-amber-500 dark:text-amber-400 mr-3 mt-0.5 font-semibold">3.</span>
                    <p className="text-gray-600 dark:text-gray-300">If there's a fit, I'll recommend a service tier and next steps</p>
                  </div>
                  <div className="flex items-start">
                    <span className="text-amber-500 dark:text-amber-400 mr-3 mt-0.5 font-semibold">4.</span>
                    <p className="text-gray-600 dark:text-gray-300">If there's not a fit, I'll point you in the right direction</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <div className="bg-slate-700 dark:bg-slate-900 p-8 rounded-2xl text-white">
                <h2 className="text-3xl font-bold mb-2">Send a Message</h2>
                <p className="text-slate-300 mb-6">Prefer email? Drop me a note and I'll get back to you within 24 hours.</p>
                {submitStatus && (
                  <div className={`p-4 rounded-lg mb-6 ${
                    submitStatus.type === 'success'
                      ? 'bg-teal-500/20 border border-teal-400 text-teal-100'
                      : 'bg-red-500/20 border border-red-400 text-red-100'
                  }`}>
                    {submitStatus.message}
                  </div>
                )}
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="firstName" className="block text-sm font-medium text-white mb-2">
                        First Name *
                      </label>
                      <input
                        type="text"
                        id="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg text-white placeholder-white/50 focus:ring-2 focus:ring-amber-400 focus:border-transparent"
                        placeholder="First name"
                      />
                    </div>
                    <div>
                      <label htmlFor="lastName" className="block text-sm font-medium text-white mb-2">
                        Last Name
                      </label>
                      <input
                        type="text"
                        id="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg text-white placeholder-white/50 focus:ring-2 focus:ring-amber-400 focus:border-transparent"
                        placeholder="Last name"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-white mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg text-white placeholder-white/50 focus:ring-2 focus:ring-amber-400 focus:border-transparent"
                      placeholder="your@email.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-white mb-2">
                      How can I help? *
                    </label>
                    <textarea
                      id="message"
                      rows={6}
                      value={formData.message}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg text-white placeholder-white/50 focus:ring-2 focus:ring-amber-400 focus:border-transparent"
                      placeholder="Tell me about your organization and what technology challenges you're facing..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-amber-400 hover:bg-amber-500 disabled:bg-amber-600 disabled:cursor-not-allowed text-gray-900 font-semibold py-3 px-6 rounded-lg transition-colors duration-200"
                  >
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="bg-gray-50 dark:bg-gray-800 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Before You Reach Out
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              Common questions from nonprofit leaders
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow-sm">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3">
                Do you work with organizations outside the Midwest?
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                I primarily serve Midwest-based nonprofits, but much of this work can be done remotely. If you're outside the region and think we'd be a good fit, let's talk.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow-sm">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3">
                What size organizations do you typically work with?
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                I focus on social impact nonprofits in the $5-15M range - large enough to have real technology needs but not yet ready for a full-time CTO.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow-sm">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3">
                What if we already have IT support?
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Great! I don't replace your IT team or managed service provider. I handle strategy and oversight while they handle the day-to-day operations.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow-sm">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3">
                How quickly can we get started?
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Strategy sessions can typically be scheduled within 2-3 weeks. Fractional CTO engagements usually start within a month of our initial conversation.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
