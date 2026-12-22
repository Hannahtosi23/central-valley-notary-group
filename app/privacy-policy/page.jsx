import SiteHeader from "../components/SiteHeader";
import MobileBar from "../components/MobileBar";

export const metadata = {
  title: "Privacy Policy | Central Valley Notary Group",
  description:
    "How Central Valley Notary Group collects, uses, shares, and protects personal information from website visitors and notary clients.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <main>
      <SiteHeader />

      <section className="lp-hero">
        <div className="lp-hero-inner">
          <p className="section-label">Your Information</p>
          <h1>Privacy Policy</h1>
          <p>Effective December 22, 2026</p>
        </div>
      </section>

      <section>
        <div className="lp-body">
          <p>
            Central Valley Notary Group (&ldquo;we,&rdquo; &ldquo;us&rdquo;) provides mobile notary
            and loan signing services in Fresno and the Central Valley. This policy explains what
            personal information we collect through this website and our services, why we collect
            it, and who may receive it.
          </p>

          <h2>Information We Collect</h2>
          <h3>When you contact us or book</h3>
          <p>
            We receive what you choose to send by call, text, email, or online booking. This usually
            includes your name, phone number, email address, appointment location and time, and
            details about your documents. This website has no contact forms or user accounts.
          </p>
          <h3>When we notarize your documents</h3>
          <p>
            California law requires a notary to keep a journal of every notarial act. An entry
            includes the date and time, the type of act and document, your signature, how you were
            identified (such as your ID type, number, and issue or expiration date), and the fee.
            Some documents, including powers of attorney and deeds, also require a thumbprint. We may
            see other personal or financial details in your documents while completing the signing.
          </p>
          <h3>When you visit this website</h3>
          <p>
            Our hosting provider and the outside services that supply our fonts and some images
            receive basic technical information, such as your IP address, browser type, and the
            time of your visit. We do not use advertising or analytics trackers on this website.
          </p>

          <h2>How We Use Information</h2>
          <p>
            We use it to answer questions, schedule and complete appointments, verify identity as
            the law requires, take payment, keep required records, and protect against fraud.
          </p>

          <h2>Who May Receive Information</h2>
          <p>We do not sell personal information. We share it only as needed with:</p>
          <p>
            <strong>The company that hired us for your signing, if there is one.</strong> When a title
            or escrow company, lender, signing service, or attorney books us, they send us your
            details. We return the signed documents to them and let them know the signing status. If
            you hire us yourself, we do not share your information with these companies unless you
            ask us to.
          </p>
          <p>
            <strong>Service providers</strong> for website hosting, email, phone, online booking
            (Calendly), and payment (such as Venmo, PayPal, Zelle, Apple Pay, or a card processor).
            Their own privacy policies apply to information you give them directly.
          </p>
          <p>
            <strong>Others when the law requires it,</strong> such as in response to a subpoena,
            court order, or lawful government request. California law also requires a notary to
            provide a copy of a journal line item to a member of the public who asks in writing and
            names the parties, the type of document, and the month and year it was notarized.
          </p>

          <h2>How Long We Keep Information</h2>
          <p>
            We keep notary journals as California law requires. We keep other information only as
            long as we need it for your appointment, our business records, or legal obligations.
          </p>

          <h2>How We Protect Information</h2>
          <p>
            Notary journals are kept in a locked, secured area under the notary&rsquo;s exclusive
            control. No method of sending or storing information is completely secure, so please do
            not text or email Social Security numbers or full account numbers.
          </p>

          <h2>Your Choices</h2>
          <p>
            You may ask to review, correct, or delete personal information we hold by contacting us
            below. We cannot change or delete notary journal entries or other records the law
            requires us to keep.
          </p>

          <h2>Do Not Track</h2>
          <p>
            We do not track visitors across other websites, so this website does not respond
            differently to browser Do Not Track signals. Outside services we use or link to may
            collect information about your activity over time and across websites under their own
            policies.
          </p>

          <h2>Children</h2>
          <p>
            This website is not directed to children under 13, and we do not knowingly collect
            personal information from them through it.
          </p>

          <h2>Changes to This Policy</h2>
          <p>
            If we make material changes, we will post the updated policy on this page with a new
            effective date.
          </p>

          <h2>Contact Us</h2>
          <p>
            Central Valley Notary Group, Fresno, California
            <br />
            Phone or text: <a href="tel:15593927420">(559) 392-7420</a>
            <br />
            Email: <a href="mailto:hannah@cvnotarygroup.com">hannah@cvnotarygroup.com</a>
          </p>

          <a className="lp-back" href="/">
            &larr; Back to home
          </a>
        </div>
      </section>

      <MobileBar />
    </main>
  );
}
