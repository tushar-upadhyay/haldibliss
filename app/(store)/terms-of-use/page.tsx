export default function TermsOfUsePage() {
  return (
    <div className="min-h-screen bg-cream">
      <div className="max-w-4xl mx-auto px-4 md:px-8 py-12">
        <h1 className="font-heading font-black text-3xl md:text-4xl text-spice-900 uppercase mb-6">
          Terms of Use
        </h1>

        <div className="space-y-6 text-sm md:text-base text-spice-700 leading-relaxed">
          <p>
            By accessing or using HaldiBliss, you agree to these Terms of Use. If you do not agree, please
            do not use the website.
          </p>

          <section>
            <h2 className="font-heading font-bold text-xl text-spice-900 mb-2">Use of Website</h2>
            <p>
              You agree to use this website only for lawful purposes and in a way that does not infringe
              the rights of others or restrict their use of the website.
            </p>
          </section>

          <section>
            <h2 className="font-heading font-bold text-xl text-spice-900 mb-2">Product Information</h2>
            <p>
              We aim for accurate product descriptions and pricing, but errors may occur. We reserve the
              right to correct mistakes and update information without prior notice.
            </p>
          </section>

          <section>
            <h2 className="font-heading font-bold text-xl text-spice-900 mb-2">Orders and Payments</h2>
            <p>
              Placing an order does not guarantee acceptance. We may refuse or cancel orders due to stock,
              pricing errors, or suspected fraud.
            </p>
          </section>

          <section>
            <h2 className="font-heading font-bold text-xl text-spice-900 mb-2">Intellectual Property</h2>
            <p>
              All content on this website, including text, visuals, branding, and code, is owned by
              HaldiBliss or its licensors and may not be used without permission.
            </p>
          </section>

          <section>
            <h2 className="font-heading font-bold text-xl text-spice-900 mb-2">Limitation of Liability</h2>
            <p>
              HaldiBliss is not liable for indirect or consequential damages arising from use of this
              website or products, to the maximum extent permitted by law.
            </p>
          </section>

          <p className="text-xs text-spice-500">
            Last updated: March 2, 2026
          </p>
        </div>
      </div>
    </div>
  );
}
