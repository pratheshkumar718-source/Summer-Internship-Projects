export default function About() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            About MediCollab AI
          </h1>
          <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
        </div>

        <div className="prose prose-lg max-w-none">
          <div className="bg-gradient-to-br from-blue-50 to-gray-50 p-8 rounded-xl mb-12 border border-gray-200">
            <p className="text-xl text-gray-700 leading-relaxed mb-6">
              MediCollab AI was created to solve one critical problem in healthcare: delayed diagnosis and lack of fast collaboration between doctors.
            </p>
            <p className="text-xl text-gray-700 leading-relaxed">
              Our mission is to empower every doctor with AI assistance and real-time specialist support, enabling faster and more accurate diagnoses that save lives.
            </p>
          </div>

          <div className="space-y-8">
            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">The Challenge We're Solving</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                In healthcare, time is often the difference between life and death. Yet doctors frequently face delays in diagnosis due to:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                <li>Limited access to specialist consultations</li>
                <li>Complex cases requiring multiple expert opinions</li>
                <li>Geographical barriers preventing real-time collaboration</li>
                <li>Information overload making it difficult to identify key insights</li>
                <li>Workload burden causing delays in case review</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Our Solution</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                MediCollab AI combines cutting-edge artificial intelligence with a global network of medical specialists to provide:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                <li><strong>AI-Powered Clinical Assistance:</strong> Intelligent analysis of symptoms, test results, and medical history to suggest possible conditions and recommended tests</li>
                <li><strong>Instant Specialist Collaboration:</strong> Real-time peer review and second opinions from specialists worldwide</li>
                <li><strong>Secure Case Management:</strong> Anonymized patient data handling with HIPAA-compliant infrastructure</li>
                <li><strong>Workflow Optimization:</strong> Streamlined processes that reduce administrative burden and decision delays</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Who We Serve</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                  <h3 className="font-semibold text-gray-900 mb-2">Individual Doctors</h3>
                  <p className="text-gray-700">
                    Practicing physicians seeking AI assistance and peer consultation for complex cases
                  </p>
                </div>
                <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                  <h3 className="font-semibold text-gray-900 mb-2">Hospitals</h3>
                  <p className="text-gray-700">
                    Healthcare institutions looking to improve diagnosis speed and clinical collaboration
                  </p>
                </div>
                <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                  <h3 className="font-semibold text-gray-900 mb-2">Medical Specialists</h3>
                  <p className="text-gray-700">
                    Specialists offering their expertise through our global collaboration network
                  </p>
                </div>
                <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                  <h3 className="font-semibold text-gray-900 mb-2">Healthcare Institutions</h3>
                  <p className="text-gray-700">
                    Medical centers and clinics implementing AI-assisted diagnostic workflows
                  </p>
                </div>
              </div>
            </section>

            <section className="bg-blue-50 p-8 rounded-xl border border-blue-100 mt-12">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Our Commitment</h2>
              <p className="text-gray-700 leading-relaxed">
                We are committed to building technology that truly serves healthcare professionals and their patients. 
                Every feature we develop is designed with input from practicing doctors, ensuring that MediCollab AI 
                solves real problems in real clinical settings. Patient privacy and data security are foundational 
                to everything we do.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}


