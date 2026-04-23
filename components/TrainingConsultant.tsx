export default function TrainingConsultant() {
  return (
    <section className="w-full py-20 bg-[#F5F5F5]">
      <div className="max-w-7xl mx-auto px-6">
        {/* TOP TEXT */}
        <h2 className="text-3xl md:text-4xl font-semibold text-gray-900">
          Training The Consultant
        </h2>

        <p className="mt-4 text-gray-600 text-sm md:text-base leading-relaxed max-w-3xl">
          Maximize your potential as a Certified Trainer. With the help of our Training
          Consultants program, train consultants who are equipped with the right skills,
          knowledge, and expertise to deliver impactful training sessions and achieve
          measurable outcomes for organizations.
        </p>

        {/* GRID CARDS */}
        <div className="mt-10 grid md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition">
            <h3 className="font-semibold text-gray-900 mb-2">Expert Led Learning</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Gain insights from seasoned professionals in the field as they mentor
              and guide you through the subtleties of business analysis.
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition">
            <h3 className="font-semibold text-gray-900 mb-2">Interactive Workshops</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Engage in hands-on workshops designed to enhance your training
              capabilities and provide practical insights.
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition">
            <h3 className="font-semibold text-gray-900 mb-2">Comprehensive Curriculum</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Access a robust curriculum that covers fundamental principles and
              advanced methodologies, ensuring a well-rounded understanding.
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition">
            <h3 className="font-semibold text-gray-900 mb-2">Globally Recognised</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              You will attain a globally recognised certification, opening doors
              to new career opportunities and industry recognition.
            </p>
          </div>
        </div>

        {/* CTA BUTTON */}
        <div className="mt-8">
          <button className="bg-[#A21C5D] text-white px-6 py-3 rounded-md text-sm font-medium hover:opacity-90 transition">
            Learn More →
          </button>
        </div>
      </div>
    </section>
  );
}
