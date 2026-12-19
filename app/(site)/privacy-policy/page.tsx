// import type { Metadata } from "next";

// export const metadata: Metadata = {
//   title: "Privacy Policy",
//   description: "Learn how we collect and use your information.",
// };

// const sections = [
//   {
//     title: "01. Information We Collect",
//     content:
//       "We may collect information you provide directly, including your name, email address, and account information. We may also collect certain technical information automatically.",
//   },
//   {
//     title: "02. How We Use Your Information",
//     content:
//       "We use the information we collect to provide, maintain, and improve our services, manage user accounts, communicate updates, and protect our platform.",
//   },
//   {
//     title: "03. Cookies and Tracking",
//     content:
//       "We may use cookies and similar technologies to maintain sessions, remember preferences, and understand how visitors interact with our website.",
//   },
//   {
//     title: "04. Data Sharing",
//     content:
//       "We may share information with trusted service providers when necessary to operate our services, or when required by law.",
//   },
//   {
//     title: "05. Data Security",
//     content:
//       "We take reasonable technical and organizational measures to protect your personal information against unauthorized access, loss, or misuse.",
//   },
//   {
//     title: "06. Your Rights",
//     content:
//       "Depending on applicable laws, you may have the right to access, correct, or request deletion of your personal information.",
//   },
//   {
//     title: "07. Changes to This Policy",
//     content:
//       "We may update this policy from time to time. Changes will be published on this page with an updated revision date.",
//   },
// ];

// export default function PrivacyPolicyPage() {
//   return (
//     <main className="mx-auto w-full max-w-3xl px-6 py-16 sm:py-24">
//       <header className="mb-12 space-y-3">
//         <p className="text-sm font-medium text-muted-foreground">
//           LEGAL
//         </p>

//         <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
//           Privacy Policy
//         </h1>

//         <p className="text-sm text-muted-foreground">
//           Last updated: December 14, 2026
//         </p>
//       </header>

//       <div className="space-y-10">
//         <section className="space-y-3">
//           <h2 className="text-xl font-semibold tracking-tight">
//             Introduction
//           </h2>
//           <p className="text-base leading-7 text-muted-foreground">
//             Your privacy is important to us. This policy explains
//             what information we collect, how we use it, and the
//             choices you have when using our services.
//           </p>
//         </section>

//         {sections.map((section) => (
//           <section key={section.title} className="space-y-3">
//             <h2 className="text-xl font-semibold tracking-tight">
//               {section.title}
//             </h2>
//             <p className="text-base leading-7 text-muted-foreground">
//               {section.content}
//             </p>
//           </section>
//         ))}

//         <section className="space-y-3">
//           <h2 className="text-xl font-semibold tracking-tight">
//             08. Contact
//           </h2>
//           <p className="text-base leading-7 text-muted-foreground">
//             If you have questions about this policy, contact us at:
//           </p>
//           <a
//             href="mailto:support@example.com"
//             className="text-primary underline-offset-4 hover:underline"
//           >
//             support@example.com
//           </a>
//         </section>
//       </div>
//     </main>
//   );
// }

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Learn how we collect, use, and protect your information.",
};

const sections = [
  {
    title: "Information We Collect",
    content:
      "We collect information that you provide directly, including when you create an account, sign up for our newsletter, or contact us for support. This may include:",
    items: ["Name and contact information", "Account information", "Device and usage information"],
  },
  {
    title: "How We Use Your Information",
    items: [
      "To provide and maintain our services",
      "To manage your account",
      "To improve our services and user experience",
      "To communicate important updates",
    ],
    highlighted: true,
  },
  {
    title: "Data Security",
    content:
      "We implement appropriate technical and organizational security measures to protect your personal information. However, please note that no method of transmission over the internet is 100% secure.",
    note: "We regularly review and update our security practices to enhance the protection of your data.",
  },
  {
    title: "Cookies and Tracking",
    content:
      "We may use cookies and similar technologies to maintain sessions, remember preferences, and understand how visitors interact with our website.",
  },
  {
    title: "Data Sharing",
    content:
      "We do not sell your personal information. We may share information with trusted service providers when necessary to operate our services or comply with legal obligations.",
  },
  {
    title: "Your Rights",
    content:
      "Depending on applicable laws, you may have the right to access, correct, or request deletion of your personal information.",
  },
  {
    title: "Contact Us",
    content: "If you have questions about this Privacy Policy, you can contact us at support@example.com.",
  },
];

function ListIcon() {
  return (
    <span className="flex size-5 shrink-0 items-center justify-center rounded-full border border-primary/40 text-xs text-primary">
      ✓
    </span>
  );
}

function InfoIcon() {
  return <span className="shrink-0 text-primary">↗</span>;
}

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-muted/40 px-4 py-40! sm:py-16">
      <div className="container max-w-[800px]!">
        <article className="">
          <header className="mb-20">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl mb-8">Privacy Policy</h1>

            <p className="text-sm text-black/40 bg-blue-50 py-1 px-2 font-medium rounded-sm inline-block">Last updated: December 14, 2026</p>
          </header>

          <div className="space-y-9">
            {sections.map((section) => (
              <section key={section.title} className="space-y-4">
                <h2 className="text-lg font-bold tracking-tight">{section.title}</h2>

                {section.content && <p className="text-[15px] leading-7 text-muted-foreground">{section.content}</p>}

                {section.items && (
                  <div className={section.highlighted ? "space-y-4 rounded-lg bg-muted/70 p-5" : "space-y-3"}>
                    {section.items.map((item) => (
                      <div key={item} className="flex items-center gap-3 text-sm text-muted-foreground">
                        {section.highlighted ? <InfoIcon /> : <ListIcon />}
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                )}

                {"note" in section && section.note && (
                  <div className="rounded-r-md border-l-[3px] border-primary bg-primary/5 px-4 py-3 text-sm leading-6 text-primary">
                    {section.note}
                  </div>
                )}
              </section>
            ))}
          </div>

          <footer className="mt-10 border-t pt-5 text-center text-sm text-muted-foreground">
            © 2026 Your Project. All rights reserved.
          </footer>
        </article>
      </div>
    </main>
  );
}
