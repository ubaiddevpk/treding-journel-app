const PricingPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Choose Your Plan
          </h1>
          <p className="text-xl text-gray-600 mb-12">
            Select the perfect plan for your trading journey
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Free Plan */}
          <div className="bg-white p-8 rounded-lg shadow">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Free</h3>
            <p className="text-4xl font-bold text-gray-900 mb-6">$0<span className="text-lg font-normal">/month</span></p>
            <ul className="space-y-3 mb-8">
              <li className="flex items-center">
                <span className="text-green-500 mr-2">✓</span>
                Up to 10 trades per month
              </li>
              <li className="flex items-center">
                <span className="text-green-500 mr-2">✓</span>
                Basic analytics
              </li>
              <li className="flex items-center">
                <span className="text-green-500 mr-2">✓</span>
                Mobile app access
              </li>
            </ul>
            <button className="w-full bg-gray-200 text-gray-800 py-2 px-4 rounded-lg">
              Current Plan
            </button>
          </div>

          {/* Premium Plan */}
          <div className="bg-blue-600 p-8 rounded-lg shadow text-white">
            <h3 className="text-2xl font-bold mb-4">Premium</h3>
            <p className="text-4xl font-bold mb-6">$29<span className="text-lg font-normal">/month</span></p>
            <ul className="space-y-3 mb-8">
              <li className="flex items-center">
                <span className="text-blue-200 mr-2">✓</span>
                Unlimited trades
              </li>
              <li className="flex items-center">
                <span className="text-blue-200 mr-2">✓</span>
                Advanced analytics
              </li>
              <li className="flex items-center">
                <span className="text-blue-200 mr-2">✓</span>
                AI Coach access
              </li>
              <li className="flex items-center">
                <span className="text-blue-200 mr-2">✓</span>
                Community features
              </li>
            </ul>
            <button className="w-full bg-white text-blue-600 py-2 px-4 rounded-lg font-semibold">
              Coming Soon
            </button>
          </div>

          {/* Professional Plan */}
          <div className="bg-white p-8 rounded-lg shadow">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Professional</h3>
            <p className="text-4xl font-bold text-gray-900 mb-6">$99<span className="text-lg font-normal">/month</span></p>
            <ul className="space-y-3 mb-8">
              <li className="flex items-center">
                <span className="text-green-500 mr-2">✓</span>
                Everything in Premium
              </li>
              <li className="flex items-center">
                <span className="text-green-500 mr-2">✓</span>
                Advanced AI features
              </li>
              <li className="flex items-center">
                <span className="text-green-500 mr-2">✓</span>
                Priority support
              </li>
              <li className="flex items-center">
                <span className="text-green-500 mr-2">✓</span>
                Custom integrations
              </li>
            </ul>
            <button className="w-full bg-gray-200 text-gray-800 py-2 px-4 rounded-lg">
              Coming Soon
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PricingPage
