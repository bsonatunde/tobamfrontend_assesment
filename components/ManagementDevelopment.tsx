import Image from "next/image";

export default function ManagementDevelopment() {
  return (
    <section className="w-full py-20 bg-[#4B0F2F]">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
        {/* LEFT IMAGE */}
        <div className="flex justify-center md:justify-start">
          <div className="relative w-full max-w-md h-[320px] md:h-[420px] overflow-hidden rounded-xl">
            <Image
              src="/images/frame5.jpg"
              alt="Management Development"
              fill
              className="object-cover"
            />
          </div>
        </div>

        {/* RIGHT CONTENT */}
        <div className="text-white">
          <h2 className="text-3xl md:text-4xl font-semibold">
            Management Development Program
          </h2>

          <p className="mt-4 text-sm md:text-base text-gray-200 leading-relaxed max-w-md">
            Tobams Group offers a comprehensive Management Development Program
            designed to equip corporate organizations with high-performing leadership
            teams. Our programs focus on improving productivity, enhancing leadership
            skills, and fostering organizational growth.
          </p>

          <div className="mt-8 space-y-3">
            <div className="bg-[#6A1B44] px-4 py-3 rounded-md flex items-center gap-3">
              <span>⚡</span>
              <p className="text-sm">Enhanced Leadership Skills</p>
            </div>
            <div className="bg-[#6A1B44] px-4 py-3 rounded-md flex items-center gap-3">
              <span>⚡</span>
              <p className="text-sm">Improved Employee Engagement</p>
            </div>
            <div className="bg-[#6A1B44] px-4 py-3 rounded-md flex items-center gap-3">
              <span>⚡</span>
              <p className="text-sm">Stronger Organizational Culture</p>
            </div>
            <div className="bg-[#6A1B44] px-4 py-3 rounded-md flex items-center gap-3">
              <span>⚡</span>
              <p className="text-sm">Sustainable Growth</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
