import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-gray-50 pt-20 pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              AI-Powered Medical Collaboration for{' '}
              <span className="text-blue-600">Faster, Smarter Diagnosis</span>
            </h1>
            <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
              MediCollab AI helps doctors collaborate, analyze complex cases, and save lives using intelligent decision support.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                href="/contact"
                className="bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition-all transform hover:scale-105 shadow-lg"
              >
                Request Demo
              </Link>
              <Link
                href="/dashboard"
                className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold border-2 border-blue-600 hover:bg-blue-50 transition-all"
              >
                Doctor Login
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Powerful Features for Modern Healthcare
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Everything you need to collaborate effectively and make faster, more accurate diagnoses
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-gray-50 p-8 rounded-xl border border-gray-100 hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">🧠</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">AI Clinical Assistant</h3>
              <p className="text-gray-600">
                Suggests possible conditions & tests based on symptoms and medical history
              </p>
            </div>
            <div className="bg-gray-50 p-8 rounded-xl border border-gray-100 hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">🤝</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Specialist Collaboration</h3>
              <p className="text-gray-600">
                Get second opinions instantly from specialists around the world
              </p>
            </div>
            <div className="bg-gray-50 p-8 rounded-xl border border-gray-100 hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">📂</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Case Upload System</h3>
              <p className="text-gray-600">
                Upload anonymized patient cases securely and efficiently
              </p>
            </div>
            <div className="bg-gray-50 p-8 rounded-xl border border-gray-100 hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">⏱</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Faster Diagnosis</h3>
              <p className="text-gray-600">
                Reduce decision delays with intelligent workflow optimization
              </p>
            </div>
            <div className="bg-gray-50 p-8 rounded-xl border border-gray-100 hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">🔒</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Privacy Focused</h3>
              <p className="text-gray-600">
                Patient anonymization by design, HIPAA-compliant infrastructure
              </p>
            </div>
            <div className="bg-gray-50 p-8 rounded-xl border border-gray-100 hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">📊</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Real-time Analytics</h3>
              <p className="text-gray-600">
                Track case progress and collaboration metrics in real-time
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              A simple, streamlined process for faster clinical decisions
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                1
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Upload Case</h3>
              <p className="text-gray-600">
                Doctor uploads anonymized case with symptoms, reports, and notes
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                2
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">AI Analysis</h3>
              <p className="text-gray-600">
                AI analyzes symptoms and reports to suggest possible conditions
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                3
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Specialist Review</h3>
              <p className="text-gray-600">
                Specialists review and collaborate on the case in real-time
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                4
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Faster Decision</h3>
              <p className="text-gray-600">
                Achieve faster clinical decision with AI-assisted insights
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              What Healthcare Professionals Say
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-gray-50 p-8 rounded-xl border border-gray-200">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                  <span className="text-blue-600 font-semibold">DR</span>
                </div>
                <div>
                  <div className="font-semibold text-gray-900">Dr. Sarah Chen</div>
                  <div className="text-sm text-gray-600">Cardiologist, Stanford Medical</div>
                </div>
              </div>
              <p className="text-gray-700 italic">
                "This platform can transform how doctors collaborate globally. The AI assistance has helped me catch complex cases I might have missed."
              </p>
            </div>
            <div className="bg-gray-50 p-8 rounded-xl border border-gray-200">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                  <span className="text-blue-600 font-semibold">DR</span>
                </div>
                <div>
                  <div className="font-semibold text-gray-900">Dr. Michael Rodriguez</div>
                  <div className="text-sm text-gray-600">Emergency Medicine, NYU Langone</div>
                </div>
              </div>
              <p className="text-gray-700 italic">
                "A powerful step toward reducing diagnostic delays. The real-time collaboration features are game-changing for critical care."
              </p>
            </div>
            <div className="bg-gray-50 p-8 rounded-xl border border-gray-200">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                  <span className="text-blue-600 font-semibold">DR</span>
                </div>
                <div>
                  <div className="font-semibold text-gray-900">Dr. Priya Sharma</div>
                  <div className="text-sm text-gray-600">Oncologist, Mayo Clinic</div>
                </div>
              </div>
              <p className="text-gray-700 italic">
                "The AI suggestions are incredibly helpful for complex oncology cases. It's like having a second pair of expert eyes."
              </p>
            </div>
            <div className="bg-gray-50 p-8 rounded-xl border border-gray-200">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                  <span className="text-blue-600 font-semibold">DR</span>
                </div>
                <div>
                  <div className="font-semibold text-gray-900">Dr. James Thompson</div>
                  <div className="text-sm text-gray-600">Neurologist, Johns Hopkins</div>
                </div>
              </div>
              <p className="text-gray-700 italic">
                "MediCollab AI has streamlined our case review process. The anonymization features give us confidence while maintaining patient privacy."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-blue-700">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Ready to Transform Your Medical Practice?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Join leading hospitals and medical professionals using MediCollab AI
          </p>
          <Link
            href="/contact"
            className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-all transform hover:scale-105 shadow-lg inline-block"
          >
            Request Demo
          </Link>
        </div>
      </section>
    </div>
  )
}


