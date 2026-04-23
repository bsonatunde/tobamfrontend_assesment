import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative h-[520px] overflow-hidden">
      <Image
        src="/images/frame1.png"
        alt="hero"
        fill
        className="absolute inset-0 object-cover"
      />
      <div className="absolute inset-0 bg-black/60" />
      <div className="relative z-10 h-full flex items-center">
        <div className="mx-auto w-full max-w-3xl px-6 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-gray-200">
            What We Do
          </p>
          <h1 className="mt-4 text-3xl md:text-5xl font-bold leading-tight text-white">
            Training and Development
          </h1>
          <p className="mt-5 text-sm md:text-base text-gray-200">
            Our comprehensive range of programs and resources is designed to
            enhance skills and drive measurable performance across teams.
          </p>
          <button className="mt-8 px-8 py-3 bg-[#A21C5D] rounded-full text-sm md:text-base shadow-lg shadow-[#A21C5D]/30 hover:bg-[#51102f] transition">
            Book a Consultation
          </button>
        </div>
      </div>
    </section>
  );
}
