import Image from "next/image";

const capacityItems = [
  "Workforce Development",
  "Organisational Capacity Building",
  "Leadership & Management Training",
  "Public Sector Development",
  "Entrepreneurship Development",
];

export default function CapacityDevelopment() {
  return (
    <section className="py-16 px-6 bg-[#F9F6F7]">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        {/* LEFT CONTENT */}
        <div>
          <h2 className="text-xl md:text-2xl font-semibold text-[#2B0D1F] mb-4">
            Capacity Development
          </h2>

          <p className="text-sm text-gray-600 leading-relaxed mb-5">
            We empower individuals, organisations, and institutions with the
            knowledge, skills, and tools required to achieve sustainable growth
            and long-term success. Our capacity development programs are tailored
            to meet the evolving demands of today’s dynamic environment.
          </p>

          {/* LIST */}
          <ul className="space-y-3 text-sm text-gray-700">
            {capacityItems.map((item) => (
              <li key={item} className="flex items-start gap-2 leading-6">
                <span className="text-[#A21C5D] mt-[2px]">♦</span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* RIGHT IMAGE */}
        <div className="relative w-full h-[260px] md:h-[320px] overflow-hidden rounded-lg">
          <Image
            src="/images/frame4.jpg"
            alt="Capacity Development"
            fill
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
