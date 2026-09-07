import { useEffect } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const controllerDetails = [
  ['Data Controller', 'Pivotal Presence Limited'],
  ['Contact Name', 'Kevin Walsh'],
  ['Email', 'kevin.walsh@pivotalpresence.com'],
  ['Phone', '+353 86 3644444'],
  ['Website', 'www.pivotalpresence.com'],
];

const processingPurposes = [
  ['Delivering coaching and mediation services', 'Contract performance (Art. 6(1)(b))', '3 years after engagement ends'],
  ['Responding to enquiries and booking consultations', 'Legitimate interests (Art. 6(1)(f))', '12 months if no engagement follows'],
  ['Processing payments and issuing invoices', 'Contract performance / legal obligation (Art. 6(1)(b) & (c))', '7 years (Irish tax law)'],
  ['Processing health or wellbeing data shared during sessions', 'Explicit consent (Art. 9(2)(a))', '3 years after engagement ends'],
  ['Sharing anonymised notes with the coach’s professional supervisor', 'Legitimate interests (Art. 6(1)(f))', 'Duration of supervision relationship'],
  ['Complying with legal obligations (e.g. safeguarding, court orders)', 'Legal obligation (Art. 6(1)(c))', 'As required by law'],
  ['Improving our services and website analytics', 'Legitimate interests (Art. 6(1)(f)) / Consent for cookies', 'As per cookie settings'],
];

const sectionClass = 'space-y-5';
const headingClass = 'font-serif text-3xl md:text-4xl font-semibold text-foreground';
const subheadingClass = 'font-serif text-xl md:text-2xl font-semibold text-foreground pt-2';
const paragraphClass = 'text-base md:text-lg leading-relaxed text-foreground/80';
const listClass = 'list-disc space-y-3 pl-6 text-base md:text-lg leading-relaxed text-foreground/80 marker:text-primary';

