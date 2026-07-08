export default function Vision() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            Vision & Mission
          </h1>
          <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
        </div>

        {/* Vision Section */}
        <section className="mb-20">
          <div className="bg-gradient-to-br from-blue-600 to-blue-700 p-12 rounded-2xl text-white shadow-xl">
            <div className="flex items-start mb-6">
              <div className="text-5xl mr-4">👁️</div>
              <div>
                <h2 className="text-3xl font-bold mb-4">Our Vision</h2>
                <p className="text-2xl leading-relaxed text-blue-50">
                  A world where no patient suffers due to delayed medical decisions.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Mission</h2>
            <p className="text-xl text-gray-600">
              We're building the future of medical collaboration
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gray-50 p-8 rounded-xl border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">🌍</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Unite Doctors Globally
              </h3>
              <p className="text-gray-700">
                Connect medical professionals worldwide, breaking down geographical barriers to enable seamless collaboration and knowledge sharing.
              </p>
            </div>

            <div className="bg-gray-50 p-8 rounded-xl border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">🤖</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Provide AI-Powered Medical Decision Support
              </h3>
              <p className="text-gray-700">
                Leverage advanced artificial intelligence to assist doctors in analyzing complex cases, suggesting diagnostic possibilities, and identifying critical insights.
              </p>
            </div>

            <div className="bg-gray-50 p-8 rounded-xl border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">⚡</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Reduce Workload and Burnout
              </h3>
              <p className="text-gray-700">
                Streamline clinical workflows, reduce administrative burden, and provide intelligent tools that help doctors work more efficiently without compromising care quality.
              </p>
            </div>

            <div className="bg-gray-50 p-8 rounded-xl border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">❤️</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Improve Healthcare Access
              </h3>
              <p className="text-gray-700">
                Make expert medical knowledge and specialist consultation accessible to doctors everywhere, improving healthcare outcomes for patients globally.
              </p>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="mt-20 bg-gradient-to-br from-gray-50 to-blue-50 p-10 rounded-2xl border border-gray-200">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Our Core Values</h2>
          <div className="space-y-6">
            <div className="flex items-start">
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center mr-4 mt-1 flex-shrink-0">
                <span className="text-white font-bold">✓</span>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Patient Safety First</h3>
                <p className="text-gray-700">
                  Every decision we make prioritizes patient safety and improved health outcomes above all else.
                </p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center mr-4 mt-1 flex-shrink-0">
                <span className="text-white font-bold">✓</span>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Privacy & Security</h3>
                <p className="text-gray-700">
                  We maintain the highest standards of data protection and patient privacy, with robust security measures built into every feature.
                </p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center mr-4 mt-1 flex-shrink-0">
                <span className="text-white font-bold">✓</span>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Medical Excellence</h3>
                <p className="text-gray-700">
                  We work closely with healthcare professionals to ensure our platform meets the highest clinical standards and truly serves medical needs.
                </p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center mr-4 mt-1 flex-shrink-0">
                <span className="text-white font-bold">✓</span>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Innovation & Responsibility</h3>
                <p className="text-gray-700">
                  We push the boundaries of medical technology while maintaining ethical responsibility and transparency in our AI systems.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}


