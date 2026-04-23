import Image from "next/image";

const personalItems = [
  "Leadership Development",
  "Soft Skills Development",
  "Industry Specific Knowledge",
  "Technical Skills Enhancement",
  "Time Management and Productivity",
  "Career Development",
];

export default function PersonalTraining() {
  return (
    <section className="py-16 px-6 bg-white">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        {/* LEFT IMAGE */}
        <div className="relative w-full h-[260px] md:h-[320px] overflow-hidden rounded-lg">
          <Image
            src="/images/frame3.jpg"
            alt="Personalised Individual Training"
            fill
            className="object-cover"
          />
        </div>

        {/* RIGHT CONTENT */}
        <div>
          <h2 className="text-xl md:text-2xl font-semibold text-[#2B0D1F] mb-4">
            Personalised Individual Training
          </h2>

          <p className="text-sm text-gray-600 leading-relaxed mb-5">
            Begin a journey of lifelong learning and professional development
            with Tobams Group&apos;s diverse range of training programs for
            individuals. From soft skills to hard skills and career advancement,
            our courses cover a wide spectrum of topics to meet the evolving
            needs of today&apos;s professionals.
          </p>

          {/* LIST */}
          <ul className="space-y-3 text-sm text-gray-700">
            {personalItems.map((item) => (
              <li key={item} className="flex items-start gap-2 leading-6">
                <span className="text-[#A21C5D] mt-[2px]">♦</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
