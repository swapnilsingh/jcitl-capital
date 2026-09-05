import type { Metadata } from "next";
import { Kicker } from "@/components/Kicker";
import { JsonLd } from "@/components/JsonLd";
import { pageMetadata, breadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Terms of Use",
  description:
    "JCiTL's Terms of Use govern access to and use of the jcitl.com website, the group's corporate site for its Advisory, Venture Capital, Private Equity, and M&A practices.",
  path: "/terms-of-use",
});

export default function TermsOfUsePage() {
  return (
    <main className="relative z-10">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Terms of Use", path: "/terms-of-use" },
        ])}
      />

      <section className="border-b border-line">
        <div className="mx-auto max-w-4xl px-6 pb-20 pt-36 sm:pt-44 lg:px-8">
          <Kicker variant="section" className="text-fg">
            Legal
          </Kicker>
          <h1 className="mt-4 font-serif text-4xl text-fg sm:text-5xl lg:text-6xl">
            Terms of Use
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-fg-muted">
            JCiTL (OPC) Private Limited
            <br />
            <span className="text-sm">Effective Date: 15/08/2026</span>
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl space-y-12 px-6 py-20 lg:px-8">
        {/* Introduction */}
        <div className="space-y-4">
          <p className="text-fg leading-relaxed">
            This Terms of Use (&quot;Terms&quot;) is a legally binding
            electronic record in the form of an electronic contract formed
            under Section 10A of the Information Technology Act, 2000, the
            Indian Contract Act, 1872, and the rules and regulations framed
            thereunder, including any amendments thereto. This document does
            not require any physical, digital, or electronic signature.
          </p>

          <p className="text-fg leading-relaxed">
            These Terms govern access to and use of the website located at{" "}
            <a href="https://jcitl.com" className="text-fg underline decoration-from-font underline-offset-4 hover:text-accent">
              https://jcitl.com
            </a>{" "}
            (&quot;Website&quot;), operated by JCiTL (OPC) Private Limited, a
            one person company incorporated under the Companies Act, 2013,
            having its registered office at Ft A-702, SLV Central Park,
            Bidare Agrahara, Bandapura, Bhattarahalli, Bangalore- 560049,
            India. CIN: U70200KA2026OPC222687 (&quot;Company&quot;,
            &quot;JCiTL&quot;, &quot;the Group&quot;, &quot;We&quot;,
            &quot;Us&quot;, or &quot;Our&quot;). The Website is the corporate
            website of JCiTL as a parent group operating across four
            specialist practices: Advisory, Venture Capital, Private Equity,
            and Mergers &amp; Acquisitions.
          </p>

          <div className="rounded-lg bg-bg-secondary p-6">
            <p className="text-sm font-semibold text-fg">
              PLEASE READ THESE TERMS CAREFULLY
            </p>
            <p className="mt-3 text-sm leading-relaxed text-fg">
              BY ACCESSING, BROWSING, OR OTHERWISE USING THE WEBSITE, YOU
              REPRESENT THAT YOU HAVE READ, UNDERSTOOD, AND AGREE TO BE BOUND
              BY THESE TERMS, OUR PRIVACY POLICY (available at{" "}
              <a
                href="https://jcitl.com/privacy-policy"
                className="text-fg underline decoration-from-font underline-offset-4 hover:text-accent"
              >
                https://jcitl.com/privacy-policy
              </a>
              ) AND OUR COOKIE POLICY (available at{" "}
              <a
                href="https://jcitl.com/cookie-policy"
                className="text-fg underline decoration-from-font underline-offset-4 hover:text-accent"
              >
                https://jcitl.com/cookie-policy
              </a>
              ), EACH OF WHICH IS INCORPORATED HEREIN BY REFERENCE. IF YOU DO
              NOT AGREE TO THESE TERMS, YOU MUST IMMEDIATELY DISCONTINUE USE
              OF THE WEBSITE.
            </p>
          </div>
        </div>

        {/* Section 1: Definitions */}
        <div className="space-y-4">
          <h2 className="font-serif text-2xl font-bold text-fg">
            1. Definitions
          </h2>
          <div className="space-y-3 text-fg-muted">
            <p>
              <strong className="text-fg">&quot;Applicable Laws&quot;</strong>{" "}
              means all applicable statutes, enactments, acts of legislature,
              laws, ordinances, rules, bye-laws, regulations, notifications,
              guidelines, policies, directions, directives, and orders of any
              governmental authority, statutory authority, tribunal, board, or
              court of India, including without limitation the Information
              Technology Act, 2000, the Companies Act, 2013, the Indian
              Contract Act, 1872, the Consumer Protection Act, 2019, and the
              Digital Personal Data Protection Act, 2023, as amended from time
              to time.
            </p>

            <p>
              <strong className="text-fg">&quot;Group&quot;</strong> means
              JCiTL and each of its specialist practices, namely Advisory
              (operating under its own brand at{" "}
              <a
                href="https://jcitladvisory.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-fg underline decoration-from-font underline-offset-4 hover:text-accent"
              >
                jcitladvisory.com
              </a>
              ), Venture Capital, Private Equity, and Mergers &amp;
              Acquisitions, together with any affiliate or subsidiary entity
              through which a practice is operated from time to time.
            </p>

            <p>
              <strong className="text-fg">&quot;Content&quot;</strong> means
              all text, graphics, logos, images, video, data, and other
              material made available on the Website.
            </p>

            <p>
              <strong className="text-fg">&quot;Submission&quot;</strong>{" "}
              means any information, enquiry, business plan, pitch material,
              or other content that You submit to Us through the Website&apos;s
              contact form or otherwise in connection with Your use of the
              Website.
            </p>

            <p>
              <strong className="text-fg">&quot;User&quot;</strong>,
              &quot;You&quot;, or &quot;Your&quot; means any individual or
              entity that accesses or uses the Website.
            </p>
          </div>
        </div>

        {/* Section 2: Nature of the Website */}
        <div className="space-y-4">
          <h2 className="font-serif text-2xl font-bold text-fg">
            2. Nature of the Website
          </h2>
          <div className="space-y-3 text-fg-muted">
            <p>
              The Website is an informational, corporate website. It
              describes the Group, its practices, and how to get in touch —
              it does not itself execute transactions, process investments,
              or conclude any agreement between the Group and a User. Any
              engagement with a specific practice of the Group (Advisory,
              Venture Capital, Private Equity, or Mergers &amp; Acquisitions)
              is governed by a separate, definitive agreement entered into
              directly with the relevant practice or entity, and not by these
              Terms.
            </p>

            <p>
              JCiTL Advisory operates under its own brand at{" "}
              <a
                href="https://jcitladvisory.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-fg underline decoration-from-font underline-offset-4 hover:text-accent"
              >
                jcitladvisory.com
              </a>
              , which carries its own terms of use and privacy policy
              governing use of that site and any engagement with that
              practice. These Terms govern only Your use of the jcitl.com
              Website.
            </p>
          </div>
        </div>

        {/* Section 3: Regulatory Disclaimer */}
        <div className="space-y-4">
          <h2 className="font-serif text-2xl font-bold text-fg">
            3. No Investment Advice
          </h2>
          <div className="space-y-3 text-fg-muted">
            <div className="rounded-lg bg-bg-secondary p-6">
              <p className="text-sm leading-relaxed text-fg">
                <strong>
                  NOTHING ON THE WEBSITE CONSTITUTES INVESTMENT ADVICE, A
                  RECOMMENDATION TO BUY, SELL, OR HOLD ANY SECURITY, OR AN
                  OFFER OR SOLICITATION OF ANY SECURITIES TRANSACTION. THE
                  WEBSITE&apos;S DESCRIPTIONS OF EACH PRACTICE ARE GENERAL AND
                  ILLUSTRATIVE ONLY. ANY DECISION TO ENGAGE A PRACTICE OF THE
                  GROUP, TO INVEST, OR TO RAISE FUNDS RESTS ENTIRELY AND
                  EXCLUSIVELY WITH THE RELEVANT PARTY, ON TERMS SEPARATELY
                  NEGOTIATED AND DOCUMENTED.
                </strong>
              </p>
            </div>

            <p>
              Neither the Company nor the Website is registered as an
              Investment Adviser under the SEBI (Investment Advisers)
              Regulations, 2013, or as a Merchant Banker, stockbroker,
              portfolio manager, or alternative investment fund manager under
              Applicable Laws, save to the extent any specific practice of the
              Group holds such registration separately, as disclosed by that
              practice directly to its clients.
            </p>
          </div>
        </div>

        {/* Section 4: Acceptable Use */}
        <div className="space-y-4">
          <h2 className="font-serif text-2xl font-bold text-fg">
            4. Acceptable Use
          </h2>
          <div className="space-y-3 text-fg-muted">
            <p>You agree that You shall not:</p>
            <ul className="list-disc space-y-2 pl-6">
              <li>
                use the Website in any manner that could disable, overburden,
                damage, or impair it, or interfere with any other party&apos;s use
                of the Website;
              </li>
              <li>
                use any robot, spider, scraper, or other automated means to
                access the Website for any purpose without Our express
                written permission;
              </li>
              <li>
                attempt to gain unauthorised access to any portion of the
                Website, other accounts, or computer systems connected to the
                Website;
              </li>
              <li>
                use the Website to transmit any unlawful, defamatory,
                infringing, or fraudulent material; or
              </li>
              <li>
                misrepresent Your identity or affiliation in any Submission or
                communication with Us.
              </li>
            </ul>
          </div>
        </div>

        {/* Section 5: Intellectual Property */}
        <div className="space-y-4">
          <h2 className="font-serif text-2xl font-bold text-fg">
            5. Intellectual Property
          </h2>
          <div className="space-y-3 text-fg-muted">
            <p>
              The Website, including its design, text, graphics, logos, and
              all underlying Content and technology, is the exclusive
              property of the Company (or its licensors) and is protected
              under the Copyright Act, 1957, the Trade Marks Act, 1999, and
              other Applicable Laws. Nothing in these Terms transfers any
              right, title, or interest in the Website or its Content to any
              User. You may view and print pages from the Website for Your own
              personal, non-commercial use, provided You do not modify or
              remove any copyright or proprietary notice.
            </p>
          </div>
        </div>

        {/* Section 6: Submissions */}
        <div className="space-y-4">
          <h2 className="font-serif text-2xl font-bold text-fg">
            6. Submissions Through the Contact Form
          </h2>
          <div className="space-y-3 text-fg-muted">
            <p>
              Where You submit an enquiry, business plan, or other material to
              Us through the Website&apos;s contact form, You represent that You
              have the right to share such material and that doing so does
              not breach any confidentiality obligation owed to a third party.
              We treat Submissions as confidential to the extent they are
              expressly marked confidential and are used only to evaluate and
              respond to Your enquiry; We do not, however, enter into a
              non-disclosure obligation with You merely by receiving a
              Submission, and a separate non-disclosure agreement should be
              put in place before sharing highly sensitive information ahead
              of a specific engagement.
            </p>
          </div>
        </div>

        {/* Section 7: Third-Party Links */}
        <div className="space-y-4">
          <h2 className="font-serif text-2xl font-bold text-fg">
            7. Third-Party Links
          </h2>
          <div className="space-y-3 text-fg-muted">
            <p>
              The Website may link to third-party sites, including{" "}
              <a
                href="https://jcitladvisory.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-fg underline decoration-from-font underline-offset-4 hover:text-accent"
              >
                jcitladvisory.com
              </a>{" "}
              and the social-media profiles of the Group. We are not
              responsible for the content, accuracy, or privacy practices of
              any third-party site, and Your use of such sites is governed by
              their own terms and policies.
            </p>
          </div>
        </div>

        {/* Section 8: Disclaimer of Warranties */}
        <div className="space-y-4">
          <h2 className="font-serif text-2xl font-bold text-fg">
            8. Disclaimer of Warranties
          </h2>
          <div className="space-y-3 text-fg-muted">
            <div className="rounded-lg bg-bg-secondary p-6">
              <p className="text-sm leading-relaxed text-fg">
                <strong>
                  THE WEBSITE AND ITS CONTENT ARE PROVIDED ON AN &quot;AS
                  IS&quot; AND &quot;AS AVAILABLE&quot; BASIS. TO THE MAXIMUM
                  EXTENT PERMITTED UNDER APPLICABLE LAW, THE COMPANY DISCLAIMS
                  ALL WARRANTIES, WHETHER EXPRESS OR IMPLIED, INCLUDING
                  WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR
                  PURPOSE, AND NON-INFRINGEMENT, AND MAKES NO WARRANTY AS TO
                  THE ACCURACY OR COMPLETENESS OF ANY CONTENT ON THE WEBSITE.
                </strong>
              </p>
            </div>
          </div>
        </div>

        {/* Section 9: Limitation of Liability */}
        <div className="space-y-4">
          <h2 className="font-serif text-2xl font-bold text-fg">
            9. Limitation of Liability
          </h2>
          <div className="space-y-3 text-fg-muted">
            <div className="rounded-lg bg-bg-secondary p-6">
              <p className="text-sm leading-relaxed text-fg">
                <strong>
                  TO THE MAXIMUM EXTENT PERMITTED UNDER APPLICABLE LAW, THE
                  COMPANY SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL,
                  CONSEQUENTIAL, SPECIAL, OR PUNITIVE DAMAGES ARISING OUT OF OR
                  IN CONNECTION WITH YOUR USE OF THE WEBSITE, WHETHER IN
                  CONTRACT, TORT, OR OTHERWISE. THE COMPANY&apos;S CUMULATIVE
                  AGGREGATE LIABILITY TO ANY USER ARISING OUT OF OR IN
                  CONNECTION WITH THESE TERMS SHALL NOT EXCEED INR 10,000
                  (INDIAN RUPEES TEN THOUSAND).
                </strong>
              </p>
            </div>
            <p>
              Nothing in this Clause 9 shall operate to exclude or limit
              liability for fraud, wilful misconduct, or gross negligence, or
              any liability which cannot be excluded or limited as a matter of
              Applicable Law. This limitation does not apply to any separate
              engagement agreement You may enter into directly with a
              practice of the Group, which is governed by its own terms.
            </p>
          </div>
        </div>

        {/* Section 10: Indemnification */}
        <div className="space-y-4">
          <h2 className="font-serif text-2xl font-bold text-fg">
            10. Indemnification
          </h2>
          <div className="space-y-3 text-fg-muted">
            <p>
              You shall indemnify, defend, and hold harmless the Company, its
              directors, officers, and employees from and against any and all
              claims, losses, liabilities, damages, and expenses (including
              reasonable legal fees) arising out of or in connection with Your
              breach of these Terms, Your violation of Applicable Law, or any
              inaccuracy in a Submission made by You.
            </p>
          </div>
        </div>

        {/* Section 11: Relationship of Parties; Force Majeure */}
        <div className="space-y-4">
          <h2 className="font-serif text-2xl font-bold text-fg">
            11. Relationship of Parties; Force Majeure
          </h2>
          <div className="space-y-3 text-fg-muted">
            <p>
              Nothing in these Terms creates a partnership, joint venture,
              agency, or employment relationship between the Company and any
              User. The Company shall not be liable for any failure or delay
              caused by circumstances beyond its reasonable control, including
              acts of God, natural disaster, pandemic, governmental action, or
              internet or telecommunications failure.
            </p>
          </div>
        </div>

        {/* Section 12: Governing Law and Dispute Resolution */}
        <div className="space-y-4">
          <h2 className="font-serif text-2xl font-bold text-fg">
            12. Governing Law and Dispute Resolution
          </h2>
          <div className="space-y-3 text-fg-muted">
            <p>
              These Terms shall be governed by and construed in accordance
              with the laws of India, without regard to its conflict of laws
              principles.
            </p>

            <p>
              Any dispute, controversy, or claim arising out of or in
              connection with these Terms shall be referred to and finally
              resolved by arbitration administered under the Arbitration and
              Conciliation Act, 1996, as amended, by a sole arbitrator
              appointed by mutual agreement of the parties. The seat and venue
              of arbitration shall be Bengaluru, India, and the language of
              arbitration shall be English. Nothing in this Clause 12 shall
              preclude either party from seeking interim or injunctive relief
              from a court of competent jurisdiction in Bengaluru, India.
              Subject to the foregoing, the courts at Bengaluru, India shall
              have exclusive jurisdiction over matters not referable to
              arbitration.
            </p>
          </div>
        </div>

        {/* Section 13: Miscellaneous */}
        <div className="space-y-4">
          <h2 className="font-serif text-2xl font-bold text-fg">
            13. Miscellaneous
          </h2>
          <div className="space-y-3 text-fg-muted">
            <p>
              <strong className="text-fg">Amendment:</strong> The Company
              reserves the right to amend these Terms at any time, with the
              revised Terms effective upon posting on the Website. Continued
              use of the Website following such posting constitutes acceptance
              of the amended Terms.
            </p>

            <p>
              <strong className="text-fg">Severability:</strong> If any
              provision of these Terms is held invalid or unenforceable, the
              remaining provisions shall continue in full force and effect.
            </p>

            <p>
              <strong className="text-fg">Entire Agreement:</strong> These
              Terms, together with the Privacy Policy and Cookie Policy,
              constitute the entire agreement between the parties in relation
              to Your use of the Website.
            </p>

            <p>
              <strong className="text-fg">Notices:</strong> All notices under
              these Terms shall be in writing and delivered by email to{" "}
              <a
                href="mailto:info@jcitl.com"
                className="text-fg underline decoration-from-font underline-offset-4 hover:text-accent"
              >
                info@jcitl.com
              </a>
              .
            </p>

            <p>
              <strong className="text-fg">Grievance Redressal:</strong> In
              accordance with the Information Technology Act, 2000 and rules
              made thereunder, grievances may be addressed to the Grievance
              Officer: Mr. Swapnil Singh, email:{" "}
              <a
                href="mailto:grievance@jcitl.com"
                className="text-fg underline decoration-from-font underline-offset-4 hover:text-accent"
              >
                grievance@jcitl.com
              </a>
              .
            </p>
          </div>
        </div>

        {/* Final Statement */}
        <div className="space-y-4 border-t border-line pt-8">
          <p className="text-fg font-semibold">
            By accessing or using the Website, You acknowledge that You have
            read, understood, and agree to be bound by these Terms of Use in
            their entirety.
          </p>
        </div>
      </section>
    </main>
  );
}
