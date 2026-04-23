import Image from "next/image";

export default function LearningManagement() {
  return (
    <section className="bg-[#F3EDEE] py-16 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        {/* LEFT IMAGE (CIRCULAR STYLE) */}
        <div className="relative flex justify-center">
          <div className="w-[280px] h-[280px] md:w-[380px] md:h-[380px] rounded-full overflow-hidden">
            <Image
              src="/images/lsm.png"
              alt="Learning Management"
              fill
              className="object-cover"
            />
          </div>
        </div>

        {/* RIGHT CONTENT CARD */}
        <div className="bg-[#EADFE1] p-6 md:p-8 rounded-lg">
          <h2 className="text-xl md:text-2xl font-semibold text-[#5B1E3C] mb-4">
            Learning Management System
          </h2>

          <p className="text-sm text-gray-700 leading-relaxed mb-4">
            TG Academy is a hub of knowledge and skill-building resources
            designed to empower stakeholders in the learning journey. From
            technical courses covering the latest programming languages and
            development frameworks to soft skills training in leadership,
            effective communication and project management.
          </p>

          <p className="text-sm text-gray-700 leading-relaxed mb-4">
            TG Academy offers a wide range of courses to cater to diverse
            learning needs, with accessibility learning materials, individuals
            can enhance their skills and stay competitive in today’s landscape.
          </p>

          {/* COURSE LIST */}
          <div className="mb-5">
            <p className="text-sm font-semibold text-[#5B1E3C] mb-2">
              Some of our courses include:
            </p>

            <ul className="grid grid-cols-2 gap-y-2 text-sm text-gray-700">
              <li>• Business Analysis</li>
              <li>• Data Analytics</li>
              <li>• DevOps Communication</li>
              <li>• Customer Development</li>
              <li>• Business Model</li>
            </ul>
          </div>

          {/* BUTTON */}
          <button className="bg-[#5B1E3C] text-white px-5 py-2 rounded-md text-sm hover:opacity-90 transition">
            Learn More →
          </button>
        </div>
      </div>
    </section>
  );
}
