export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-cream">
      <div className="max-w-4xl mx-auto px-4 md:px-8 py-12">
        <h1 className="font-heading font-black text-3xl md:text-4xl text-spice-900 uppercase mb-6">
          Privacy Policy
        </h1>

        <div className="space-y-6 text-sm md:text-base text-spice-700 leading-relaxed">
          <p>
            HaldiBliss respects your privacy and is committed to protecting your personal information.
            This policy explains what we collect, how we use it, and your choices.
          </p>

          <section>
            <h2 className="font-heading font-bold text-xl text-spice-900 mb-2">Information We Collect</h2>
            <p>
              We may collect details such as your name, phone number, email address, shipping address,
              and order history when you use our website or place an order.
            </p>
          </section>

          <section>
            <h2 className="font-heading font-bold text-xl text-spice-900 mb-2">How We Use Information</h2>
            <p>
              We use your information to process orders, provide customer support, send order updates,
              improve our services, and comply with legal obligations.
            </p>
          </section>

          <section>
            <h2 className="font-heading font-bold text-xl text-spice-900 mb-2">Sharing of Information</h2>
            <p>
              We do not sell your personal data. We may share limited information with trusted service
              providers (such as shipping and payment partners) only to fulfill your orders and operate
              our business.
            </p>
          </section>

          <section>
            <h2 className="font-heading font-bold text-xl text-spice-900 mb-2">Data Security</h2>
            <p>
              We take reasonable technical and organizational measures to protect your information.
              However, no internet-based service is fully secure.
            </p>
          </section>

          <section>
            <h2 className="font-heading font-bold text-xl text-spice-900 mb-2">Your Rights</h2>
            <p>
              You may request correction or deletion of your personal information, subject to legal and
              operational requirements.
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
