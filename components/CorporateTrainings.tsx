import Image from "next/image";

export default function CorporateTrainings() {
  return (
    <section className="w-full py-20 bg-[#F5F5F5]">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-14 items-center">

        {/* LEFT CONTENT */}
        <div>
          <h2 className="text-3xl md:text-4xl font-semibold text-gray-900">
            Corporate Trainings
          </h2>

          <p className="mt-5 text-gray-600 text-sm md:text-base leading-relaxed max-w-lg">
            Empower your team with our customised Corporate Training programs designed
            to address the unique needs and objectives of your organisation. Our expert
            facilitators work closely with your team to deliver tailored learning
            experiences that align with your company&apos;s goals and values.
          </p>

          {/* LIST */}
          <ul className="mt-6 space-y-2 text-gray-800 text-sm md:text-base">
            <li className="flex gap-2">
              <span className="text-[#A21C5D]">♦</span>
              Leadership Training
            </li>
            <li className="flex gap-2">
              <span className="text-[#A21C5D]">♦</span>
              Strategic Planning and Implementation
            </li>
            <li className="flex gap-2">
              <span className="text-[#A21C5D]">♦</span>
              Project Management
            </li>
            <li className="flex gap-2">
              <span className="text-[#A21C5D]">♦</span>
              Sustainability Training
            </li>
            <li className="flex gap-2">
              <span className="text-[#A21C5D]">♦</span>
              Customised Training
            </li>
          </ul>
        </div>

        {/* RIGHT IMAGE */}
        <div className="flex justify-center md:justify-end">
          <div className="w-full max-w-md">
            <Image
              src="/images/frame2.jpg"
              alt="Corporate Trainings"
              width={500}
              height={350}
              className="rounded-lg object-cover w-full h-auto"
            />
          </div>
        </div>

      </div>
    </section>
  );
}
