import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import './TermsAndConditions.css'

export default function TermsAndConditions() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <main className="legal-page">
      <div className="legal-container">
        <nav className="legal-breadcrumb" aria-label="Breadcrumb">
          <Link to="/" className="legal-back-link">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M19 12H5" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
            <span>Back to Home</span>
          </Link>
          <span className="legal-crumb-sep">/</span>
          <span className="legal-crumb-current">Terms and Conditions</span>
        </nav>

        <header className="legal-header">
          <p className="legal-eyebrow">Legal &amp; Governance</p>
          <h1 className="legal-title">Terms and Conditions</h1>
        </header>

        <article className="legal-card">
          <section className="legal-section">
            <h2>1. Acceptance</h2>
            <p>
              Welcome. The services and products provided by Quran Project are subject to
              the following Terms of Service, which may be altered by us from time to time
              without notice. When using the Quran Project website or any of its services,
              you and Quran Project shall be subject to any posted guidelines or rules
              applicable to such services which may be posted from time to time. All such
              guidelines or rules are hereby incorporated by reference into the Terms of
              Service.
            </p>
            <p>
              Quran Project currently provides users with access to a large collection of
              resources. You agree that the services may include certain communications from
              Quran Project, such as service announcements and administrative messages, and
              that these communications are considered part of Quran Project membership. By
              creating an account, your contact information is collected and stored in our
              internal marketing database in accordance with our privacy policy. We do not
              disclose or share your contact details with any third party.
            </p>
          </section>

          <section className="legal-section">
            <h2>2. Terms of Your Registration</h2>
            <p>
              In consideration of your use of the Service, you agree to: (a) provide true,
              accurate, current and complete information about yourself as prompted by the
              Service&apos;s registration form (such information being the
              &ldquo;Registration Data&rdquo;) and (b) maintain and promptly update the
              Registration Data to keep it true, accurate, current and complete. If you
              provide any information that is untrue, inaccurate, not current or
              incomplete, or Quran Project has reasonable grounds to suspect that such
              information is untrue, inaccurate, not current or incomplete, Quran Project
              has the right to suspend or terminate your account and refuse any and all
              current or future use of the Service (or any portion thereof).
            </p>
          </section>

          <section className="legal-section">
            <h2>3-4. Postage, Packaging, and Delivery</h2>
            <p>
              You understand and acknowledge that, for UK orders, Quran Project will charge
              a postage fee on the products which shall be made clear to you in the
              &ldquo;checkout&rdquo; process. All overseas orders are handled by the Post
              Office via Air mail and bulk orders are dispatched via third party courier
              service providers such as Interparcel or MyHermes. You understand that all
              orders over the minimum standard delivery rate will be weighed and calculated
              using the couriers&apos; calculation processes. Quran Project reserves the
              right to add an additional charge in compliance with current courier rates if
              any order exceeds certain weight limitations. Quran Project makes every effort
              to dispatch goods within 24 hours of payment clearing, but reserves the right
              to exceed the time frame and cannot be held responsible for late deliveries,
              however Quran Project will aim to dispatch orders within our preferred
              time-frame.
            </p>
          </section>

          <section className="legal-section">
            <h2>5. Modifications to Service</h2>
            <p>
              Quran Project reserves the right at any time and from time to time to modify
              or discontinue, temporarily or permanently, the Service (or any part thereof)
              with or without notice. You agree that Quran Project shall not be liable to
              you or to any third party for any modification, suspension or discontinuance
              of the Service.
            </p>
          </section>

          <section className="legal-section">
            <h2>6. Termination</h2>
            <p>
              You agree that Quran Project may terminate your password, account (or any part
              thereof) or use of the Service, and remove and discard any Content within the
              Service, for any reason, including, without limitation, for lack of use or if
              Quran Project deems that you have violated or acted inconsistently with the
              terms of service. Quran Project may also at any time discontinue providing the
              Service, or any part thereof, with or without notice. You agree that any
              termination of your access to the Service under any provision of these Terms
              of Service may be effected without prior notice, and acknowledge and agree
              that Quran Project may immediately deactivate or delete your account and all
              related information and files in your account and/or bar any further access
              to such files or the Service.
            </p>
          </section>

          <section className="legal-section">
            <h2>7. Links</h2>
            <p>
              You acknowledge and agree that Quran Project is not responsible for the
              availability of external sites or resources and third party links, and does
              not endorse and is not responsible or liable for any Content, advertising,
              products, or other materials on or available from such sites or resources. You
              further acknowledge and agree that Quran Project shall not be responsible or
              liable, directly or indirectly, for any damage or loss caused or alleged to
              be caused by or in connection with use of or reliance on any such Content,
              goods or services available on or through any such site or resource.
            </p>
          </section>

          <section className="legal-section">
            <h2>9. Cancellation, Refunds and Returns</h2>
            <p>
              You understand and acknowledge that all goods due to be returned to The Quran
              Project should be returned within 7 working days for a full refund. You
              understand that The Quran Project will only refund items that have not been
              used, remain in their original package and are accompanied with the original
              receipt issued by The Quran Project. Once your order has been dispatched, The
              Quran Project will only refund the total price excluding postage. The Quran
              Project will in its sole discretion decide whether they shall refund or
              accept a refund which is not accompanied by proof of postage. Quran Project
              may amend or alter any of these terms without prior notice to its customers
              or users.
            </p>
          </section>

          <section className="legal-section">
            <h2>General Terms</h2>
            <p>
              Quran Project reserves the right to remove, alter and add sections to the
              terms and conditions at any time as they deem appropriate. By reading and
              agreeing to the terms and conditions you agree to abide by all the terms and
              conditions herein. You also agree that Quran Project may alter any information
              at anytime.
            </p>
          </section>
        </article>
      </div>
    </main>
  )
}