export default function ReturnPolicyPage() {
  return (
    <div className="min-h-screen bg-cream">
      <div className="max-w-4xl mx-auto px-4 md:px-8 py-12">
        <h1 className="font-heading font-black text-3xl md:text-4xl text-spice-900 uppercase mb-6">
          Return Policy
        </h1>

        <div className="space-y-6 text-sm md:text-base text-spice-700 leading-relaxed">
          <p>
            We want you to be satisfied with your HaldiBliss purchase. This page outlines our standard
            return and refund terms.
          </p>

          <section>
            <h2 className="font-heading font-bold text-xl text-spice-900 mb-2">Return Window</h2>
            <p>
              Return requests must be raised within 7 days of delivery. Products must be unopened,
              unused, and in original packaging.
            </p>
          </section>

          <section>
            <h2 className="font-heading font-bold text-xl text-spice-900 mb-2">Non-Returnable Items</h2>
            <p>
              Opened consumables, used items, and products damaged due to misuse are not eligible for
              return unless the issue is due to transit damage or a fulfillment error.
            </p>
          </section>

          <section>
            <h2 className="font-heading font-bold text-xl text-spice-900 mb-2">Damaged or Incorrect Orders</h2>
            <p>
              If you receive a damaged or incorrect product, contact us within 48 hours with order details
              and clear photos so we can arrange a replacement or refund.
            </p>
          </section>

          <section>
            <h2 className="font-heading font-bold text-xl text-spice-900 mb-2">Refund Processing</h2>
            <p>
              Approved refunds are processed to the original payment method (or via agreed method for COD)
              within 5-10 business days.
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
