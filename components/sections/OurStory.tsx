import { FadeUpWhenVisible } from "@/components/ui/motion";

export function OurStory() {
  return (
    <section className="py-24 px-5 md:px-8 bg-cream">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Text */}
        <FadeUpWhenVisible>
          <p className="text-terracotta text-xs font-semibold uppercase tracking-[0.3em] mb-4">
            Our Story
          </p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-charcoal leading-tight mb-6">
            Like Eating at
            <br />
            Family's House
          </h2>
          <div className="space-y-4 text-charcoal/70 text-base leading-relaxed">
            <p>
              Hidang KL was born from a simple belief: that the most satisfying
              meal you'll ever have is the one made with love in someone's home
              kitchen, shared around the same table.
            </p>
            <p>
              We brought that belief into a converted old bungalow in the heart
              of KL — restored to its warm, worn-in character, filled with
              rattan chairs, teak tables, local batik, and the smell of
              something slow-cooking in the back.
            </p>
            <p>
              Every recipe on our menu is an heirloom — passed down through
              generations, refined by memory, and cooked the way it has always
              been cooked: from scratch, to order, with care.
            </p>
          </div>
        </FadeUpWhenVisible>

        {/* Image placeholder */}
        <FadeUpWhenVisible delay={0.15}>
          <div className="relative">
          <div className="relative rounded-3xl overflow-hidden aspect-[4/5] bg-gradient-to-br from-wood via-wood-light to-terracotta shadow-xl">
            {/* Bungalow interior placeholder */}
            <div className="absolute inset-0 flex flex-col items-center justify-end p-8">
              <div
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(0deg, transparent 0px, transparent 3px, rgba(245,237,224,0.15) 3px, rgba(245,237,224,0.15) 4px)",
                }}
              />
              {/* Decorative "window light" */}
              <div
                className="absolute top-0 right-8 w-20 h-full opacity-30"
                style={{
                  background: "linear-gradient(180deg, #D4832A 0%, transparent 50%)",
                }}
              />
              <div className="relative z-10 text-center">
                <p className="font-heading text-cream/80 text-lg italic">
                  "Converted old bungalow"
                </p>
                <p className="text-cream/40 text-xs mt-1">
                  [Interior photography placeholder]
                </p>
              </div>
            </div>
          </div>

          {/* Floating badge */}
          <div className="absolute -bottom-4 -left-4 w-28 h-28 rounded-full bg-terracotta flex flex-col items-center justify-center text-center shadow-lg">
            <p className="font-heading text-cream text-2xl font-bold leading-none">72K</p>
            <p className="text-cream/75 text-[10px] mt-0.5 leading-tight">Instagram<br />followers</p>
          </div>
          </div>
        </FadeUpWhenVisible>
      </div>
    </section>
  );
}
