"use client";

import Image from "next/image";

export default function Testimonials() {
  return (
    <section className="w-full py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* TITLE */}
        <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 text-center">
          Testimonials
        </h2>

        {/* CARDS */}
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {/* CARD */}
          <div className="bg-[#FAFAFA] p-6 rounded-xl shadow-sm hover:shadow-md transition">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-200">
                <Image
                  src="/images/user1.png"
                  alt="user"
                  width={40}
                  height={40}
                  className="object-cover"
                />
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900">Ada Yusuf</p>
                <p className="text-xs text-gray-500">HR Manager</p>
              </div>
            </div>
            <p className="mt-4 text-sm text-gray-600 leading-relaxed">
              Working with Tobams Group on our website was a breeze. They
              understood our vision and translated it into a beautiful online
              space. Highly recommend their services.
            </p>
          </div>

          {/* CARD */}
          <div className="bg-[#FAFAFA] p-6 rounded-xl shadow-sm hover:shadow-md transition">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-200">
                <Image
                  src="/images/user2.png"
                  alt="user"
                  width={40}
                  height={40}
                  className="object-cover"
                />
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900">John Daniels</p>
                <p className="text-xs text-gray-500">Marketing Lead</p>
              </div>
            </div>
            <p className="mt-4 text-sm text-gray-600 leading-relaxed">
              Tobams Group’s Digital Marketing strategies have elevated our brand
              visibility. A pleasure to collaborate with.
            </p>
          </div>

          {/* CARD */}
          <div className="bg-[#FAFAFA] p-6 rounded-xl shadow-sm hover:shadow-md transition">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-200">
                <Image
                  src="/images/user3.png"
                  alt="user"
                  width={40}
                  height={40}
                  className="object-cover"
                />
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900">Chioma Nwankwo</p>
                <p className="text-xs text-gray-500">Operations Manager</p>
              </div>
            </div>
            <p className="mt-4 text-sm text-gray-600 leading-relaxed">
              Tobams Group has been instrumental in our growth. The training
              sessions were insightful and impactful. Reliable and straightforward.
            </p>
          </div>
        </div>

        {/* ARROWS (BOTTOM RIGHT) */}
        <div className="mt-6 flex justify-end gap-3">
          <button className="w-8 h-8 flex items-center justify-center border rounded-full hover:bg-gray-100 transition">
            ←
          </button>
          <button className="w-8 h-8 flex items-center justify-center border rounded-full hover:bg-gray-100 transition">
            →
          </button>
        </div>
      </div>
    </section>
  );
}