export default function Privacy() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      <main className="px-6 pb-24 pt-32 md:pb-32 md:pt-40">
        <article className="mx-auto max-w-5xl">
          <header className="mb-16 border-b border-border pb-10">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
              Pivotal Presence Limited
            </p>
            <h1 className="font-serif text-5xl font-semibold tracking-tight text-foreground md:text-7xl">
              Privacy Policy
            </h1>
            <p className="mt-5 text-lg text-foreground/60">Last updated: May 2026</p>
          </header>

          <section aria-label="Data controller details" className="mb-16 rounded-sm border border-border bg-card p-6 shadow-sm md:p-8">
            <dl className="grid gap-x-10 gap-y-5 md:grid-cols-2">
              {controllerDetails.map(([label, value]) => (
                <div key={label}>
                  <dt className="text-sm font-semibold uppercase tracking-wider text-foreground/55">{label}</dt>
                  <dd className="mt-1 text-base text-foreground md:text-lg">
                    {label === 'Email' ? (
                      <a className="underline decoration-primary/50 underline-offset-4 hover:decoration-primary" href={`mailto:${value}`}>
                        {value}
                      </a>
                    ) : label === 'Phone' ? (
                      <a className="underline decoration-primary/50 underline-offset-4 hover:decoration-primary" href="tel:+353863644444">
                        {value}
                      </a>
                    ) : label === 'Website' ? (
                      <a className="underline decoration-primary/50 underline-offset-4 hover:decoration-primary" href="https://www.pivotalpresence.com">
                        {value}
                      </a>
                    ) : (
                      value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          <div className="space-y-16">
            <section className={sectionClass}>
              <h2 className={headingClass}>1. Introduction</h2>
              <p className={paragraphClass}>
                Pivotal Presence Limited (“we”, “us”, “our”) is committed to protecting your personal data and respecting your privacy. This Privacy Notice explains what personal data we collect, why we collect it, how we use it, and what rights you have in relation to it.
              </p>
              <p className={paragraphClass}>
                This Notice applies to all individuals who interact with us, including coaching clients, mediation clients, website visitors, prospective clients, and any other person whose data we process in connection with our services.
              </p>
              <p className={paragraphClass}>
                We process personal data in accordance with the General Data Protection Regulation (EU) 2016/679 (GDPR) and the Data Protection Act 2018 (Ireland).
              </p>
            </section>

            <section className={sectionClass}>
              <h2 className={headingClass}>2. Personal Data We Collect</h2>
              <p className={paragraphClass}>Depending on how you interact with us, we may collect the following categories of personal data:</p>

              <h3 className={subheadingClass}>2.1 Information you provide directly</h3>
              <ul className={listClass}>
                <li>Name, email address, phone number, and job title (when you contact us or book a consultation).</li>
                <li>Professional background, career history, and organisational context (shared during coaching or mediation engagements).</li>
                <li>Personal goals, challenges, and circumstances discussed during coaching sessions.</li>
                <li>Payment details (processed securely via third-party payment providers; we do not store card data ourselves).</li>
              </ul>

              <h3 className={subheadingClass}>2.2 Information collected automatically</h3>
              <ul className={listClass}>
                <li>Website usage data, including pages visited, time spent, device type, and browser (via cookies and analytics tools — see Section 7).</li>
                <li>Booking and scheduling data (via Calendly, our third-party scheduling platform).</li>
              </ul>

              <h3 className={subheadingClass}>2.3 Information generated during our services</h3>
              <ul className={listClass}>
                <li>Notes and records from coaching or mediation sessions.</li>
                <li>Automated transcripts of sessions (where the coachee or mediation participant has consented).</li>
                <li>Pseudonymised session content processed through AI tools (OpenAI / ChatGPT Team and Anthropic / Claude) for the purpose of coaching quality feedback. Identifying information is removed before submission to these tools.</li>
                <li>Email and written correspondence.</li>
              </ul>

              <h3 className={subheadingClass}>2.4 Special category data</h3>
              <p className={paragraphClass}>
                In the course of providing coaching services, you may share information relating to your health, wellbeing, or mental health. This is “special category” data under GDPR and is afforded a higher level of protection. We only process such data where you have given your explicit consent, which may be provided as part of your Coaching Agreement.
              </p>
            </section>

            <section className={sectionClass}>
              <h2 className={headingClass}>3. How We Use Your Personal Data</h2>
              <p className={paragraphClass}>
                The table below sets out the purposes for which we process your personal data, the lawful basis for that processing, and how long we retain the data.
              </p>
              <div className="overflow-x-auto rounded-sm border border-border bg-card">
                <table className="w-full min-w-[760px] border-collapse text-left">
                  <thead className="bg-secondary">
                    <tr>
                      <th className="p-4 text-sm font-semibold uppercase tracking-wider text-secondary-foreground">Purpose</th>
                      <th className="p-4 text-sm font-semibold uppercase tracking-wider text-secondary-foreground">Lawful basis (GDPR)</th>
                      <th className="p-4 text-sm font-semibold uppercase tracking-wider text-secondary-foreground">Retention period</th>
                    </tr>
                  </thead>
                  <tbody>
                    {processingPurposes.map(([purpose, basis, retention]) => (
                      <tr className="border-t border-border align-top" key={purpose}>
                        <td className="p-4 text-foreground/85">{purpose}</td>
                        <td className="p-4 text-foreground/75">{basis}</td>
                        <td className="p-4 text-foreground/75">{retention}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section className={sectionClass}>
              <h2 className={headingClass}>4. Who We Share Your Data With</h2>
              <p className={paragraphClass}>We do not sell your personal data. We may share it in the following limited circumstances:</p>
              <div className="space-y-5 text-base leading-relaxed text-foreground/80 md:text-lg">
                <p><strong className="text-foreground">Professional supervisor.</strong> Coaching session notes may be shared in anonymised form with our professional supervisor for the purposes of coach development and quality assurance. No identifying information is disclosed.</p>
                <p><strong className="text-foreground">Third-party service providers.</strong> We use a small number of trusted third-party platforms to operate our services, including:</p>
              </div>
              <ul className={listClass}>
                <li><strong className="text-foreground">Calendly (appointment scheduling)</strong> — data is processed in accordance with Calendly’s privacy policy.</li>
                <li><strong className="text-foreground">Zoom or equivalent platforms (remote session delivery)</strong> — data is processed in accordance with the relevant platform’s privacy policy.</li>
                <li><strong className="text-foreground">Otter.ai Business (session transcription and note formatting)</strong> — used to transcribe coaching sessions and format notes. The Coach holds an Otter.ai Business account under which a Data Processing Agreement is in place, positioning Otter.ai as a data processor acting on the Coach’s instructions. Data is processed under the EU–US Data Privacy Framework. Audio recordings are de-identified before any use in model training.</li>
                <li><strong className="text-foreground">OpenAI (ChatGPT) (AI-assisted coaching feedback)</strong> — used by the Coach to obtain reflective feedback on coaching practice. A consumer-tier account is used with model training disabled. Session content is pseudonymised — all identifying details are removed — before submission, meaning no personal data relating to clients is transmitted to this tool.</li>
                <li><strong className="text-foreground">Anthropic (Claude) (AI-assisted coaching feedback)</strong> — used by the Coach to obtain reflective feedback on coaching practice. A consumer-tier account is used with model training disabled. Session content is pseudonymised — all identifying details are removed — before submission, meaning no personal data relating to clients is transmitted to this tool.</li>
                <li><strong className="text-foreground">Google Drive (note storage and client sharing)</strong> — used to store formatted session notes and share them with the Coachee. Google maintains EU-appropriate data transfer safeguards and complies with GDPR.</li>
                <li><strong className="text-foreground">Payment processors (invoice and payment handling)</strong> — we do not store card or banking data.</li>
                <li><strong className="text-foreground">Google Site Kit (website analytics)</strong> — see Section 7.</li>
              </ul>
              <p className={paragraphClass}>
                <strong className="text-foreground">Legal disclosure.</strong> We may disclose your data where required to do so by law, court order, or regulatory authority, or where we have reasonable grounds to believe disclosure is necessary to prevent serious harm to you or another person.
              </p>
              <p className={paragraphClass}>
                All third-party processors are required to handle your data in accordance with GDPR. Where data is transferred outside the European Economic Area (EEA), we ensure appropriate safeguards are in place (such as Standard Contractual Clauses).
              </p>
            </section>

            <section className={sectionClass}>
              <h2 className={headingClass}>5. Your Rights</h2>
              <p className={paragraphClass}>Under GDPR, you have the following rights in relation to your personal data:</p>
              <ul className={listClass}>
                <li><strong className="text-foreground">Right of access.</strong> You may request a copy of the personal data we hold about you.</li>
                <li><strong className="text-foreground">Right to rectification.</strong> You may ask us to correct inaccurate or incomplete data.</li>
                <li><strong className="text-foreground">Right to erasure.</strong> You may request that we delete your data, subject to certain legal exceptions (e.g. data we are required to retain for tax purposes).</li>
                <li><strong className="text-foreground">Right to restriction.</strong> You may ask us to restrict processing of your data in certain circumstances.</li>
                <li><strong className="text-foreground">Right to data portability.</strong> Where processing is based on your consent or a contract, you may request your data in a structured, machine-readable format.</li>
                <li><strong className="text-foreground">Right to object.</strong> You may object to processing based on legitimate interests. We will consider your objection and cease processing unless we have compelling legitimate grounds to continue.</li>
                <li><strong className="text-foreground">Right to withdraw consent.</strong> Where processing is based on your consent, you may withdraw that consent at any time. Withdrawal does not affect the lawfulness of processing carried out before withdrawal.</li>
              </ul>
              <p className={paragraphClass}>
                To exercise any of these rights, please contact us at{' '}
                <a className="underline decoration-primary/50 underline-offset-4 hover:decoration-primary" href="mailto:kevin.walsh@pivotalpresence.com">kevin.walsh@pivotalpresence.com</a>.
                {' '}We will respond within one month. There is no charge for making a request.
              </p>
              <p className={paragraphClass}>
                If you are not satisfied with our response, you have the right to lodge a complaint with the Data Protection Commission (DPC), the Irish supervisory authority for data protection:
              </p>
              <p className="rounded-sm border-l-4 border-primary bg-card p-5 text-base leading-relaxed text-foreground/80 md:text-lg">
                Data Protection Commission &nbsp;|&nbsp;{' '}
                <a className="underline decoration-primary/50 underline-offset-4 hover:decoration-primary" href="https://www.dataprotection.ie" target="_blank" rel="noopener noreferrer">www.dataprotection.ie</a>
                {' '}&nbsp;|&nbsp; <a className="underline decoration-primary/50 underline-offset-4 hover:decoration-primary" href="tel:+353578684800">+353 57 868 4800</a>
              </p>
            </section>

            <section className={sectionClass}>
              <h2 className={headingClass}>6. Data Security</h2>
              <p className={paragraphClass}>
                We take the security of your personal data seriously. We implement appropriate technical and organisational measures to protect your data against unauthorised access, loss, or disclosure. These include:
              </p>
              <ul className={listClass}>
                <li>Password-protected devices and accounts.</li>
                <li>Use of secure, reputable third-party platforms with their own security certifications.</li>
                <li>Secure deletion of data when retention periods expire.</li>
              </ul>
              <p className={paragraphClass}>
                In the event of a data breach that is likely to result in a risk to your rights and freedoms, we will notify the Data Protection Commission within 72 hours and, where required, notify you directly.
              </p>
            </section>

            <section className={sectionClass}>
              <h2 className={headingClass}>7. Cookies &amp; Website Analytics</h2>
              <p className={paragraphClass}>
                Our website uses cookies — small text files placed on your device — to help the site function and to understand how it is used. We use Google Site Kit, which includes Google Analytics, to collect anonymised data on website traffic and behaviour.
              </p>
              <p className={paragraphClass}>You can control cookie settings through your browser. Refusing cookies may affect the functionality of certain parts of the website.</p>
              <p className={paragraphClass}>We do not use cookies for advertising or to track you across other websites.</p>
            </section>

            <section className={sectionClass}>
              <h2 className={headingClass}>8. Children’s Data</h2>
              <p className={paragraphClass}>
                Our services are directed at professionals and business clients. We do not knowingly collect personal data from individuals under the age of 18. If you believe we have inadvertently collected such data, please contact us immediately and we will delete it.
              </p>
            </section>

            <section className={sectionClass}>
              <h2 className={headingClass}>9. Changes to This Notice</h2>
              <p className={paragraphClass}>
                We may update this Privacy Notice from time to time to reflect changes in our practices or in applicable law. The “Last updated” date at the top of this page will always indicate when it was last revised. We encourage you to review this Notice periodically.
              </p>
              <p className={paragraphClass}>Where changes are material, we will notify active clients by email.</p>
            </section>

            <section className={sectionClass}>
              <h2 className={headingClass}>10. Contact Us</h2>
              <p className={paragraphClass}>If you have any questions about this Privacy Notice or how we handle your data, please get in touch:</p>
              <dl className="grid gap-x-10 gap-y-5 rounded-sm border border-border bg-card p-6 md:grid-cols-2 md:p-8">
                <div><dt className="text-sm font-semibold uppercase tracking-wider text-foreground/55">Name</dt><dd className="mt-1 text-lg">Kevin Walsh</dd></div>
                <div><dt className="text-sm font-semibold uppercase tracking-wider text-foreground/55">Business</dt><dd className="mt-1 text-lg">Pivotal Presence Limited</dd></div>
                <div><dt className="text-sm font-semibold uppercase tracking-wider text-foreground/55">Email</dt><dd className="mt-1 text-lg"><a className="break-all underline decoration-primary/50 underline-offset-4 hover:decoration-primary" href="mailto:kevin.walsh@pivotalpresence.com">kevin.walsh@pivotalpresence.com</a></dd></div>
                <div><dt className="text-sm font-semibold uppercase tracking-wider text-foreground/55">Phone</dt><dd className="mt-1 text-lg"><a className="underline decoration-primary/50 underline-offset-4 hover:decoration-primary" href="tel:+353863644444">+353 86 3644444</a></dd></div>
                <div><dt className="text-sm font-semibold uppercase tracking-wider text-foreground/55">Website</dt><dd className="mt-1 text-lg"><a className="underline decoration-primary/50 underline-offset-4 hover:decoration-primary" href="https://www.pivotalpresence.com">www.pivotalpresence.com</a></dd></div>
              </dl>
            </section>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}