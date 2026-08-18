import React from 'react';
import { Star, CheckCircle2 } from 'lucide-react';
import SectionErrorBoundary from '@/components/ui/SectionErrorBoundary';

export default function ReviewsSection(): React.JSX.Element {
  const reviews = [
    {
      name: "Marcus V.",
      handle: "@marcus_v",
      tag: "Verified Buyer",
      rating: 5,
      review: "The heavy construction and puff embroidery on the HAKI collection exceeded expectations. Perfect fit for oversized streetwear layering.",
      product: "HAKI 001 Cap"
    },
    {
      name: "Ren T.",
      handle: "@ren_tokyo",
      tag: "Verified Buyer",
      rating: 5,
      review: "Clean aesthetic and premium materials. You can tell real attention went into the stitching and brim structure. 10/10.",
      product: "HAKI 002 Trucker"
    },
    {
      name: "Elena K.",
      handle: "@elena_fits",
      tag: "Verified Buyer",
      rating: 5,
      review: "Drop sold out quick so glad I snagged one. The silhouette is top tier and pairs effortlessly with military jackets.",
      product: "HAKI 003 Cloud"
    }
  ];

  return (
    <div id="reviews" data-webild-section="reviews" data-section="reviews">
      <SectionErrorBoundary name="reviews">
        <section className="relative w-full py-20 bg-background text-foreground border-t border-accent/20">
          <div className="w-content-width mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <span className="inline-block text-xs font-mono tracking-widest text-primary-cta uppercase px-3 py-1 bg-primary-cta/10 border border-primary-cta/20 rounded mb-4">
                COMMUNITY FEEDBACK
              </span>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight uppercase mb-4 text-foreground">
                STREET TESTED
              </h2>
              <p className="text-accent text-base md:text-lg">
                Real reviews from verified buyers across the globe wearing the HAKI collection.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {reviews.map((rev, index) => (
                <div key={index} className="card bg-card border border-accent/20 p-6 rounded-lg flex flex-col justify-between hover:border-primary-cta/40 transition-colors">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-1 text-primary-cta">
                        {[...Array(rev.rating)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-current" />
                        ))}
                      </div>
                      <span className="text-xs font-mono text-accent flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5 text-primary-cta" /> {rev.tag}
                      </span>
                    </div>
                    <p className="text-foreground/90 text-sm md:text-base leading-relaxed mb-6 italic">
                      "{rev.review}"
                    </p>
                  </div>
                  <div className="pt-4 border-t border-accent/20 flex justify-between items-end">
                    <div>
                      <div className="font-semibold text-sm text-foreground">{rev.name}</div>
                      <div className="text-xs text-accent">{rev.handle}</div>
                    </div>
                    <span className="text-2xs font-mono px-2 py-1 bg-background border border-accent/30 rounded text-accent">
                      {rev.product}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 text-center">
              <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-card border border-accent/30 text-sm text-accent">
                <span className="w-2 h-2 rounded-full bg-primary-cta animate-pulse"></span>
                <span>Average 4.9/5 Rating across 150+ verified orders</span>
              </div>
            </div>
          </div>
        </section>
      </SectionErrorBoundary>
    </div>
  );
}