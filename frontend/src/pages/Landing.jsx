import { Button } from "../components/Button";
import { Check } from "lucide-react";

export function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold text-indigo-600">HabitFlow</div>
          <div className="flex gap-4 items-center">
            <Button variant="ghost">Sign In</Button>
            <Button variant="primary">Get Started</Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-20 text-center">
        <h1 className="text-6xl font-bold text-gray-900 mb-6">
          Build Better Habits,
          <br />
          <span className="text-indigo-600">One Day at a Time</span>
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Track your daily habits, stay accountable, and transform your life
          with our simple yet powerful habit tracker.
        </p>
        <div className="flex gap-4 justify-center">
          <Button variant="primary" className="text-lg px-8 py-4">
            Start Free Trial
          </Button>
          <Button variant="secondary" className="text-lg px-8 py-4">
            Watch Demo
          </Button>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
          Everything you need to succeed
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: "Daily Tracking",
              desc: "Mark habits complete each day with a single tap",
            },
            {
              title: "Streak Counter",
              desc: "Stay motivated by watching your streaks grow",
            },
            {
              title: "Beautiful Stats",
              desc: "Visualize your progress with charts and insights",
            },
          ].map((feature, i) => (
            <div
              key={i}
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
                <Check className="text-indigo-600" size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing Section */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <h2 className="text-4xl font-bold text-center text-gray-900 mb-4">
          Simple, transparent pricing
        </h2>
        <p className="text-center text-gray-600 mb-16">
          Choose the plan that fits your needs
        </p>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Free Plan */}
          <div className="bg-white p-8 rounded-2xl shadow-lg border-2 border-gray-200">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Free</h3>
            <div className="text-4xl font-bold text-gray-900 mb-6">
              $0
              <span className="text-lg text-gray-600 font-normal">/month</span>
            </div>
            <ul className="space-y-4 mb-8">
              <li className="flex items-start gap-3">
                <Check
                  className="text-green-600 flex-shrink-0 mt-1"
                  size={20}
                />
                <span className="text-gray-600">Up to 3 habits</span>
              </li>
              <li className="flex items-start gap-3">
                <Check
                  className="text-green-600 flex-shrink-0 mt-1"
                  size={20}
                />
                <span className="text-gray-600">Basic tracking</span>
              </li>
              <li className="flex items-start gap-3">
                <Check
                  className="text-green-600 flex-shrink-0 mt-1"
                  size={20}
                />
                <span className="text-gray-600">7-day history</span>
              </li>
            </ul>
            <Button variant="secondary" className="w-full">
              Get Started
            </Button>
          </div>

          {/* Pro Plan */}
          <div className="bg-gradient-to-br from-indigo-600 to-purple-600 p-8 rounded-2xl shadow-xl text-white relative">
            <div className="absolute top-4 right-4 bg-yellow-400 text-indigo-900 px-3 py-1 rounded-full text-sm font-bold">
              POPULAR
            </div>
            <h3 className="text-2xl font-bold mb-2">Pro</h3>
            <div className="text-4xl font-bold mb-6">
              $9<span className="text-lg font-normal opacity-90">/month</span>
            </div>
            <ul className="space-y-4 mb-8">
              <li className="flex items-start gap-3">
                <Check className="flex-shrink-0 mt-1" size={20} />
                <span>Unlimited habits</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="flex-shrink-0 mt-1" size={20} />
                <span>Advanced analytics</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="flex-shrink-0 mt-1" size={20} />
                <span>Unlimited history</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="flex-shrink-0 mt-1" size={20} />
                <span>Priority support</span>
              </li>
            </ul>
            <Button
              variant="secondary"
              className="w-full bg-white text-indigo-600 hover:bg-gray-100"
            >
              Start Free Trial
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 mt-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="text-2xl font-bold mb-4">HabitFlow</div>
          <p className="text-gray-400">
            Built with ❤️ to help you build better habits
          </p>
        </div>
      </footer>
    </div>
  );
}
