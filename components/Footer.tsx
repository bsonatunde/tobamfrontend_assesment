import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-[#2B0D1F] text-white">
      {/* TOP CTA STRIP */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <h2 className="text-lg md:text-xl font-medium">
            Ready to be a part of something extraordinary?
            <br />
            <span className="font-semibold">
              Let’s work together to create a difference
            </span>
          </h2>

          <button className="bg-white text-[#2B0D1F] px-6 py-3 rounded-md text-sm font-medium hover:bg-gray-200 transition">
            Get in Touch
          </button>
        </div>
      </div>

      {/* MAIN FOOTER */}
      <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-5 gap-10">
        {/* BRAND */}
        <div className="md:col-span-2">
          {/* LOGO */}
          <div className="mb-4">
            <Image
              src="/logo.png"
              alt="Tobams Group Logo"
              width={140}
              height={40}
              priority
            />
          </div>
          <p className="text-sm text-gray-300 leading-relaxed mb-6">
            Tobams Group is an innovative consultancy firm empowering individuals
            and organisations with tailored strategies for growth, transformation,
            and development.
          </p>

          {/* SOCIALS */}
          <div className="flex gap-3">
            <div className="w-8 h-8 flex items-center justify-center rounded-full bg-white/10">
              in
            </div>
            <div className="w-8 h-8 flex items-center justify-center rounded-full bg-white/10">
              f
            </div>
            <div className="w-8 h-8 flex items-center justify-center rounded-full bg-white/10">
              x
            </div>
          </div>
        </div>

        {/* WHAT WE DO */}
        <div>
          <h4 className="font-semibold mb-4 text-sm">What We Do</h4>
          <ul className="space-y-2 text-sm text-gray-300">
            <li>Sustainability Services</li>
            <li>Strategy Planning & Implementation</li>
            <li>Tech Talent Solutions</li>
            <li>Training and Development</li>
            <li>IT Consulting Services</li>
            <li>Social Impact</li>
            <li>Talent Recruitment</li>
          </ul>
        </div>

        {/* COMPANY */}
        <div>
          <h4 className="font-semibold mb-4 text-sm">Company</h4>
          <ul className="space-y-2 text-sm text-gray-300">
            <li>About</li>
            <li>Jobs</li>
            <li>Projects</li>
            <li>Our Founder</li>
            <li>Book a Consultation</li>
            <li>Contact Us</li>
            <li>Blog</li>
            <li>FAQs</li>
            <li>Testimonials</li>
          </ul>
        </div>

        {/* SOLUTIONS */}
        <div>
          <h4 className="font-semibold mb-4 text-sm">Solutions</h4>
          <ul className="space-y-2 text-sm text-gray-300">
            <li>Tobams Group Academy</li>
            <li>Hire a Tech Talent</li>
            <li>Campus Ambassadors Program</li>
            <li>Join Our Slack Community</li>
          </ul>
        </div>
      </div>

      {/* OFFICES + CONTACT */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-8 grid md:grid-cols-3 gap-6 text-sm text-gray-300">
          <div>
            <h5 className="text-white font-semibold mb-2">Registered Offices</h5>
            <p>
              United Kingdom
              <br />
              1248191 Paramount for Centre Wood
              <br />
              WC1H 0JR, 20-22 Wenlock Road, London, United Kingdom
            </p>
          </div>

          <div>
            <h5 className="text-white font-semibold mb-2">Nigeria</h5>
            <p>
              RC 1402782. 26B Admiralty Way, Lekki Phase 1,
              <br />
              Lagos, Nigeria
            </p>
          </div>

          <div>
            <h5 className="text-white font-semibold mb-2">Contact Information</h5>
            <p>info@tobamsgroup.com</p>
            <p>+447906607718</p>
          </div>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="border-t border-white/10 text-center text-xs text-gray-400 py-4 px-6 flex flex-col md:flex-row justify-between items-center gap-3">
        <p>Copyright © Tobams Group, 2024. All rights reserved</p>

        <div className="flex gap-4">
          <span>Terms and Conditions</span>
          <span>Privacy Policy</span>
          <span>Cookie Policy</span>
        </div>
      </div>
    </footer>
  );
}
