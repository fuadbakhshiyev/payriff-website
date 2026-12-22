export type Block = string | string[];
export type PolicySection = { id: string; title: string; blocks: Block[] };

export const policy: PolicySection[] = [
  {
    id: "overview",
    title: "Overview",
    blocks: [
      "PayRiff has developed this Privacy Statement to explain how we may collect, retain, process, share and transfer your Personal Data when you visit our Site or use our Services. This Privacy Statement applies to your Personal Data when you visit Sites or use Services, and does not apply to online websites or services that we do not own or control, including websites or services of other PayRiff Users.",
      "This Privacy Statement is designed to help you obtain information about our privacy practices and to help you understand your privacy choices when you use our Sites and Services.",
      "Please contact us if you have questions about our privacy practices that are not addressed in this Privacy Statement.",
    ],
  },
  {
    id: "data-we-collect",
    title: "What Personal Data Do We Collect?",
    blocks: [
      "We may collect information about you when you visit our Sites or use our Services, including the following:",
      [
        "Registration and use information",
        "Transaction and experience information",
        "Your company information",
        "Your billing information",
        "Participant information",
        "Send or request money",
        "Pay or request someone else to pay a bill",
        "Add value to your accounts",
        "Other information we collect related to your use of our Sites or Services",
      ],
    ],
  },
  {
    id: "data-retention",
    title: "Why Do We Retain Personal Data?",
    blocks: [
      "We retain Personal Data to fulfil our legal or regulatory obligations and for our business purposes. We may retain Personal Data for longer periods than required by law if it is in our legitimate business interests and not prohibited by law. If your Account is closed, we may take steps to mask Personal Data and other information, but we reserve our ability to retain and access the data for so long as required to comply with applicable laws. We will continue to use and disclose such Personal Data in accordance with this Privacy Statement.",
    ],
  },
  {
    id: "data-processing",
    title: "How Do We Process Personal Data?",
    blocks: [
      "We may process your information for the following reasons:",
      [
        "To operate the Sites and provide the Services",
        "To manage our business needs",
        "To manage risk and protect the Sites, the Services and you from fraud by verifying your identity",
        "To provide personalized Services offered by PayRiff on third-party websites and online services",
        "To comply with our obligations and to enforce the terms of our Sites and Services, including to comply with all applicable laws and regulations.",
      ],
    ],
  },
  {
    id: "data-protection",
    title: "How Do We Protect Your Personal Data?",
    blocks: [
      "We maintain technical, physical, and administrative security measures designed to provide reasonable protection for your Personal Data against loss, misuse, unauthorized access, disclosure, and alteration. The security measures include firewalls, data encryption, physical access controls to our data centres, and information access authorization controls.",
      "While we are dedicated to securing our systems and Services, you are responsible for securing and maintaining the privacy of your password(s) and Account/profile registration information and verifying that the Personal Data we maintain about you is accurate and current. We are not responsible for protecting any Personal Data that we share with a third-party based on an account connection that you have authorized.",
    ],
  },
  {
    id: "what-else",
    title: "What Else Should You Know?",
    blocks: [
      "We may revise this Privacy Statement from time to time to reflect changes to our business, the Sites or Services, or applicable laws. The revised Privacy Statement will be effective as of the published effective date.",
      "If the revised version includes a substantial change, we will provide you with 30 days prior notice by posting notice of the change on the “Policy Update” page of our website. We also may notify Users of the change using email or other means.",
    ],
  },
];
