'use client'

import Link from 'next/link'
import { ShieldCheck, Lock, EyeOff, Cpu, Database, CheckCircle, HelpCircle } from 'lucide-react'
import { LegalShell, type TOCItem } from './legal-shell'
import { ContactButton } from '@/components/site/site-shell'

const privacyTOC: TOCItem[] = [
  { id: 'overview-commitment', title: 'Responsible AI & Scope', number: '01' },
  { id: 'information-collected', title: 'Information We Collect', number: '02' },
  { id: 'how-we-use', title: 'How We Use Information', number: '03' },
  { id: 'ai-governance', title: 'Zero Model Training Guarantee', number: '04' },
  { id: 'cookies-storage', title: 'Cookies & Local Storage', number: '05' },
  { id: 'data-sharing', title: 'Subprocessors & Sharing', number: '06' },
  { id: 'security-retention', title: 'Security & Data Retention', number: '07' },
  { id: 'privacy-rights', title: 'Your Global Privacy Rights', number: '08' },
  { id: 'international-children', title: 'Transfers & Children Policy', number: '09' },
  { id: 'updates-contact', title: 'Policy Updates & Contact', number: '10' },
]

export function PrivacyPageContent() {
  return (
    <LegalShell
      kind="privacy"
      eyebrow="Data Governance & Privacy"
      title={
        <>
          Privacy <em>Policy.</em>
        </>
      }
      description="Transparent data practices rooted in responsible AI principles. How Koben Labs collects, protects, and governs your information."
      lastUpdated="November 16, 2026"
      effectiveDate="November 1, 2026"
      readingTime="~10 min read"
      toc={privacyTOC}
      summaryTitle="Executive Summary of Privacy Practices"
      summaryPoints={[
        'We collect only the business data necessary to respond to your project inquiries, evaluate career applications, and ensure website security.',
        'Zero Model Training Guarantee: We NEVER sell your data, and we NEVER use inquiry context or client submissions to train public or commercial third-party AI models.',
        'The interactive "Stack the Logo" hero mini-game runs 100% client-side in your browser; it processes no personal data and records no audio inputs.',
        'We use minimal, privacy-respecting analytics and essential functional cookies, without cross-site behavioral advertising trackers.',
        'We support full GDPR, UK GDPR, and CCPA/CPRA rights, including access, correction, data export, and deletion upon request.',
      ]}
      crossLink={{
        label: 'SERVICE TERMS & IP',
        title: 'Review our Terms of Service',
        description:
          'Learn about our website terms, acceptable use standards, proprietary product concepts (Koben Flow, Guard, Atlas, Pulse, Quill), and enterprise contracting framework.',
        href: '/legal/terms',
        linkText: 'Read Terms of Service',
      }}
    >
      {/* 01. Overview & Responsible AI Commitment */}
      <section id="overview-commitment" className="legal-section">
        <header className="legal-section-header">
          <span className="legal-section-number">01 / SCOPE &amp; PRINCIPLES</span>
          <h2>Overview &amp; Responsible AI Principles</h2>
        </header>
        <div className="legal-section-body">
          <p>
            At <strong>Koben Labs</strong> (<strong>&ldquo;Koben Labs&rdquo;</strong>, <strong>&ldquo;we&rdquo;</strong>, <strong>&ldquo;us&rdquo;</strong>, or <strong>&ldquo;our&rdquo;</strong>), our foundational ethos is <em>&ldquo;Applied AI, done responsibly.&rdquo;</em> We believe that trustworthy artificial intelligence systems must begin with uncompromising respect for data dignity, client confidentiality, and structural transparency.
          </p>
          <p>
            This Privacy Policy (the <strong>&ldquo;Policy&rdquo;</strong>) sets forth our practices regarding the collection, handling, storage, and protection of information obtained through your interactions with our website located at <code>kobenlabs.com</code>, <code>koben-lab.vercel.app</code>, our API endpoints (<code>/api/contact</code>), interactive forms, and direct business communications.
          </p>

          <div className="legal-callout-box legal-callout-box--highlight">
            <ShieldCheck size={18} className="text-koben-600 flex-shrink-0" />
            <div>
              <strong>Our Core Privacy Commitments:</strong>
              <ul className="legal-bullet-list mt-2">
                <li>We collect solely the information required to conduct thoughtful, legitimate B2B business operations.</li>
                <li>We do not sell, rent, monetize, or broker personal information to data aggregators or advertising networks.</li>
                <li>We maintain strict technical boundaries ensuring that client inquiry data is never exposed to public foundation model training sets.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 02. Information We Collect */}
      <section id="information-collected" className="legal-section">
        <header className="legal-section-header">
          <span className="legal-section-number">02 / COLLECTION</span>
          <h2>Information We Collect</h2>
        </header>
        <div className="legal-section-body">
          <p>We collect information across three distinct touchpoints:</p>

          <h3>A. Information You Provide Directly to Us</h3>
          <ul className="legal-bullet-list">
            <li>
              <strong>Project &amp; Contact Inquiries:</strong> When you initiate contact through our &ldquo;Get in touch&rdquo; modal, pricing inquiries, or email, we collect your full name, work email address, company or organization name, role or title, project objectives, target timeline, budget range, and any contextual information you volunteer about your technical infrastructure.
            </li>
            <li>
              <strong>Service &amp; Pricing Explorations:</strong> Details regarding your interest in our engagement formats (e.g. Discovery sprint, Build partnership, Scale &amp; stewardship) or product concepts (Koben Flow, Koben Guard, Koben Atlas, Koben Pulse, Koben Quill).
            </li>
            <li>
              <strong>Career Applications (<code>/careers</code>):</strong> When applying for roles or exploratory collaboration, we collect your resume/CV, LinkedIn profile URL, portfolio materials, work history, references, and introductory letters.
            </li>
            <li>
              <strong>Direct Correspondence:</strong> Any information contained within emails, meeting notes, or follow-up communications exchanged with our team.
            </li>
          </ul>

          <h3>B. Automatically Collected Technical Information</h3>
          <p>
            When you navigate our Website, our edge delivery network (Vercel) automatically logs standard, privacy-conscious technical parameters:
          </p>
          <ul className="legal-bullet-list">
            <li><strong>Device &amp; Browser Telemetry:</strong> Browser type and version, operating system, preferred language, screen resolution, and device category.</li>
            <li><strong>Network Data:</strong> Internet Protocol (IP) address (which may be truncated or anonymized at edge gateways), referring URLs, and timestamps of access.</li>
            <li><strong>Performance Telemetry:</strong> Aggregated, de-identified Core Web Vitals (page load speeds, rendering latency, layout stability) collected without building behavioral profiles across unrelated third-party websites.</li>
          </ul>

          <h3>C. Interactive Client-Side Features (Hero Mini-Game)</h3>
          <div className="legal-callout-box">
            <Cpu size={18} className="text-koben-600 flex-shrink-0" />
            <div>
              <strong>Complete Client-Side Execution Notice:</strong>
              <p>
                The interactive &ldquo;Stack the Logo&rdquo; mini-game on our desktop hero section operates <strong>100% client-side inside your browser</strong> using HTML5 Canvas and the browser&apos;s Web Audio API for tactile feedback.
              </p>
              <p className="mt-1 text-sm text-ink-600">
                It does <strong>not</strong> record or transmit audio input, does <strong>not</strong> capture keystrokes, and does <strong>not</strong> send game interaction telemetry or scores back to our servers or any third-party analytics provider.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 03. How We Use Information */}
      <section id="how-we-use" className="legal-section">
        <header className="legal-section-header">
          <span className="legal-section-number">03 / PURPOSE &amp; LEGAL BASES</span>
          <h2>How We Use Your Information &amp; Legal Grounds</h2>
        </header>
        <div className="legal-section-body">
          <p>
            We process personal data strictly in accordance with applicable global data privacy regulations (including the EU/UK General Data Protection Regulation and California Consumer Privacy Act) under the following lawful bases:
          </p>

          <div className="legal-table-wrapper">
            <table className="legal-table">
              <thead>
                <tr>
                  <th>Processing Purpose</th>
                  <th>Data Elements</th>
                  <th>Lawful Grounds (GDPR / Global)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <strong>Consultation &amp; Project Scoping:</strong> Reviewing project needs, scheduling discovery sprints, preparing SOWs, and answering B2B inquiries.
                  </td>
                  <td>Name, work email, company, project notes, budget scope.</td>
                  <td>Performance of pre-contractual steps; Legitimate business interest.</td>
                </tr>
                <tr>
                  <td>
                    <strong>Client Services &amp; Delivery:</strong> Fulfilling contracted architecture, automation engineering, and system delivery.
                  </td>
                  <td>Commercial correspondence, contract signatory details.</td>
                  <td>Performance of a binding contract (MSA / SOW).</td>
                </tr>
                <tr>
                  <td>
                    <strong>Talent Evaluation:</strong> Assessing candidates for remote positions, contractor roles, or advisory positions.
                  </td>
                  <td>Resume, work experience, LinkedIn profile, portfolio.</td>
                  <td>Consent; Legitimate interest in evaluating talent.</td>
                </tr>
                <tr>
                  <td>
                    <strong>Infrastructure Security &amp; Anti-Abuse:</strong> Protecting against form spam, automated attacks, and security vulnerabilities.
                  </td>
                  <td>IP address, request headers, error logs.</td>
                  <td>Legitimate interest in maintaining infrastructure security; Legal obligation.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 04. AI Governance Commitment */}
      <section id="ai-governance" className="legal-section">
        <header className="legal-section-header">
          <span className="legal-section-number">04 / ZERO MODEL TRAINING</span>
          <h2>Applied AI Data Governance Commitment</h2>
        </header>
        <div className="legal-section-body">
          <div className="legal-highlight-box">
            <h4>Our Firm &ldquo;Zero Public Foundation Model Training&rdquo; Policy</h4>
            <p>
              As a consulting firm and systems studio specializing in applied artificial intelligence, we adhere to the strictest standards of enterprise data boundaries:
            </p>
            <ul className="legal-bullet-list mt-3">
              <li>
                <strong>No Public Model Ingestion:</strong> We <strong>NEVER</strong> sell, rent, or provide inquiry submissions, customer problem statements, or prospective client communications to external AI companies (such as OpenAI, Anthropic, Google, or Meta) for the purpose of training general-purpose foundation models.
              </li>
              <li>
                <strong>Zero Residual Data Exposure:</strong> Any internal AI-assisted tools utilized by Koben Labs operate under enterprise zero-data-retention (ZDR) APIs with contractual data privacy guarantees ensuring that customer prompts and context are never logged for model refinement.
              </li>
              <li>
                <strong>Client Confidentiality:</strong> When we build custom enterprise workflows under contract, all client data remains within the client&apos;s designated cloud boundaries, VPCs, and compliance enclaves.
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 05. Cookies & Local Storage */}
      <section id="cookies-storage" className="legal-section">
        <header className="legal-section-header">
          <span className="legal-section-number">05 / COOKIES &amp; STORAGE</span>
          <h2>Cookies, Local Storage &amp; Tracking Technologies</h2>
        </header>
        <div className="legal-section-body">
          <p>
            Cookies are small text files placed on your device to support website functionality and measure aggregate traffic. Koben Labs maintains a minimal cookie footprint:
          </p>
          <ul className="legal-bullet-list">
            <li>
              <strong>Essential &amp; Functional Cookies:</strong> Necessary to maintain site security, prevent CSRF attacks, preserve navigation states, and remember preferences (such as audio mute state or dialog dismissal). Because these cookies are strictly necessary for the technical operation of the Website, they do not require consent under ePrivacy directives.
            </li>
            <li>
              <strong>Aggregated Analytics (Vercel Analytics):</strong> We utilize privacy-friendly, cookieless or de-identified performance metrics to understand page latency, error rates, and traffic volume. These metrics do not collect personally identifiable information (PII) and do not track visitors across unrelated websites.
            </li>
          </ul>

          <h3>Managing Your Cookie Preferences</h3>
          <p>
            You can manage or disable cookies at any time through your browser settings (e.g., Chrome, Safari, Firefox, Edge). Additionally, clicking <strong>&ldquo;Cookie Settings&rdquo;</strong> in our website footer displays our active policy confirming that only essential, privacy-preserving storage is active.
          </p>
        </div>
      </section>

      {/* 06. Data Sharing & Subprocessors */}
      <section id="data-sharing" className="legal-section">
        <header className="legal-section-header">
          <span className="legal-section-number">06 / SUBPROCESSORS</span>
          <h2>Data Sharing, Subprocessors &amp; Disclosures</h2>
        </header>
        <div className="legal-section-body">
          <p>
            Koben Labs does not sell, trade, or monetize personal information. We disclose information only to vetted third-party service providers (subprocessors) that perform essential infrastructure functions on our behalf, bound by strict contractual confidentiality and data processing agreements:
          </p>

          <ul className="legal-bullet-list">
            <li><strong>Cloud Hosting &amp; Edge Delivery:</strong> <em>Vercel Inc.</em> (hosts application deployments, runs serverless edge functions, and securely terminates HTTPS requests).</li>
            <li><strong>DNS &amp; Web Security:</strong> <em>Cloudflare, Inc.</em> (provides DNS resolution, DDoS mitigation, and SSL/TLS edge certificate management).</li>
            <li><strong>Corporate Communications &amp; Email:</strong> <em>Google Workspace</em> (processes corporate correspondence, calendar scheduling, and secure email storage).</li>
            <li><strong>Code Management &amp; CI/CD:</strong> <em>GitHub</em> (version control and automated production build validation).</li>
          </ul>

          <h3>Legal Compliance &amp; Mandatory Disclosures</h3>
          <p>
            We may disclose information if required to do so by applicable law, regulation, subpoena, search warrant, or court order, or if we believe in good faith that such disclosure is necessary to: (a) protect the rights, property, or safety of Koben Labs, our clients, or the public; (b) prevent fraud, cyberattacks, or security breaches; or (c) enforce our Terms of Service.
          </p>

          <h3>Corporate Restructuring</h3>
          <p>
            In the event of a merger, acquisition, corporate reorganization, asset sale, or bankruptcy, business records and inquiry communications may be transferred as an acquired business asset, subject to the continuous obligations of this Privacy Policy.
          </p>
        </div>
      </section>

      {/* 07. Security & Retention */}
      <section id="security-retention" className="legal-section">
        <header className="legal-section-header">
          <span className="legal-section-number">07 / SECURITY &amp; RETENTION</span>
          <h2>Security Measures &amp; Data Retention Standards</h2>
        </header>
        <div className="legal-section-body">
          <p>
            Koben Labs implements industry-standard administrative, technical, and physical safeguards designed to protect personal data against accidental loss, unauthorized access, alteration, and disclosure:
          </p>
          <ul className="legal-bullet-list">
            <li><strong>Encryption in Transit:</strong> All web traffic and API submissions are encrypted using modern Transport Layer Security (TLS 1.3 / HTTPS).</li>
            <li><strong>Access Control:</strong> Access to prospective client inquiries is restricted strictly to authorized Koben Labs personnel under multi-factor authentication (MFA) and least-privilege principles.</li>
            <li><strong>Sanitization &amp; Hygiene:</strong> Regular automated security vulnerability scans and continuous dependency patch cycles.</li>
          </ul>

          <h3>Data Retention Schedules</h3>
          <ul className="legal-bullet-list">
            <li><strong>Prospective Business Inquiries:</strong> Retained for up to twenty-four (24) months from the last substantive communication to support follow-up scoping, unless you request earlier deletion.</li>
            <li><strong>Contractual Client Records:</strong> Retained for five (5) to seven (7) years following completion of services to fulfill tax, statutory audit, and legal compliance obligations.</li>
            <li><strong>Job Applications:</strong> Retained for up to twelve (12) months for future talent matching, or purged immediately upon applicant request.</li>
          </ul>
        </div>
      </section>

      {/* 08. Your Privacy Rights */}
      <section id="privacy-rights" className="legal-section">
        <header className="legal-section-header">
          <span className="legal-section-number">08 / YOUR RIGHTS</span>
          <h2>Your Privacy Rights (GDPR, UK GDPR, CCPA/CPRA &amp; Global)</h2>
        </header>
        <div className="legal-section-body">
          <p>
            Depending on your geographic location and residency, you hold specific statutory rights regarding your personal information:
          </p>

          <div className="legal-rights-grid">
            <div className="legal-right-item">
              <strong>Right to Access &amp; Portability:</strong>
              <p>Request confirmation of whether we process your data, and receive a copy of your personal data in a structured, machine-readable format.</p>
            </div>
            <div className="legal-right-item">
              <strong>Right to Rectification:</strong>
              <p>Request correction or completion of inaccurate, outdated, or incomplete personal information.</p>
            </div>
            <div className="legal-right-item">
              <strong>Right to Erasure (&ldquo;Right to Be Forgotten&rdquo;):</strong>
              <p>Request the permanent deletion of your personal data where retention is no longer required for legitimate business or legal purposes.</p>
            </div>
            <div className="legal-right-item">
              <strong>Right to Restrict or Object:</strong>
              <p>Object to processing based on legitimate business interests, or request restrictions on specific processing activities.</p>
            </div>
            <div className="legal-right-item">
              <strong>Non-Discrimination:</strong>
              <p>Under the California Consumer Privacy Act (CCPA/CPRA), we will not deny services, charge different prices, or provide a different quality of service for exercising your statutory privacy rights.</p>
            </div>
            <div className="legal-right-item">
              <strong>Right to Lodge a Complaint:</strong>
              <p>If you reside in the EEA or UK, you have the right to lodge a complaint with your local Data Protection Authority (e.g. the ICO in the UK).</p>
            </div>
          </div>

          <div className="legal-callout-box mt-4">
            <CheckCircle size={18} className="text-emerald-600 flex-shrink-0" />
            <div>
              <strong>How to Exercise Your Rights:</strong>
              <p>
                To submit a verified data access, rectification, or deletion request, email our privacy team at <a href="mailto:privacy@kobenlabs.com" className="text-link-inline">privacy@kobenlabs.com</a> or <a href="mailto:hello@kobenlabs.io" className="text-link-inline">hello@kobenlabs.io</a>. We will confirm receipt within five (5) business days and respond substantively within thirty (30) calendar days at zero cost to you.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 09. International Transfers & Children */}
      <section id="international-children" className="legal-section">
        <header className="legal-section-header">
          <span className="legal-section-number">09 / TRANSFERS &amp; MINORS</span>
          <h2>International Transfers &amp; Children&apos;s Privacy</h2>
        </header>
        <div className="legal-section-body">
          <h3>International Data Transfers</h3>
          <p>
            Koben Labs operates as a distributed, remote-first global organization. Your information may be transferred to, stored, and processed in the United States and other jurisdictions where our cloud infrastructure providers maintain servers.
          </p>
          <p>
            Where data originating in the European Economic Area (EEA), United Kingdom, or Switzerland is transferred outside those borders, we ensure adequate safeguards are in place, including the implementation of European Commission-approved <strong>Standard Contractual Clauses (SCCs)</strong> and the UK International Data Transfer Addendum.
          </p>

          <h3>Children&apos;s Privacy Notice</h3>
          <p>
            Our Website, commercial services, and product concepts are directed exclusively at business entities and adult professionals aged 18 and older. We do not knowingly solicit or collect personal information from individuals under sixteen (16) years of age. If we learn that personal data from a minor has been submitted, we will immediately delete that information from our active records.
          </p>
        </div>
      </section>

      {/* 10. Updates & Contact Information */}
      <section id="updates-contact" className="legal-section">
        <header className="legal-section-header">
          <span className="legal-section-number">10 / CONTACT &amp; REVISIONS</span>
          <h2>Policy Revisions &amp; Data Protection Officer Contact</h2>
        </header>
        <div className="legal-section-body">
          <p>
            Koben Labs may periodically revise this Privacy Policy to reflect technical enhancements, architectural updates, or evolving regulatory mandates. When modifications occur, the &ldquo;Last Updated&rdquo; date at the top of this document will be updated. We encourage you to review this policy periodically.
          </p>

          {/* Registered corporate entity & privacy office placeholder: 
              Koben Labs / Update with your registered corporate entity address and DPO contact */}
          <div className="legal-contact-block">
            <div className="legal-contact-col">
              <span className="legal-contact-label">DATA CONTROLLER</span>
              <strong>Koben Labs</strong>
              <p>Responsible AI Engineering &amp; Operations Architecture</p>
              <p className="text-sm text-ink-500 mt-1">Operations: Remote · Fully distributed and collaborating globally</p>
            </div>
            <div className="legal-contact-col">
              <span className="legal-contact-label">DATA PROTECTION &amp; PRIVACY OFFICE</span>
              <p>Privacy Requests: <a href="mailto:privacy@kobenlabs.com">privacy@kobenlabs.com</a></p>
              <p>General Compliance: <a href="mailto:hello@kobenlabs.com">hello@kobenlabs.com</a></p>
              <p>Site Inquiries: <a href="mailto:hello@kobenlabs.io">hello@kobenlabs.io</a></p>
            </div>
          </div>
        </div>
      </section>
    </LegalShell>
  )
}
