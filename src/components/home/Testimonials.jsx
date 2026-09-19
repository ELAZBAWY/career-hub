import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    name: "Elena Rostova",
    role: "Staff Engineer at Supabase",
    image: "/Images/user.png",
    text: `"I secured three tier-1 engineering interviews within 5 days of joining CareerHub. The salary visibility saved me weeks of fruitless conversations."`,
  },
  {
    name: "Marcus Chen",
    role: "Lead Product Designer at Raycast",
    image: "/Images/user.png",
    text: `"The direct response rate here is unprecedented. Applied directly to the Head of Design, had an intro call the next morning, and accepted my dream offer."`,
  },
  {
    name: "Dr. Aris Vance",
    role: "Principal AI Scientist at Cohere",
    image: "/Images/user.png",
    text: `"As a machine learning researcher, legacy job boards are noisy and irrelevant. CareerHub matches technical nuances with zero noise."`,
  },
];

export default function Testimonials() {
  return (
    <section className="bg-[#f3f5f7] px-6 py-12">
      <div className="mx-auto max-w-[1440px]">
        {/* Header */}
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-button">
              Placed Leaders
            </p>

            <h2 className="text-3xl font-bold tracking-tight text-heading">
              From Discovery to Offer Letter
            </h2>
          </div>

          {/* Arrows */}
          <div className="flex gap-1">
            <button
              aria-label="Previous testimonial"
              className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-heading shadow-sm transition hover:bg-button hover:text-white"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <button
              aria-label="Next testimonial"
              className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-heading shadow-sm transition hover:bg-button hover:text-white"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <article
              key={testimonial.name}
              className="flex min-h-[166px] flex-col justify-between rounded-xl bg-white p-5 shadow-sm"
            >
              <div>
                {/* Stars */}
                <div className="mb-2 flex gap-0.5 text-button">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <span key={star} className="text-sm">
                      ★
                    </span>
                  ))}
                </div>

                {/* Quote */}
                <p className="text-[12px] italic leading-[18px] text-content">
                  {testimonial.text}
                </p>
              </div>

              {/* User */}
              <div className="mt-5 flex items-center gap-3">
                <Image
                  src={testimonial.image}
                  alt={testimonial.name}
                  width={38}
                  height={38}
                  className="h-[38px] w-[38px] rounded-full object-cover"
                />

                <div>
                  <h3 className="text-[11px] font-bold text-heading">
                    {testimonial.name}
                  </h3>

                  <p className="text-[9px] text-content">{testimonial.role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
