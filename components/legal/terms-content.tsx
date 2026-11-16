'use client'

import Link from 'next/link'
import { ArrowUpRight, ShieldCheck, AlertCircle, FileCheck, HelpCircle } from 'lucide-react'
import { LegalShell, type TOCItem } from './legal-shell'
import { ContactButton } from '@/components/site/site-shell'

const termsTOC: TOCItem[] = [
  { id: 'acceptance', title: 'Acceptance of Terms', number: '01' },
  { id: 'scope-of-services', title: 'Scope & Product Concepts', number: '02' },
  { id: 'intellectual-property', title: 'Intellectual Property', number: '03' },
  { id: 'acceptable-use', title: 'Acceptable Use & Conduct', number: '04' },
  { id: 'ai-disclaimers', title: 'Applied AI & Demos Disclaimer', number: '05' },
  { id: 'third-party-links', title: 'Third-Party Services', number: '06' },
  { id: 'warranties-liability', title: 'Warranties & Liability Cap', number: '07' },
  { id: 'indemnification', title: 'Indemnification', number: '08' },
  { id: 'governing-law', title: 'Governing Law & Disputes', number: '09' },
  { id: 'modifications-contact', title: 'Modifications & Contact', number: '10' },
]

export function TermsPageContent() {
  return (
    <LegalShell
      kind="terms"
      eyebrow="Legal & Governance"
      title={
        <>
          Terms of <em>Service.</em>
        </>
      }
      description="Clear, plain-English standards governing access to the Koben Labs website, our interactive features, and software product concept previews."
      lastUpdated="November 16, 2026"
      effectiveDate="November 1, 2026"
      readingTime="~9 min read"
      toc={termsTOC}
      summaryTitle="Executive Summary of Terms"
      summaryPoints={[
        'These Terms govern access to our public website, demonstrations, and exploratory resources. Commercial client work is governed by separate negotiated MSAs and SOWs.',
        'Website descriptions of product concepts (Koben Flow, Guard, Atlas, Pulse, Quill) are conceptual previews, not binding service level commitments or unilateral contract offers.',
        'All branding, code, and site content are proprietary to Koben Labs; under separate client contracts, clients retain exclusive ownership of their proprietary data and workflows.',
        'Scraping, automated form abuse, and reverse-engineering of interactive demos or algorithms are strictly prohibited.',
        'Informational AI demonstrations on the website are provided "as is" without warranty; enterprise production guarantees are established solely via bilateral enterprise agreements.',
      ]}
      crossLink={{
        label: 'DATA GOVERNANCE & PRIVACY',
        title: 'Looking for our privacy and data practices?',
        description:
          'Learn how Koben Labs collects, handles, and protects information submitted through this website, and our firm commitment to zero public foundation model training.',
        href: '/legal/privacy',
        linkText: 'Read Privacy Policy',
      }}
    >
      {/* 01. Acceptance of Terms */}
      <section id="acceptance" className="legal-section">
        <header className="legal-section-header">
          <span className="legal-section-number">01 / ACCEPTANCE</span>
          <h2>Acceptance of Terms &amp; Entity Capacity</h2>
        </header>
        <div className="legal-section-body">
          <p>
            Welcome to Koben Labs. These Terms of Service (the <strong>&ldquo;Terms&rdquo;</strong>) constitute a legally binding agreement between you
            (whether personally or on behalf of an entity you represent, collectively <strong>&ldquo;you&rdquo;</strong>, <strong>&ldquo;your&rdquo;</strong>, or <strong>&ldquo;User&rdquo;</strong>)
            and <strong>Koben Labs</strong> (<strong>&ldquo;Koben Labs&rdquo;</strong>, <strong>&ldquo;we&rdquo;</strong>, <strong>&ldquo;us&rdquo;</strong>, or <strong>&ldquo;our&rdquo;</strong>),
            governing your access to and use of the website located at <code>kobenlabs.com</code>, <code>koben-lab.vercel.app</code>, and any associated web properties,
            subdomains, interactive applications, forms, and digital features (collectively, the <strong>&ldquo;Website&rdquo;</strong>).
          </p>
          <p>
            By accessing, browsing, interacting with, or submitting inquiries through our Website, you acknowledge that you have read, understood, and agree to be bound by these Terms and our companion{' '}
            <Link href="/legal/privacy" className="text-link-inline">Privacy Policy</Link>. If you do not agree to all of these Terms, you are expressly prohibited from using or accessing the Website and must discontinue use immediately.
          </p>

          <div className="legal-callout-box">
            <ShieldCheck size={18} className="text-koben-600 flex-shrink-0" />
            <div>
              <strong>Business &amp; Enterprise Capacity Representation:</strong>
              <p>
                The Website is intended strictly for commercial, professional, and business-to-business (B2B) use by individuals who are at least 18 years of age. If you access or use the Website on behalf of a company, corporation, partnership, or other legal entity, you represent and warrant that you possess full legal authority to bind that entity to these Terms.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 02. Scope of Services & Product Concepts */}
      <section id="scope-of-services" className="legal-section">
        <header className="legal-section-header">
          <span className="legal-section-number">02 / SCOPE &amp; CONTRACTS</span>
          <h2>Scope of Website Materials &amp; Enterprise Engagements</h2>
        </header>
        <div className="legal-section-body">
          <p>
            Koben Labs provides high-caliber strategic advisory, systems architecture, automation delivery, and applied artificial intelligence engineering for enterprise organizations. Our core operating model centers on three pillars:
          </p>
          <ul className="legal-bullet-list">
            <li><strong>Integrate:</strong> Unifying fragmented enterprise systems, APIs, structured data warehouses, and team communication streams into unified, traceable operating pictures.</li>
            <li><strong>Transform:</strong> Designing responsible automation workflows that remove operational friction while preserving necessary human oversight and governance.</li>
            <li><strong>Create:</strong> Engineering custom software platforms, internal intelligence tools, and vertical operations systems tailored to client requirements.</li>
          </ul>

          <h3>Product Concept Previews</h3>
          <p>
            From time to time, the Website describes proprietary software product concepts, internal research prototypes, and architectural blueprints developed by Koben Labs, including:
          </p>
          <ul className="legal-bullet-list">
            <li><strong>Koben Flow:</strong> Cross-team operations orchestration and multi-agent coordination frameworks.</li>
            <li><strong>Koben Guard:</strong> Applied AI governance, prompt security guardrails, output evaluation, and compliance audit workflows.</li>
            <li><strong>Koben Atlas:</strong> Enterprise contextual knowledge engines and semantic retrieval platforms.</li>
            <li><strong>Koben Pulse:</strong> Operational telemetry, adoption tracking, and workflow anomaly detection systems.</li>
            <li><strong>Koben Quill:</strong> Assisted drafting, document synthesis, and human-in-the-loop knowledge authoring tools.</li>
          </ul>
          <p>
            <strong>Informational Character Only:</strong> All product concept names, mockups, feature lists, pricing guidelines (e.g. Discovery sprint, Build partnership, Scale &amp; stewardship), and performance descriptions displayed on the Website are conceptual previews provided solely for informational and exploratory purposes. They do not constitute a binding offer, guarantee of commercial availability, software-as-a-service commitment, or service-level agreement (SLA).
          </p>

          <div className="legal-callout-box legal-callout-box--highlight">
            <FileCheck size={18} className="text-koben-600 flex-shrink-0" />
            <div>
              <strong>Precedence of Executed Enterprise Agreements (MSAs):</strong>
              <p>
                All commercial engagements, paid consulting sprints, custom software development, model deployment, and production support are governed exclusively by separate, bilateral, written agreements executed between Koben Labs and the client—including <strong>Master Services Agreements (MSAs)</strong>, <strong>Statements of Work (SOWs)</strong>, <strong>Service Level Agreements (SLAs)</strong>, and <strong>Data Processing Agreements (DPAs)</strong>.
              </p>
              <p className="mt-2 text-sm text-ink-600">
                In the event of any direct conflict or inconsistency between these Website Terms and an executed enterprise agreement, the terms of the executed enterprise agreement shall strictly control and govern.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 03. Intellectual Property Rights */}
      <section id="intellectual-property" className="legal-section">
        <header className="legal-section-header">
          <span className="legal-section-number">03 / INTELLECTUAL PROPERTY</span>
          <h2>Intellectual Property Rights &amp; Ownership</h2>
        </header>
        <div className="legal-section-body">
          <p>
            Unless explicitly noted otherwise, the Website and its entire contents—including, but not limited to, all source code, software architecture designs, interactive features, the authentic 3-layer chevron stacking emblem, animations, graphics, user interface designs, audio synthesizers, typography, editorial notes, whitepapers, case studies, and proprietary methodology frameworks—are the exclusive intellectual property of Koben Labs and are protected under United States and international copyright, trademark, trade secret, and unfair competition laws.
          </p>

          <h3>Trademarks &amp; Brand Assets</h3>
          <p>
            The names <strong>&ldquo;Koben Labs&rdquo;</strong>, the Koben geometric logo mark, <strong>&ldquo;Build beyond.&rdquo;</strong>, <strong>&ldquo;Applied AI, done responsibly.&rdquo;</strong>, <strong>&ldquo;Koben Flow&rdquo;</strong>, <strong>&ldquo;Koben Guard&rdquo;</strong>, <strong>&ldquo;Koben Atlas&rdquo;</strong>, <strong>&ldquo;Koben Pulse&rdquo;</strong>, and <strong>&ldquo;Koben Quill&rdquo;</strong>, alongside related logos, taglines, and trade dress, are proprietary trademarks and service marks of Koben Labs. You may not use, copy, reproduce, or imitate our marks without prior express written authorization.
          </p>

          <h3>Limited License Granted to You</h3>
          <p>
            Subject to your continuous compliance with these Terms, Koben Labs grants you a revocable, non-exclusive, non-transferable, non-sublicensable, personal license to access, view, and read Website content solely for internal informational evaluation and business exploration. No right, title, ownership, or intellectual property interest in any Website material is transferred to you.
          </p>

          <h3>Client Ownership Preservation</h3>
          <p>
            Nothing in these Website Terms alters, impairs, or claims ownership over client pre-existing assets. Under our executed enterprise contracts, clients retain sole and exclusive ownership of all proprietary data, confidential business logic, customer records, and bespoke deliverables specified in their applicable Statement of Work.
          </p>
        </div>
      </section>

      {/* 04. Acceptable Use Policy */}
      <section id="acceptable-use" className="legal-section">
        <header className="legal-section-header">
          <span className="legal-section-number">04 / ACCEPTABLE USE</span>
          <h2>Acceptable Use Policy &amp; Prohibited Activities</h2>
        </header>
        <div className="legal-section-body">
          <p>
            You agree to access and use the Website solely for lawful, legitimate business purposes in accordance with these Terms. You specifically agree not to engage in any of the following prohibited activities:
          </p>
          <ul className="legal-bullet-list">
            <li>
              <strong>Automated Data Scraping &amp; Harvesting:</strong> Using any robot, spider, crawler, scraper, deep-link, or automated data extraction tool to harvest, index, monitor, or extract content, code, or user information from the Website without prior written authorization.
            </li>
            <li>
              <strong>Reverse Engineering:</strong> Decompiling, disassembling, reverse engineering, or attempting to discover the underlying source code, algorithms, or internal structures of any interactive component, client-side game, widget, or API endpoint.
            </li>
            <li>
              <strong>Form &amp; API Abuse:</strong> Submitting false, malicious, fraudulent, or automated inquiries through our &ldquo;Get in touch&rdquo; modal, pricing forms, or API routes (<code>/api/contact</code>), including denial-of-service (DoS) attempts, spamming, or flooding.
            </li>
            <li>
              <strong>System Security Probing:</strong> Circumventing, disabling, or interfering with security features, access controls, rate limits, or authentication barriers, or probing or scanning Website vulnerabilities without explicit written authorization.
            </li>
            <li>
              <strong>Impersonation &amp; Misrepresentation:</strong> Falsely representing your identity, affiliation, or authority, or impersonating Koben Labs personnel, partners, or client organizations.
            </li>
            <li>
              <strong>Unlawful or Malicious Purpose:</strong> Using the Website to transmit malware, viruses, trojans, or corrupt data, or violating any applicable local, state, national, or international law, export control regulation, or economic sanctions program.
            </li>
          </ul>
          <p>
            Koben Labs reserves the right to terminate access, block IP addresses, and cooperate fully with law enforcement authorities in investigating violations of this Acceptable Use Policy.
          </p>
        </div>
      </section>

      {/* 05. Applied AI Disclaimers */}
      <section id="ai-disclaimers" className="legal-section">
        <header className="legal-section-header">
          <span className="legal-section-number">05 / APPLIED AI &amp; DEMOS</span>
          <h2>Applied AI, Automation &amp; Demonstrations Disclaimer</h2>
        </header>
        <div className="legal-section-body">
          <p>
            At Koben Labs, our foundational belief is <em>&ldquo;Applied AI, done responsibly.&rdquo;</em> We engineer mission-critical enterprise systems with human-in-the-loop oversight, strict observability, and deterministic controls.
          </p>
          <p>
            However, with respect to this public marketing Website:
          </p>
          <ul className="legal-bullet-list">
            <li>
              <strong>Illustrative Previews Only:</strong> Any interactive mini-games (e.g. the logo layer assembly game), calculations, architecture diagrams, benchmark estimates, or simulated AI responses on the Website are provided strictly for illustrative, design, and conceptual demonstration purposes.
            </li>
            <li>
              <strong>No Professional, Legal, or Compliance Advice:</strong> Website content does not constitute legal, cybersecurity, regulatory compliance (e.g. HIPAA, SOC 2, ISO 27001), or financial advice. You should consult your own qualified legal and compliance counsel before implementing autonomous AI systems.
            </li>
            <li>
              <strong>Deterministic Guarantees Require Contracts:</strong> Koben Labs provides formal accuracy bounds, compliance audits, uptime guarantees, and latency SLAs solely within tailored, executed enterprise contracts with rigorous acceptance testing.
            </li>
          </ul>
        </div>
      </section>

      {/* 06. Third-Party Services */}
      <section id="third-party-links" className="legal-section">
        <header className="legal-section-header">
          <span className="legal-section-number">06 / THIRD PARTIES</span>
          <h2>Third-Party Services, Platforms &amp; External Links</h2>
        </header>
        <div className="legal-section-body">
          <p>
            The Website may reference or link to third-party services, social networks (such as LinkedIn and Instagram), cloud platforms (such as Vercel, GitHub, and Cloudflare), or industry resources.
          </p>
          <p>
            These links and mentions are provided solely for your convenience and reference. Koben Labs exercises no control over third-party platforms, does not endorse their content, and accepts no responsibility or liability for their availability, reliability, policies, or practices. Your interactions with third-party sites are governed exclusively by their respective terms and privacy policies.
          </p>
        </div>
      </section>

      {/* 07. Warranties & Limitation of Liability */}
      <section id="warranties-liability" className="legal-section">
        <header className="legal-section-header">
          <span className="legal-section-number">07 / WARRANTIES &amp; LIABILITY</span>
          <h2>Warranty Disclaimers &amp; Limitation of Liability</h2>
        </header>
        <div className="legal-section-body">
          <div className="legal-highlight-box">
            <h4>Disclaimer of Warranties</h4>
            <p>
              TO THE FULLEST EXTENT PERMISSIBLE UNDER APPLICABLE LAW, THE WEBSITE, ALL SITE MATERIALS, INTERACTIVE FEATURES, CONTENT, AND DEMONSTRATIONS ARE PROVIDED ON AN <strong>&ldquo;AS IS&rdquo;</strong> AND <strong>&ldquo;AS AVAILABLE&rdquo;</strong> BASIS, WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS, IMPLIED, STATUTORY, OR OTHERWISE.
            </p>
            <p className="mt-2">
              KOBEN LABS EXPRESSLY DISCLAIMS ALL IMPLIED WARRANTIES, INCLUDING BUT NOT LIMITED TO WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, TITLE, NON-INFRINGEMENT, ACCURACY, AND UNINTERRUPTED OR ERROR-FREE OPERATION. WE DO NOT WARRANT THAT DEFECTS WILL BE CORRECTED OR THAT THE SITE IS FREE OF VIRUSES OR HARMFUL COMPONENTS.
            </p>
          </div>

          <div className="legal-highlight-box mt-4">
            <h4>Limitation of Liability</h4>
            <p>
              TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, IN NO EVENT SHALL KOBEN LABS, ITS FOUNDERS, DIRECTORS, EMPLOYEES, AFFILIATES, CONTRACTORS, OR AGENTS BE LIABLE FOR ANY INDIRECT, INCIDENTAL, CONSEQUENTIAL, SPECIAL, PUNITIVE, OR EXEMPLARY DAMAGES, INCLUDING BUT NOT LIMITED TO LOSS OF REVENUE, LOST PROFITS, LOSS OF DATA, REPUTATIONAL DAMAGE, WORK STOPPAGE, SYSTEM FAILURE, OR BUSINESS INTERRUPTION, ARISING OUT OF OR IN CONNECTION WITH YOUR USE OF, OR INABILITY TO USE, THIS WEBSITE, REGARDLESS OF THE LEGAL THEORY (CONTRACT, TORT, NEGLIGENCE, STRICT LIABILITY, OR OTHERWISE), EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGES.
            </p>
          </div>

          <p className="mt-4">
            <strong>Aggregate Monetary Liability Cap:</strong> In jurisdictions where limitations of liability are restricted, Koben Labs&apos; total cumulative liability arising out of or related to these Terms or your use of the Website shall not exceed <strong>one hundred United States dollars ($100.00 USD)</strong> or the total fees paid by you to Koben Labs for accessing this Website in the twelve (12) months preceding the event giving rise to liability, whichever is greater.
          </p>
        </div>
      </section>

      {/* 08. Indemnification */}
      <section id="indemnification" className="legal-section">
        <header className="legal-section-header">
          <span className="legal-section-number">08 / INDEMNITY</span>
          <h2>Indemnification</h2>
        </header>
        <div className="legal-section-body">
          <p>
            You agree to defend, indemnify, and hold harmless Koben Labs, its parent entities, affiliates, successors, directors, officers, employees, and agents from and against any third-party claims, liabilities, damages, losses, costs, and expenses (including reasonable legal and accounting fees) arising out of or in any way connected with:
          </p>
          <ul className="legal-bullet-list">
            <li>Your access to, use of, or activities in connection with the Website;</li>
            <li>Your violation of any provision of these Terms or applicable laws;</li>
            <li>Any materials, project descriptions, or communications submitted by you that infringe upon third-party intellectual property or privacy rights; or</li>
            <li>Your willful misconduct, fraud, or negligence.</li>
          </ul>
        </div>
      </section>

      {/* 09. Governing Law & Dispute Resolution */}
      <section id="governing-law" className="legal-section">
        <header className="legal-section-header">
          <span className="legal-section-number">09 / GOVERNING LAW</span>
          <h2>Governing Law, Dispute Resolution &amp; Severability</h2>
        </header>
        <div className="legal-section-body">
          {/* Governing Law & Registered Entity Placeholder: 
              Defaulted to State of Delaware, United States / remote commercial arbitration.
              Update with your exact legal entity name and governing jurisdiction when incorporated. */}
          <p>
            These Terms and any claim, controversy, or dispute arising out of or related to your use of the Website shall be governed by and construed in accordance with the laws of the <strong>State of Delaware, United States</strong>, without giving effect to any conflict of law principles that would require the application of the laws of any other jurisdiction.
          </p>

          <h3>Informal Dispute Resolution</h3>
          <p>
            Prior to initiating any formal legal proceeding or arbitration, you and Koben Labs agree to make a good-faith effort to resolve any dispute informally. The initiating party must send written notice describing the dispute to <a href="mailto:hello@kobenlabs.com" className="text-link-inline">hello@kobenlabs.com</a>. The parties shall engage in good-faith consultation for at least thirty (30) calendar days before initiating arbitration or judicial proceedings.
          </p>

          <h3>Severability &amp; Entire Agreement</h3>
          <p>
            If any provision of these Terms is determined to be unlawful, void, or unenforceable by an arbitrator or court of competent jurisdiction, that provision shall be modified to the minimum extent necessary to make it enforceable, and all remaining provisions shall remain in full force and effect.
          </p>
          <p>
            These Terms, together with our Privacy Policy, constitute the entire agreement between you and Koben Labs regarding your use of the public Website, superseding any prior written or verbal discussions regarding website access.
          </p>
        </div>
      </section>

      {/* 10. Modifications & Contact Information */}
      <section id="modifications-contact" className="legal-section">
        <header className="legal-section-header">
          <span className="legal-section-number">10 / CONTACT &amp; UPDATES</span>
          <h2>Modifications to Terms &amp; Contact Information</h2>
        </header>
        <div className="legal-section-body">
          <p>
            Koben Labs reserves the right to modify, amend, or update these Terms at any time to reflect operational, legal, or regulatory adjustments. When changes occur, we will update the &ldquo;Last Updated&rdquo; date at the top of this document. Revisions take effect immediately upon publication. Your continued access to the Website following any amendment constitutes your affirmative acceptance of the revised Terms.
          </p>

          <div className="legal-contact-block">
            <div className="legal-contact-col">
              <span className="legal-contact-label">ENTITY &amp; OPERATIONS</span>
              <strong>Koben Labs</strong>
              <p>Applied AI, Systems Architecture &amp; Responsible Automation</p>
              <p className="text-sm text-ink-500 mt-1">Operations: Fully remote, collaborating worldwide</p>
            </div>
            <div className="legal-contact-col">
              <span className="legal-contact-label">GENERAL &amp; CONTRACT INQUIRIES</span>
              <p>Email: <a href="mailto:hello@kobenlabs.com">hello@kobenlabs.com</a></p>
              <p>Technical &amp; Site Inquiries: <a href="mailto:hello@kobenlabs.io">hello@kobenlabs.io</a></p>
              <p>Legal &amp; MSA Requests: <a href="mailto:legal@kobenlabs.com">legal@kobenlabs.com</a></p>
            </div>
          </div>
        </div>
      </section>
    </LegalShell>
  )
}
