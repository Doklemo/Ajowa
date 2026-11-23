import styles from "./faq.module.css";

const questions = [
  {
    question: "What is Ajowa?",
    answer: "Ajowa is a digital platform that helps individuals and groups organise and manage savings circles. It supports two types of savings arrangements: Rotation Savings and Travel Goal Savings. Through the Ajowa PWA, users can create or join circles, manage contributions, monitor progress and follow payout activity.",
  },
  {
    question: "What is Ajo or Esusu?",
    answer: "Ajo and Esusu are traditional group savings arrangements where members contribute money according to agreed terms. Depending on the arrangement, members may take turns receiving the pooled contributions or save towards a shared financial objective. Ajowa brings these group savings concepts into a structured digital platform.",
  },
  {
    question: "Is Ajowa a mobile app?",
    answer: "Ajowa is a Progressive Web App (PWA). You can access it through a compatible web browser. It is designed to provide a mobile-friendly experience without requiring a traditional native app download from an app store.",
  },
  {
    question: "What can I do on the Ajowa platform?",
    answer: "You can create an account, complete identity verification, create or join savings circles, make contributions, monitor payments, view contribution history, follow payout activity and manage your circles if you are an administrator.",
  },
  {
    question: "Who can use Ajowa?",
    answer: "Ajowa's Phase 1 experience is designed primarily for the Nigerian market. Nigerians abroad may also be supported through available payment channels and the platform's supported payment arrangements. Identity verification and payment eligibility requirements apply.",
  },
];

export default function Faq() {
  return (
    <section id="faqs" className={styles.section} aria-labelledby="faq-title">
      <div className={styles.inner}>
        <header>
          <h2 id="faq-title">Frequently Asked Questions</h2>
          <button type="button" className={styles.cta} disabled>View All FAQs</button>
        </header>
        <div>
          {questions.map(({ question, answer }, index) => (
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
