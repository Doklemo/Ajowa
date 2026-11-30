import { generalQuestions } from "../faq-questions";

export const groups = [
  {
    title: "General Questions",
    entries: generalQuestions.map(({ question, answer }) => [question, answer]),
  },
  {
    title: "Account Registration and Verification",
    entries: [
      ["How do I create an Ajowa account?", "Open the Ajowa Mobile App and follow the registration process. You will provide the required information, verify your phone number or email address and complete the required identity verification."],
      ["Why does Ajowa require identity verification?", "Identity verification helps establish the identity of users participating in savings circles. The Phase 1 verification process includes BVN or NIN checks through the platform's identity verification provider."],
      ["Can I create a savings circle immediately after registering?", "You must complete the required account verification before creating a savings circle or participating in the platform's verified-user activities."],
    ],
  },
  {
    title: "Savings Circles",
    entries: [
      ["What types of savings circles are available?", "Ajowa supports Rotation Savings, where members contribute regularly and one member receives the pooled contribution during each payout cycle according to a fixed order, and Travel Goal Savings, where members contribute towards one shared financial target, with a lump-sum disbursement scheduled ahead of the target date."],
      ["What is the difference between Rotation Savings and Travel Goal Savings?", "Rotation Savings is based on members taking turns receiving the pooled contributions. Travel Goal Savings is based on members working towards one shared financial target. The first uses a predetermined payout order, while the second focuses on reaching an agreed target amount by a target date."],
      ["Can I create my own savings circle?", "Yes. Any verified user can create a savings circle. The person who creates the circle automatically becomes its administrator."],
      ["Can I invite friends and family to my circle?", "Yes. Circle administrators can share invitation links or codes with prospective members."],
      ["Can I join a circle created by someone else?", "Yes. You can join a private circle through an invitation link or code. You can also browse available public circles and submit a request to join."],
      ["Does requesting to join a public circle mean I am automatically accepted?", "No. The circle administrator reviews membership requests and makes the final approval or rejection decision."],
      ["Can I belong to more than one savings circle?", "The product documentation does not specify a universal membership limit. The available account and circle rules will determine participation."],
    ],
  },
  {
    title: "Contributions and Payments",
    entries: [
      ["How do members make contributions?", "Members follow the payment instructions provided within their circle in the Ajowa Mobile App. Contribution payments are processed through the platform's integrated payment infrastructure."],
      ["Can I see whether my contribution was successful?", "Yes. The platform provides payment status information, including pending, paid, failed and late statuses where applicable. Members can also access relevant contribution records and receipts."],
      ["What happens if a payment fails?", "The platform provides a payment retry process within the applicable grace period and retry limits. If the issue continues, members should use the available support channel for assistance."],
      ["Can I contribute before the scheduled due date?", "The platform supports early or scheduled pay-ins where the circle's arrangements and payment process permit them."],
      ["Will I receive reminders before contributions are due?", "Ajowa supports notifications for contribution due dates and other important circle activities through the available notification channels."],
    ],
  },
  {
    title: "Payouts and Tracking",
    entries: [
      ["How do payouts work in Rotation Savings?", "Each rotation circle has a fixed payout order established during creation. At each cycle, one member is scheduled to receive the pooled contribution according to that order."],
      ["How do payouts work in Travel Goal Savings?", "Travel Goal Savings is based on a shared financial target. The accumulated funds are scheduled for lump-sum disbursement ahead of the target date rather than being distributed through a rotating payout order."],
      ["Can I track my savings circle's progress?", "Yes. Members can view relevant contribution records, payout information and progress indicators within their circle."],
      ["Can I see what other members have contributed?", "The platform provides members with relevant visibility into contribution activity within their shared circle."],
      ["What is the Ajowa trust score?", "The trust score provides information about a member's contribution performance within a particular savings circle. It is based on the percentage of contributions made on time and the number of completed cycles."],
      ["Does my trust score apply to every circle I join?", "No. In Phase 1, trust scores are specific to individual circles and are not portable across different circles."],
    ],
  },
  {
    title: "Circle Administration and Policies",
    entries: [
      ["What responsibilities does a circle administrator have?", "The administrator creates the circle, establishes its arrangements, manages membership, reviews join requests and monitors circle activity. Administrators also have tools to oversee payouts, manage certain circle changes, download reports and flag disputes."],
      ["Can an administrator reject a join request?", "Yes. The administrator has the authority to approve or reject membership requests."],
      ["Can I leave a savings circle?", "The ability to leave and the financial consequences depend on the exit policy established by the administrator when the circle was created. Members should review the applicable policy before joining or leaving a circle."],
      ["What happens if a member fails to make their contribution?", "Each circle has a default-handling policy established during setup. That policy determines how missed contributions are handled within the circle. Ajowa provides tools to monitor payment activity, but it does not guarantee that every member will meet their financial commitments."],
      ["Does Ajowa guarantee that I will receive my payout?", "Ajowa provides tools for organising savings circles, tracking contributions and monitoring payout activity. However, the platform does not guarantee against member defaults or promise that every member will fulfil their contribution obligations. Members should understand the rules and risks of a savings circle before participating."],
      ["Can a circle administrator pause a circle?", "Yes. The administrator dashboard includes a pause function. Pausing a circle stops new contributions while preserving its existing records and history."],
    ],
  },
  {
    title: "Support and Security",
    entries: [
      ["What should I do if I experience a payment problem?", "Check the payment status and relevant transaction information in your Ajowa account. If the issue remains unresolved, contact the support team through the available support channel and provide the relevant transaction details."],
      ["How can I contact Ajowa?", "You can contact the Ajowa support team using the contact details provided on this page. For account-specific issues, please include enough information to help the team identify the issue without sharing your password or sensitive login credentials."],
      ["Where can I read Ajowa's privacy and usage policies?", "You can access the platform's Privacy Policy and Terms of Service through the relevant links on the website. These documents explain the applicable terms, privacy practices and responsibilities associated with using Ajowa."],
    ],
  },
].map((group) => ({ ...group, id: group.title.toLowerCase().replaceAll(" ", "-") }));
