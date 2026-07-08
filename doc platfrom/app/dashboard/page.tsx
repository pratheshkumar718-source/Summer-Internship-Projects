'use client'

import { useState } from 'react'

export default function Dashboard() {
  const [caseData, setCaseData] = useState({
    symptoms: '',
    reports: '',
    notes: '',
  })
  const [aiSuggestions, setAiSuggestions] = useState<any>(null)
  const [showAISuggestions, setShowAISuggestions] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setCaseData({
      ...caseData,
      [e.target.name]: e.target.value,
    })
  }

  const handleAnalyze = () => {
    // Simulate AI analysis
    setAiSuggestions({
      conditions: [
        { name: 'Acute Myocardial Infarction', probability: 0.85 },
        { name: 'Unstable Angina', probability: 0.65 },
        { name: 'Pulmonary Embolism', probability: 0.45 },
      ],
      suggestedTests: [
        'ECG (Electrocardiogram)',
        'Cardiac Troponin',
        'Chest X-Ray',
        'D-Dimer Test',
      ],
      riskLevel: 'High',
    })
    setShowAISuggestions(true)
  }

  const availableSpecialists = [
    { name: 'Dr. Sarah Chen', specialty: 'Cardiology', availability: 'Available Now' },
    { name: 'Dr. Michael Rodriguez', specialty: 'Emergency Medicine', availability: 'Available Now' },
    { name: 'Dr. Priya Sharma', specialty: 'Internal Medicine', availability: 'Available in 30 min' },
    { name: 'Dr. James Thompson', specialty: 'Cardiology', availability: 'Available in 1 hour' },
    { name: 'Dr. Emily Watson', specialty: 'Pulmonology', availability: 'Available Now' },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
            Doctor Dashboard
          </h1>
          <p className="text-gray-600">
            Upload patient cases, get AI assistance, and collaborate with specialists
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Case Upload */}
          <div className="lg:col-span-2 space-y-6">
            {/* Upload Patient Case Card */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Upload Patient Case
              </h2>
              <p className="text-sm text-gray-600 mb-6">
                All patient data is automatically anonymized before processing
              </p>

              <div className="space-y-6">
                <div>
                  <label htmlFor="symptoms" className="block text-sm font-medium text-gray-700 mb-2">
                    Symptoms *
                  </label>
                  <textarea
                    id="symptoms"
                    name="symptoms"
                    value={caseData.symptoms}
                    onChange={handleInputChange}
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors resize-none"
                    placeholder="Describe patient symptoms (e.g., chest pain, shortness of breath, dizziness...)"
                  />
                </div>

                <div>
                  <label htmlFor="reports" className="block text-sm font-medium text-gray-700 mb-2">
                    Test Results / Reports
                  </label>
                  <textarea
                    id="reports"
                    name="reports"
                    value={caseData.reports}
                    onChange={handleInputChange}
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors resize-none"
                    placeholder="Enter test results, lab values, imaging findings..."
                  />
                </div>

                <div>
                  <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-2">
                    Additional Notes
                  </label>
                  <textarea
                    id="notes"
                    name="notes"
                    value={caseData.notes}
                    onChange={handleInputChange}
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors resize-none"
                    placeholder="Any additional clinical observations or context..."
                  />
                </div>

                <button
                  onClick={handleAnalyze}
                  disabled={!caseData.symptoms.trim()}
                  className="w-full bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
                >
                  Analyze with AI
                </button>
              </div>
            </div>

            {/* AI Suggestions Panel */}
            {showAISuggestions && aiSuggestions && (
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center mb-6">
                  <div className="text-3xl mr-3">🧠</div>
                  <h2 className="text-xl font-semibold text-gray-900">AI Clinical Assistant - Analysis Results</h2>
                </div>

                <div className="space-y-6">
                  {/* Risk Level */}
                  <div>
                    <h3 className="text-sm font-medium text-gray-700 mb-2">Risk Level</h3>
                    <div className={`inline-flex items-center px-4 py-2 rounded-lg ${
                      aiSuggestions.riskLevel === 'High' 
                        ? 'bg-red-100 text-red-800' 
                        : aiSuggestions.riskLevel === 'Medium'
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-green-100 text-green-800'
                    }`}>
                      <span className="font-semibold">{aiSuggestions.riskLevel}</span>
                    </div>
                  </div>

                  {/* Possible Conditions */}
                  <div>
                    <h3 className="text-sm font-medium text-gray-700 mb-3">Possible Conditions</h3>
                    <div className="space-y-3">
                      {aiSuggestions.conditions.map((condition: any, index: number) => (
                        <div key={index} className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                          <div className="flex justify-between items-start mb-2">
                            <span className="font-medium text-gray-900">{condition.name}</span>
                            <span className="text-sm font-semibold text-blue-600">
                              {(condition.probability * 100).toFixed(0)}%
                            </span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div
                              className="bg-blue-600 h-2 rounded-full transition-all"
                              style={{ width: `${condition.probability * 100}%` }}
                            ></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Suggested Tests */}
                  <div>
                    <h3 className="text-sm font-medium text-gray-700 mb-3">Suggested Tests</h3>
                    <div className="space-y-2">
                      {aiSuggestions.suggestedTests.map((test: string, index: number) => (
                        <div key={index} className="flex items-center bg-blue-50 p-3 rounded-lg border border-blue-100">
                          <svg className="w-5 h-5 text-blue-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <span className="text-gray-900">{test}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right Column - Specialists & Actions */}
          <div className="space-y-6">
            {/* Available Specialists */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Available Specialists
              </h2>
              <p className="text-sm text-gray-600 mb-4">
                Connect with specialists for peer review
              </p>

              <div className="space-y-3 mb-6">
                {availableSpecialists.map((specialist, index) => (
                  <div
                    key={index}
                    className="bg-gray-50 p-4 rounded-lg border border-gray-200 hover:border-blue-300 transition-colors"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <div className="font-medium text-gray-900">{specialist.name}</div>
                        <div className="text-sm text-gray-600">{specialist.specialty}</div>
                      </div>
                      {specialist.availability === 'Available Now' && (
                        <span className="flex h-2 w-2 bg-green-500 rounded-full"></span>
                      )}
                    </div>
                    <div className="text-xs text-gray-500">{specialist.availability}</div>
                  </div>
                ))}
              </div>

              <button
                disabled={!showAISuggestions}
                className="w-full bg-blue-600 text-white px-4 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
              >
                Request Peer Review
              </button>
            </div>

            {/* Quick Stats */}
            <div className="bg-gradient-to-br from-blue-50 to-gray-50 rounded-xl border border-gray-200 p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Quick Stats</h3>
              <div className="space-y-4">
                <div>
                  <div className="text-2xl font-bold text-gray-900">12</div>
                  <div className="text-sm text-gray-600">Cases Analyzed Today</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-900">8</div>
                  <div className="text-sm text-gray-600">Active Collaborations</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-900">3.2h</div>
                  <div className="text-sm text-gray-600">Avg. Response Time</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}


