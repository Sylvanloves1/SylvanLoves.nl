import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Database, Mail, ShieldCheck, Smartphone } from "lucide-react";
import Footer from "@/components/layout/Footer";
import ThemeToggle from "@/components/ui/ThemeToggle";

export const metadata: Metadata = {
  title: "Privacy Policy | Sylvan Loves",
  description: "How Sylvan Loves handles information on this website and in apps, including local storage, contact requests and your privacy rights.",
  openGraph: {
    title: "Privacy Policy | Sylvan Loves",
    description: "Your information, your choices. Privacy information for the website and apps by Sylvan Loves.",
    type: "website",
  },
};

const sections = [
  { id: "scope", title: "Who is responsible" },
  { id: "apps", title: "Information in the apps" },
  { id: "website", title: "Information on this website" },
  { id: "providers", title: "Service providers & transfers" },
  { id: "retention", title: "Retention & deletion" },
  { id: "security", title: "Security" },
  { id: "rights", title: "Your rights & choices" },
  { id: "updates", title: "Changes to this policy" },
];

const linkStyle = "text-primary underline underline-offset-4 decoration-primary/40 hover:decoration-primary break-words";

export default function PrivacyPage() {
  return (
    <>
      <header className="border-b border-border bg-background/90">
        <div className="container mx-auto flex h-20 items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link href="/" className="font-mono font-bold text-foreground">Sylvan Loves<span className="text-primary">.</span></Link>
          <div className="flex items-center gap-3 sm:gap-6">
            <Link href="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft aria-hidden="true" className="h-4 w-4" /> Back to website</Link>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main id="main-content">
        <section className="relative isolate overflow-hidden border-b border-border bg-surface/50">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-mesh-gradient" />
          <div className="container mx-auto px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <p className="mb-6 flex items-center gap-2 font-mono text-sm text-primary"><ShieldCheck aria-hidden="true" className="h-4 w-4" /> privacy / website & apps</p>
            <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-6xl">Your information.<br /><span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Your choices.</span></h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">Privacy policy for the website and apps by Sylvan Loves. A clear explanation of what stays on your device, what happens when you get in touch, and how to exercise your rights.</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted-foreground">
              <span className="rounded-full border border-border bg-background px-3 py-1 font-mono text-xs">Privacy policy</span>
              <span>Last updated: <time dateTime="2026-12-11">11 December 2026</time></span>
            </div>
            <div className="mt-12 grid gap-4 md:grid-cols-3">
              {[
                { icon: Smartphone, title: "App data stays local", text: "In the current first phase, app data and photos are stored on your phone." },
                { icon: Database, title: "No app account required", text: "The current apps have no account or sign-in functionality." },
                { icon: Mail, title: "A person you can reach", text: "For questions or privacy requests: info@sylvanloves.nl." },
              ].map(({ icon: Icon, title, text }) => (
                <div key={title} className="rounded-2xl border border-border bg-background/80 p-6">
                  <Icon aria-hidden="true" className="mb-4 h-6 w-6 text-primary" />
                  <h2 className="font-semibold">{title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="container mx-auto grid gap-12 px-4 py-14 sm:px-6 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-20 lg:px-8 lg:py-20">
          <aside>
            <nav aria-label="Privacy policy contents" className="lg:sticky lg:top-8">
              <p className="mb-5 font-mono text-xs uppercase tracking-widest text-muted-foreground">On this page</p>
              <ol className="space-y-1">
                {sections.map((section, index) => (
                  <li key={section.id}><a href={`#${section.id}`} className="flex gap-3 rounded-lg px-3 py-2 text-sm text-muted-foreground hover:bg-surface hover:text-foreground"><span className="font-mono text-primary">{String(index + 1).padStart(2, "0")}</span>{section.title}</a></li>
                ))}
              </ol>
            </nav>
          </aside>

          <article aria-label="Privacy policy" className="min-w-0 max-w-3xl space-y-12 text-base leading-7 text-muted-foreground [&_h2]:mb-4 [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:tracking-tight [&_h2]:text-foreground [&_h3]:mb-2 [&_h3]:mt-6 [&_h3]:font-semibold [&_h3]:text-foreground [&_p+p]:mt-4">
            <section id="scope">
              <h2>01. Who is responsible</h2>
              <p>Sylvan Loves, based in the Netherlands, is responsible for the processing of personal information described in this policy. You can contact me at <a className={linkStyle} href="mailto:info@sylvanloves.nl">info@sylvanloves.nl</a>.</p>
              <p>This policy covers this website and the apps published by Sylvan Loves. The app information describes the current first phase of development. Local app storage and information sent through this website are explained separately below.</p>
            </section>

            <section id="apps">
              <h2>02. Information in the apps</h2>
              <p>In their current first phase, the apps do not collect personal information for Sylvan Loves or send your app data or photos to me. There is no account or sign-in functionality. Data and photos used in the apps are stored locally on your phone.</p>
              <p>Local content can still contain personal information, such as a photo of a person. Keeping it on your device means I do not have access to it through the app. No app data is sent to me for analytics or advertising in this phase.</p>
              <h3>Device access and backups</h3>
              <p>You control device permissions in your phone settings. If a feature requests access to photos or other device resources, the operating system lets you manage that permission. Permission to access a resource does not give me remote access to your content.</p>
              <p>Your operating system or backup settings may include locally stored app data in a device or cloud backup. Those copies are managed through your device or backup provider; local storage does not necessarily mean that backups are disabled.</p>
            </section>

            <section id="website">
              <h2>03. Information on this website</h2>
              <h3>Contact messages</h3>
              <p>When you use the contact form, your name, email address and message are processed to receive and respond to your enquiry. The form sends this information through Formspree. If you email me directly, your email address and the contents of your message are processed for the same purpose. Please avoid sending sensitive information that is not needed for your enquiry.</p>
              <p>The legal basis is my legitimate interest in responding to correspondence. Where your enquiry concerns entering into an agreement, processing necessary to take steps at your request before that agreement is the legal basis. Providing contact details is voluntary, but I need a reply address to respond.</p>
              <h3>Hosting and technical information</h3>
              <p>Vercel hosts this website. Delivering and protecting the website involves processing technical request information, such as IP addresses, requested pages, request times and browser information. This serves my legitimate interest in operating a reliable, secure website and preventing abuse.</p>
              <h3>Cookies and local preferences</h3>
              <p>The website stores your light or dark theme preference in your browser&apos;s local storage. This allows your chosen appearance to persist between visits. You can remove it by clearing this website&apos;s browser data. The website code does not integrate advertising trackers or audience analytics.</p>
              <p>Links to external websites, including social profiles, take you to services governed by their own privacy policies.</p>
            </section>

            <section id="providers">
              <h2>04. Service providers & transfers</h2>
              <p>Website information is handled by the providers needed to operate the website and answer your messages:</p>
              <ul className="mt-4 list-disc space-y-3 pl-5">
                <li><strong className="text-foreground">Vercel:</strong> website hosting and technical request processing. <a className={linkStyle} href="https://vercel.com/legal/privacy-notice">Vercel privacy notice</a>.</li>
                <li><strong className="text-foreground">Formspree:</strong> delivery and processing of contact form submissions. <a className={linkStyle} href="https://formspree.io/legal/privacy-policy/">Formspree privacy policy</a>.</li>
                <li><strong className="text-foreground">Email services:</strong> delivery and storage of correspondence when you contact me or receive a reply.</li>
              </ul>
              <p className="mt-4">These providers may process information outside the European Economic Area, including in the United States. Transfers must have a valid basis under applicable data protection law, such as an adequacy decision or standard contractual clauses with any required additional safeguards. Contact me for information about the safeguards applicable to your information.</p>
              <p>Information may also be disclosed where required by law or where necessary to establish, exercise or defend legal claims. Locally stored app content is not shared with these website providers by the apps.</p>
            </section>

            <section id="retention">
              <h2>05. Retention & deletion</h2>
              <h3>On your phone</h3>
              <p>App content remains on your device until you delete it or remove the app&apos;s stored data. Use your device&apos;s storage settings to remove app data, or uninstall the app. The options and effects depend on your operating system. Photos saved outside the app, exported files and backups may remain and must be deleted separately. I cannot retrieve, edit or delete content held only on your phone.</p>
              <h3>Contact and website information</h3>
              <p>Contact messages are kept for as long as needed to handle your enquiry and any necessary follow-up. Information is retained longer only where needed to meet a legal obligation or establish, exercise or defend legal claims. The nature of the enquiry and any unresolved obligations determine that period.</p>
              <p>Technical hosting information is retained according to the provider&apos;s applicable service settings and operational or security requirements. Browser preferences remain until you clear them. You can request deletion of correspondence by emailing <a className={linkStyle} href="mailto:info@sylvanloves.nl">info@sylvanloves.nl</a>.</p>
              <p>There is no app account to delete in the current phase. Removing an app does not delete messages you separately sent through the website or by email.</p>
            </section>

            <section id="security">
              <h2>06. Security</h2>
              <p>Appropriate technical and organisational measures are used to protect personal information, taking account of the nature and risks of the processing. No method of storage or transmission can guarantee absolute security.</p>
              <p>For local app content, your device security matters: use a device lock, keep your operating system up to date and review backup and permission settings. If you suspect a privacy or security issue involving the website or apps, please email me.</p>
            </section>

            <section id="rights">
              <h2>07. Your rights & choices</h2>
              <p>Under applicable data protection law, including the GDPR, you may have the right to:</p>
              <ul className="mt-4 list-disc space-y-2 pl-5">
                <li>Access your personal information and request a copy.</li>
                <li>Correct inaccurate or incomplete information.</li>
                <li>Request deletion or restriction of processing.</li>
                <li>Object to processing based on legitimate interests.</li>
                <li>Receive information in a portable format where the legal conditions apply.</li>
                <li>Withdraw consent where processing is based on consent, without affecting the lawfulness of earlier processing.</li>
              </ul>
              <p className="mt-4">Email <a className={linkStyle} href="mailto:info@sylvanloves.nl">info@sylvanloves.nl</a> to make a request. Describe what your request concerns; do not send a copy of your identity document unless it is necessary and a suitable verification method has been agreed. I may ask for proportionate information to verify your identity.</p>
              <p>I will respond without undue delay and normally within one month. If a lawful extension is needed because of the complexity or number of requests, I will explain why within that first month. Rights are subject to applicable legal conditions and exceptions. For content held only on your device, you manage access and deletion yourself because I do not possess a copy.</p>
              <p>You can also lodge a complaint with the Dutch supervisory authority, the <a className={linkStyle} href="https://www.autoriteitpersoonsgegevens.nl/en">Autoriteit Persoonsgegevens</a>, or the competent data protection authority where you live or work.</p>
            </section>

            <section id="updates">
              <h2>08. Changes to this policy</h2>
              <p>This policy reflects the current website and the first phase of the apps. If future features introduce different data processing, this policy will be updated before that processing begins, and additional notice or consent will be provided where required. The date at the top identifies the latest revision.</p>
            </section>

            <div className="rounded-2xl border border-primary/25 bg-primary/5 p-6 sm:p-8">
              <ShieldCheck aria-hidden="true" className="mb-4 h-7 w-7 text-primary" />
              <h2>Questions about your privacy?</h2>
              <p>Contact Sylvan Loves for questions, requests or concerns about your information.</p>
              <a href="mailto:info@sylvanloves.nl" className="mt-5 inline-flex max-w-full items-center gap-2 break-all font-medium text-primary underline-offset-4 hover:underline">info@sylvanloves.nl <ArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0" /></a>
            </div>
          </article>
        </div>
      </main>
      <Footer />
    </>
  );
}
