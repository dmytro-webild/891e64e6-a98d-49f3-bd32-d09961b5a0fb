import React from 'react';
import SectionErrorBoundary from '@/components/ui/SectionErrorBoundary';

export default function LogosSection(): React.JSX.Element {
  const mediaFeatures = [
    { name: "HYPEBEAST", tag: "FEATURED" },
    { name: "COMPLEX", tag: "EDITORIAL" },
    { name: "HIGHSNOBIETY", tag: "SELECTS" },
    { name: "GQ", tag: "STREETWEAR" },
    { name: "VOGUE JAPAN", tag: "ESSENTIALS" }
  ];

  const badges = [
    "100% HEAVYWEIGHT COTTON",
    "LIMITED RUN DROPS",
    "WORLDWIDE EXPRESS SHIPPING",
    "CUSTOM CRAFTED"
  ];

  return (
    <div id="logos" data-webild-section="logos" data-section="logos">
      <SectionErrorBoundary name="logos">
        <section className="relative w-full bg-background text-foreground py-12 border-t border-b border-accent/20 overflow-hidden">
          <div className="w-content-width mx-auto">
            <p className="text-center text-2xs font-mono uppercase tracking-[0.25em] text-accent mb-8">
              AS FEATURED IN & MEDIA PARTNERS
            </p>
            
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-6 items-center justify-center">
              {mediaFeatures.map((media, idx) => (
                <div 
                  key={idx} 
                  className="card bg-card border border-accent/20 rounded py-4 px-6 text-center flex flex-col items-center justify-center hover:border-primary-cta/50 transition-all group"
                >
                  <span className="font-extrabold text-base md:text-lg tracking-wider text-foreground group-hover:text-primary-cta transition-colors font-mono uppercase">
                    {media.name}
                  </span>
                  <span className="text-[10px] font-mono tracking-widest text-accent mt-1 uppercase">
                    {media.tag}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-accent/10 flex flex-wrap items-center justify-center gap-6 md:gap-12 text-xs font-mono text-accent">
              {badges.map((badge, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary-cta"></span>
                  <span className="tracking-wider">{badge}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </SectionErrorBoundary>
    </div>
  );
}