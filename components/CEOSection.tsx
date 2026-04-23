import Image from "next/image";

export default function CEOSection() {
  return (
    <section className="w-full py-20 bg-[#F6E8EC]">
      <div className="max-w-7xl mx-auto px-6 rounded-xl bg-[#F3DDE3] p-8 md:p-12">
        {/* TOP TEXT */}
        <p className="text-xs text-[#A21C5D] font-medium mb-2">
          Learning With Our CEO
        </p>

        <h2 className="text-2xl md:text-3xl font-semibold text-gray-900">
          Transformation Hub With Title Newton
        </h2>

        <p className="mt-4 text-gray-600 text-sm md:text-base leading-relaxed max-w-3xl">
          Transformation Hub with Title Newton is a flagship webinar series curated by the CEO, Dr. Yinka Newton.
          Designed to deliver career trajectories and leadership insights, this exclusive program equips individuals
          with the knowledge and skills needed to thrive in evolving workplaces. Whether you&apos;re seeking to advance your
          career or refine your leadership skills, the Transformation Hub provides a transformative learning experience
          to unlock your full potential and drive success in your endeavors.
        </p>

        {/* GRID CONTENT */}
        <div className="mt-8 grid md:grid-cols-2 gap-8 items-center">
          {/* LEFT IMAGE */}
          <div className="w-full">
            <div className="relative w-full h-[280px] md:h-[380px] overflow-hidden rounded-lg">
              <Image
                src="/images/frame6.jpg"
                alt="CEO Transformation Hub"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* RIGHT FEATURES */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white rounded-md px-4 py-3 text-sm text-gray-800 shadow-sm">
              ⚡ Strategy Career Guidance
            </div>
            <div className="bg-white rounded-md px-4 py-3 text-sm text-gray-800 shadow-sm">
              ⚡ Leadership Development
            </div>
            <div className="bg-white rounded-md px-4 py-3 text-sm text-gray-800 shadow-sm">
              ⚡ CV Development
            </div>
            <div className="bg-white rounded-md px-4 py-3 text-sm text-gray-800 shadow-sm">
              ⚡ Sustainability Leadership
            </div>
            <div className="bg-white rounded-md px-4 py-3 text-sm text-gray-800 shadow-sm">
              ⚡ Communication Skills
            </div>
            <div className="bg-white rounded-md px-4 py-3 text-sm text-gray-800 shadow-sm">
              ⚡ Business Model
            </div>
            <div className="col-span-2 flex justify-end mt-2">
              <button className="bg-[#A21C5D] text-white px-5 py-3 rounded-md text-sm font-medium hover:opacity-90 transition">
                Learn More →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
