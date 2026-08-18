import React from 'react';
import SectionErrorBoundary from '@/components/ui/SectionErrorBoundary';

export default function ContactSection(): React.JSX.Element {
  return (
    <div id="contact" data-webild-section="contact" data-section="contact">
  <SectionErrorBoundary name="contact">
    <section className="relative w-full bg-background text-foreground py-20 border-t border-accent/20">
      <div className="w-content-width mx-auto">
        <div className="text-center max-w-xl mx-auto mb-12">
          <span className="inline-block text-xs font-mono tracking-widest text-primary-cta uppercase px-3 py-1 bg-primary-cta/10 border border-primary-cta/20 rounded mb-4">
            CONTACT
          </span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight uppercase mb-4 text-foreground">
            GET IN TOUCH
          </h2>
          <p className="text-accent text-base md:text-lg leading-relaxed">
            Questions about the HAKI Collection, wholesale inquiries, or collabs — reach out.
          </p>
        </div>

        <div className="max-w-xl mx-auto card bg-card border border-accent/20 p-6 md:p-8 rounded-lg">
          <form
            action="https://formsubmit.co/kakuseiapparel@gmail.com"
            method="POST"
            className="space-y-5"
          >
            <input type="hidden" name="_captcha" value="false" />
            <input type="hidden" name="_template" value="table" />
            <input type="hidden" name="_subject" value="New Contact Form Submission - Kakusei Apparel" />

            <div>
              <label htmlFor="name" className="block text-xs font-mono uppercase tracking-wider text-accent mb-2">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                placeholder="Your Name"
                className="w-full bg-background border border-accent/30 rounded px-4 py-3 text-foreground placeholder:text-accent/50 focus:outline-none focus:border-primary-cta transition-colors text-sm"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-xs font-mono uppercase tracking-wider text-accent mb-2">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                placeholder="your@email.com"
                className="w-full bg-background border border-accent/30 rounded px-4 py-3 text-foreground placeholder:text-accent/50 focus:outline-none focus:border-primary-cta transition-colors text-sm"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-xs font-mono uppercase tracking-wider text-accent mb-2">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={4}
                placeholder="How can we help?"
                className="w-full bg-background border border-accent/30 rounded px-4 py-3 text-foreground placeholder:text-accent/50 focus:outline-none focus:border-primary-cta transition-colors text-sm resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-primary-cta text-primary-cta-text font-bold tracking-wider text-sm uppercase py-3.5 rounded hover:opacity-90 transition-opacity cursor-pointer mt-2"
            >
              SEND
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-accent/20 text-center">
            <p className="text-sm text-accent">
              Or reach us on TikTok{" "}
              <a
                href="https://www.tiktok.com/@kakuseiapparel"
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground underline font-medium hover:text-primary-cta transition-colors"
              >
                @kakuseiapparel
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  </SectionErrorBoundary>
</div>
  );
}