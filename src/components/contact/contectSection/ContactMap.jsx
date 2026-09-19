import { MapPin, Clock, Phone, Navigation } from "lucide-react";

export default function ContactMap() {
  return (
    <div className="flex flex-col gap-4 border border-gray-200 rounded-2xl overflow-hidden bg-white">
      {/* Map iframe */}
      <div className="w-full h-44 relative">
        <iframe
          title="CareerHub HQ"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.0!2d-122.3965!3d37.7879!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085807c3e84d84b%3A0x3e43a5e6e71ff9c3!2s350%20Mission%20St%2C%20San%20Francisco%2C%20CA%2094105!5e0!3m2!1sen!2sus!4v1"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="grayscale"
        />
        {/* Map label overlay */}
        <div className="absolute bottom-2 left-2 flex items-center gap-1.5 bg-white rounded-lg px-3 py-1.5 shadow-md text-xs font-medium text-heading">
          <MapPin className="w-3.5 h-3.5 text-button shrink-0" />
          CareerHub Global HQ • San Francisco
        </div>
      </div>

      {/* Content */}
      <div className="px-5 pb-5 flex flex-col gap-4">
        {/* Title + badge */}
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="font-bold text-heading text-base">
              San Francisco Campus
            </h3>
            <p className="text-sm text-over mt-0.5">
              350 Mission Street, Floor 18
              <br />
              Financial District, SF 94105
            </p>
          </div>
          <span className="text-[10px] font-semibold bg-gray-100 text-content px-2.5 py-1 rounded-full shrink-0">
            HQ • Pacific Time
          </span>
        </div>

        {/* Info grid */}
        <div className="grid grid-cols-2 gap-3">
          <div className="flex flex-col gap-0.5">
            <div className="flex items-center gap-1.5 text-xs text-over">
              <Phone className="w-3.5 h-3.5 shrink-0" />
              Front Desk
            </div>
            <p className="text-sm font-medium text-heading">
              +1 (415) 890-2100
            </p>
          </div>
          <div className="flex flex-col gap-0.5">
            <div className="flex items-center gap-1.5 text-xs text-over">
              <Clock className="w-3.5 h-3.5 shrink-0" />
              Visitor Hours
            </div>
            <p className="text-sm font-medium text-heading">
              9:00 AM – 5:30 PM PST
            </p>
          </div>
        </div>

        {/* Directions button */}
        <a
          href="https://maps.google.com/?q=350+Mission+Street+San+Francisco"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 border border-gray-200 rounded-xl py-2.5 text-sm font-medium text-heading hover:bg-gray-50 transition-colors"
        >
          <Navigation className="w-4 h-4 text-button" />
          Get Walking & Transit Directions
        </a>

        {/* SLA Banner */}
        <div className="flex items-start gap-3 bg-indigo-50 rounded-xl p-4">
          <div className="w-9 h-9 rounded-lg bg-button flex items-center justify-center shrink-0">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="w-5 h-5 text-white"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
          </div>
          <div>
            <p className="text-sm font-bold text-button">
              Enterprise SLA Backing
            </p>
            <p className="text-xs text-button/70 leading-relaxed mt-0.5">
              Scale customers with dedicated account managers receive 15-minute
              SLA response guarantees through our premium pipeline.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
