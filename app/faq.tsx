import { generalQuestions } from "./faq-questions";
import styles from "./faq.module.css";

export default function Faq() {
  return (
    <section id="faqs" className={styles.section} aria-labelledby="faq-title">
      <div className={styles.inner}>
        <header>
          <h2 id="faq-title">Frequently Asked Questions</h2>
          <a href="/faqs-contact/#frequently-asked-questions" className={styles.cta}>View All FAQs</a>
        </header>
        <div>
          {generalQuestions.map(({ question, answer }, index) => (
            <details className={styles.item} key={question} name="ajowa-faqs" open={index === 0}>
              <summary>
                {question}
                <span className={styles.indicator} aria-hidden="true" />
              </summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
