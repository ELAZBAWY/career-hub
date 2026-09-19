import ContactForm from "./ContactForm";
import ContactFAQ from "./ContactFAQ";
import ContactMap from "./ContactMap";

export default function ContactSection() {
  return (
    <section className="w-full max-w-8xl mx-auto px-6 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        {/* Left — Form */}
        <div className="">
          <ContactForm />
        </div>
        {/* Right — FAQ + Map */}
        <div className="flex flex-col gap-6">
          <ContactFAQ />
          <ContactMap />
        </div>
      </div>
    </section>
  );
}
