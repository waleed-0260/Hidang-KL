import { FadeUpWhenVisible } from "@/components/ui/motion";
import { Star, Heart, Users, Clock } from "lucide-react";

const STATS = [
  {
    icon: Star,
    value: "4.3★",
    label: "Average Rating",
    sub: "1,400+ reviews",
  },
  {
    icon: Heart,
    value: "72K+",
    label: "Instagram Followers",
    sub: "@hidangkl",
  },
  {
    icon: Users,
    value: "Family-Style",
    label: "Dulang Dining",
    sub: "Shared tray service",
  },
  {
    icon: Clock,
    value: "11am – 10pm",
    label: "Open Daily",
    sub: "Closed Fridays",
  },
];

export function TrustStrip() {
  return (
    <section className="py-16 px-5 md:px-8 bg-wood text-cream">
      <div className="max-w-5xl mx-auto">
        <FadeUpWhenVisible>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {STATS.map(({ icon: Icon, value, label, sub }) => (
              <div key={label} className="flex flex-col items-center gap-2">
                <Icon size={22} className="text-cream/50 mb-1" />
                <p className="font-heading text-2xl md:text-3xl font-bold text-cream leading-none">
                  {value}
                </p>
                <p className="text-cream/80 text-sm font-medium">{label}</p>
                <p className="text-cream/45 text-xs">{sub}</p>
              </div>
            ))}
          </div>
        </FadeUpWhenVisible>
      </div>
    </section>
  );
}
