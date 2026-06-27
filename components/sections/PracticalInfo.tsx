import { FadeUpWhenVisible } from "@/components/ui/motion";
import { Clock, MapPin, CarFront, DoorOpen, Compass, Users } from "lucide-react";

const INFO = [
  {
    icon: Clock,
    title: "Opening Hours",
    lines: ["Daily 11am – 10pm", "Closed every Friday"],
  },
  {
    icon: MapPin,
    title: "Location",
    lines: ["20, Jalan Mesra, Off Jalan Damai", "55000 Kuala Lumpur"],
  },
  {
    icon: CarFront,
    title: "Parking",
    lines: ["Ample parking on-site", "Street parking nearby"],
  },
  {
    icon: DoorOpen,
    title: "Seating",
    lines: ["A/C indoor dining", "Shaded outdoor terrace"],
  },
  {
    icon: Users,
    title: "Private Dining",
    lines: ["Private room available", "Events, weddings & corporate"],
  },
  {
    icon: Compass,
    title: "Facilities",
    lines: ["Surau on-site", "Fully halal kitchen"],
  },
];

export function PracticalInfo() {
  return (
    <section className="py-24 px-5 md:px-8 bg-cream-dark">
      <div className="max-w-5xl mx-auto">
        <FadeUpWhenVisible className="text-center mb-14">
          <p className="text-terracotta text-xs font-semibold uppercase tracking-[0.3em] mb-3">
            Visit Us
          </p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-charcoal">
            Good to Know
          </h2>
        </FadeUpWhenVisible>

        <FadeUpWhenVisible delay={0.1}>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
            {INFO.map(({ icon: Icon, title, lines }) => (
              <div
                key={title}
                className="bg-white rounded-2xl p-6 flex flex-col gap-3 border border-wood/10 shadow-sm"
              >
                <div className="w-10 h-10 rounded-xl bg-terracotta/10 flex items-center justify-center">
                  <Icon size={18} className="text-terracotta" />
                </div>
                <p className="font-heading font-bold text-charcoal text-base">{title}</p>
                <div className="text-charcoal/60 text-sm leading-relaxed">
                  {lines.map((l) => (
                    <p key={l}>{l}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </FadeUpWhenVisible>
      </div>
    </section>
  );
}
