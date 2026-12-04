import type { Metadata } from "next";
import faqStyles from "../faq.module.css";
import HomepageSections from "../homepage-sections";
import SavingsCta from "../savings-cta";
import SiteFooter from "../site-footer";
import SiteHeader from "../site-header";
import ContactForm from "./contact-form";
import styles from "./page.module.css";
import { groups } from "./questions";

export const metadata: Metadata = {
  title: "FAQs & Contact | Ajowa",
  description: "Find answers about Ajowa savings circles, registration, contributions and payouts, or get in touch with support.",
};

const supportEmail = process.env.NEXT_PUBLIC_AJOWA_SUPPORT_EMAIL;
const supportChannel = process.env.NEXT_PUBLIC_AJOWA_SUPPORT_CHANNEL;
const supportHours = process.env.NEXT_PUBLIC_AJOWA_SUPPORT_HOURS;

export default function FaqsContactPage() {
  return (
    <>
      <HomepageSections>
        <div className={styles.hero}>
          <SiteHeader currentPage="/faqs-contact/" />
          <div className={styles.heroCopy}>
            <h1>Questions About Ajowa? Let&apos;s Help You Get Started.</h1>
            <p>Find answers to common questions about savings circles, account registration, contributions, payouts and using the Ajowa platform.</p>
            <p>If you need additional assistance, you can also reach out to our support team.</p>
            <div className={styles.heroLinks}>
              <a href="#frequently-asked-questions">Browse FAQs</a>
              <a href="#contact-ajowa">Contact Ajowa</a>
            </div>
          </div>
        </div>
        <section id="frequently-asked-questions" className={styles.faq} aria-labelledby="faqs-heading">
          <div className={styles.faqLayout}>
            <div>
              <h2 id="faqs-heading">Frequently Asked Questions</h2>
              <nav className={styles.topics} aria-label="FAQ topics">
                {groups.map(({ id, title }) => <a key={id} href={`#${id}`}>{title}</a>)}
              </nav>
            </div>
            <div className={styles.groups}>
              {groups.map(({ id, title, entries }) => (
                <div className={styles.group} id={id} key={id}>
                  <h3>{title}</h3>
                  {entries.map(([question, answer]) => (
                    <details key={question} className={faqStyles.item} name={id}>
                      <summary>{question}<span className={faqStyles.indicator} aria-hidden="true" /></summary>
                      <p>{answer}</p>
                    </details>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>
        <section id="contact-ajowa" aria-labelledby="contact-heading">
          <div className={styles.contactLayout}>
            <div className={styles.contactCopy}>
              <h2 id="contact-heading">We&apos;re Here to Help.</h2>
              <p>Do you have a question about creating a savings circle, joining an existing one, making contributions or using the Ajowa platform?</p>
              <p>Send us a message and our team will get back to you.</p>
            </div>
            <ContactForm endpoint={process.env.NEXT_PUBLIC_AJOWA_SUPPORT_FORM_ENDPOINT} />
          </div>
          <dl className={styles.supportDetails}>
            <div>
              <dt>Email</dt>
              <dd>{supportEmail ? <a href={`mailto:${supportEmail}`}>{supportEmail}</a> : "To be confirmed"}</dd>
            </div>
            <div>
              <dt>Support Channel</dt>
              <dd>{supportChannel || "To be confirmed"}</dd>
            </div>
            <div>
              <dt>Support Hours</dt>
              <dd>{supportHours || "To be confirmed"}</dd>
            </div>
            <div>
              <dt>Address</dt>
              <dd>R14C, Southern View Estate, Orchid Road, Lagos State, Nigeria</dd>
            </div>
          </dl>
        </section>
        <SavingsCta variant="faq" />
      </HomepageSections>
      <SiteFooter />
    </>
  );
}
