import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Read the terms and conditions for using our services.",
};

const sections = [
  {
    title: "Acceptance of Terms",
    content:
      "By accessing or using this website and our services, you agree to be bound by these Terms of Use. If you do not agree with these terms, please do not use our services.",
  },
  {
    title: "Use of Our Services",
    content: "You agree to use our services only for lawful purposes and in accordance with these terms. You must not:",
    items: [
      "Use our services for illegal or unauthorized activities",
      "Attempt to gain unauthorized access to our systems",
      "Interfere with the operation or security of our services",
      "Distribute malicious software or harmful content",
    ],
  },
  {
    title: "User Accounts",
    content:
      "If you create an account, you are responsible for maintaining the confidentiality of your login credentials and for all activities that occur under your account.",
    note: "You agree to notify us promptly if you suspect unauthorized access to your account.",
  },
  {
    title: "Intellectual Property",
    content:
      "All content, branding, designs, features, and materials available through our services are owned by us or our licensors and are protected by applicable intellectual property laws. You may not reproduce or distribute them without prior permission.",
  },
  {
    title: "User Content",
    content:
      "You retain ownership of the content you submit or upload. By submitting content, you grant us permission to use, store, and process it as necessary to provide and maintain our services.",
  },
  {
    title: "Third-Party Services",
    content:
      "Our services may contain links to third-party websites or integrate with external services. We are not responsible for the content, policies, or practices of third-party services.",
  },
  {
    title: "Disclaimer of Warranties",
    content:
      'Our services are provided on an "as is" and "as available" basis, without warranties of any kind, to the extent permitted by applicable law.',
  },
  {
    title: "Limitation of Liability",
    content:
      "To the extent permitted by applicable law, we shall not be liable for indirect, incidental, special, or consequential damages arising from your use of or inability to use our services.",
  },
  {
    title: "Termination",
    content:
      "We reserve the right to suspend or terminate access to our services if you violate these terms or misuse our platform, subject to applicable law.",
  },
  {
    title: "Changes to These Terms",
    content:
      "We may update these Terms of Use from time to time. Any changes will be published on this page with an updated revision date. Continued use of our services after changes take effect constitutes acceptance where permitted by law.",
  },
  {
    title: "Contact Us",
    content: "If you have questions about these Terms of Use, you can contact us at support@example.com.",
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

export default function TermsOfUsePage() {
  return (
    <main className="min-h-screen px-4 py-40! sm:py-16">
      <div className="container max-w-[800px]!">
        <article className="mx-auto">

          <header className="mb-20">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl mb-8">Terms of Use</h1>

            <p className="text-sm text-black/40 bg-blue-50 py-1 px-2 font-medium rounded-sm inline-block">
              Last updated: December 14, 2026
            </p>
          </header>

          <div className="space-y-9">
            {sections.map((section) => (
              <section key={section.title} className="space-y-4">
                <h2 className="text-lg font-bold tracking-tight">{section.title}</h2>

                {section.content && <p className="text-[15px] leading-7 text-muted-foreground">{section.content}</p>}

                {section.items && (
                  <div className="space-y-3">
                    {section.items.map((item) => (
                      <div key={item} className="flex items-center gap-3 text-sm text-muted-foreground">
                        <ListIcon />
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

          <footer className="mt-12 border-t pt-5 text-center text-sm text-muted-foreground">
            © 2026 Your Project. All rights reserved.
          </footer>
        </article>
      </div>
    </main>
  );
}
