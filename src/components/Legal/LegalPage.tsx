import { Link } from 'react-router-dom';
import Seo from '../common/Seo';
import FindSheltaLogo from '../common/FindShelterLogo';

const privacySections = [
  ['About this policy', 'FindShelta operates a property discovery platform at findshelta.com. This policy explains how we handle information when you browse stays, create an account, save listings, list properties, or contact a host. For privacy questions or requests, email support@findshelta.com.'],
  ['Information we collect', 'Account information includes your name, email address, account role, and any WhatsApp number you provide. We store wishlist entries, saved searches, alerts, and agent applications. Agents provide property descriptions, addresses, prices, photos, amenities, and contact details for publication. We also record activity such as page visits, Book or WhatsApp taps, listing and city identifiers, referral codes, and event timestamps. Our hosting and analytics providers may process device, browser, cookie, and network information.'],
  ['Google sign-in', 'If you choose Continue with Google, Google supplies basic account information such as your name, email address, profile picture, and account identifier to authenticate your account through Supabase. We use this information to create and secure your FindShelta account. This sign-in feature does not request access to your Gmail messages, contacts, Google Drive files, or calendar. We do not sell Google account information or use Google sign-in data for advertising. You can revoke FindShelta access through the third-party connections settings in your Google Account. Revoking access does not itself delete your FindShelta account.'],
  ['How we use information', 'We use information to authenticate users, operate account features, publish and moderate listings, process agent applications, send account and verification emails, respond to support requests, and protect the service. Listing interaction records and referral codes help us understand which properties and campaigns bring visitors and booking enquiries to FindShelta.'],
  ['Cookies, local storage, and advertising', 'FindShelta uses browser storage to maintain sign-in sessions, preferences, and referral codes. Google Tag Manager and Meta Pixel support analytics and advertising measurement. Meta may receive page visits and booking interaction details, including listing, city, agent, and referral identifiers, along with browser or device information collected by its technology. Browser cookie and storage settings, tracking protection, and your Google and Meta advertising settings provide controls over some of this processing. Blocking storage or scripts may affect features.'],
  ['Who receives information', 'We use service providers including Supabase for authentication and data storage, our website hosting provider, and email delivery providers such as Resend. Google and Meta process information for their respective sign-in, analytics, and advertising services. Public listings display the property and host information submitted for publication. Opening WhatsApp takes you to an external service; the host receives the message and information you choose to send, subject to WhatsApp’s policies and the host’s own practices. Information may also be disclosed where required by law or to investigate abuse and protect users.'],
  ['Storage, security, and retention', 'Information may be processed outside your country by our service providers. We use access controls and authentication to protect accounts, but no online service can guarantee absolute security. We retain account and activity information for as long as needed to operate the service, address disputes, prevent abuse, and meet applicable obligations. Deletion requests may be subject to those needs; backup copies may remain until the relevant backup cycle expires.'],
  ['Your choices and deletion requests', 'You can browse public listings without an account, choose email sign-in instead of Google, and decide what to send to a host. To request access, correction, deletion, or to raise an objection about your information, email support@findshelta.com using the subject Privacy request. To request account deletion, use Account deletion as the subject and identify the email address on your account. We may verify your identity before acting. Revoke Google access separately in your Google Account settings if desired.'],
  ['Children and policy changes', 'FindShelta accounts and booking enquiries are intended for adults aged 18 or older. Contact us if you believe a child has provided personal information. We may update this policy as the service changes and will display the updated date on this page.'],
];

const termsSections = [
  ['Using FindShelta', 'These terms govern your use of findshelta.com and its account and listing features. By creating an account or using the service, you agree to these terms. If you do not agree, discontinue use. You must be at least 18 to create an account, submit listings, or arrange a stay. Contact support@findshelta.com with questions.'],
  ['Our role', 'FindShelta helps guests discover properties and contact hosts or agents. Browsing is public; booking contact and saved stays require an account. FindShelta does not collect accommodation payments through its listing contact feature. Availability, dates, final prices, deposits, cancellation conditions, refunds, and the accommodation agreement are arranged directly between you and the host.'],
  ['Accounts and Google sign-in', 'Provide accurate account information and keep your sign-in credentials secure. You may register with email or Google where available. You are responsible for activity you authorise through your account and should report suspected misuse promptly. Google sign-in is also subject to Google’s applicable terms. Our Privacy Policy explains the information used for authentication and other features.'],
  ['Listings and agent responsibilities', 'Agents must be authorised to advertise each property and provide accurate descriptions, locations, photos, prices, room counts, contact details, and availability information. Only submit material you own or have permission to publish. You give FindShelta permission to host, display, and format that material to operate and promote its listings. We may review, refuse, remove, or correct listings and suspend access for misleading content, unauthorised listings, or abuse.'],
  ['Booking and payments', 'Confirm the property, host identity, total cost, dates, payment recipient, cancellation policy, and refund conditions before sending money. Displayed nightly prices may exclude host-imposed charges or deposits that must be confirmed directly. Listing approval or a partner badge reflects a platform review and is not a guarantee of availability, ownership, property condition, or performance. Report suspicious activity to support@findshelta.com.'],
  ['Acceptable use', 'Do not submit fraudulent listings, impersonate others, harass users, publish unlawful material, infringe intellectual property, scrape personal information, attempt unauthorised access, or interfere with the service. Do not use FindShelta to facilitate unlawful transactions.'],
  ['External services and subscriptions', 'Google, WhatsApp, and other linked services operate under their own terms and privacy policies. If you purchase a FindShelta agent subscription, review the price, duration, access conditions, and any cancellation or refund terms presented for that plan before paying. An agent subscription does not guarantee enquiries or bookings.'],
  ['Service availability and responsibility', 'We aim to keep listings and account features available and accurate, but information and availability can change. We do not guarantee uninterrupted access or the accuracy of information supplied by third parties. Each party remains responsible for its own conduct and obligations. Nothing in these terms excludes rights or responsibilities that cannot be excluded under applicable law.'],
  ['Suspension, closure, and disputes', 'We may restrict accounts or remove content where reasonably needed to address breaches, security threats, or legal obligations. You may request account closure by emailing support@findshelta.com. Contact the host first about a stay or payment dispute; you may also report it to FindShelta for review. These terms are governed by applicable Nigerian law, subject to any mandatory rights that apply to you.'],
  ['Changes and contact', 'We may update these terms as the service changes. The date shown on this page identifies the latest version. Review material changes before continuing to use account or listing features. Questions and complaints can be sent to support@findshelta.com.'],
];

const LegalPage: React.FC<{ kind: 'privacy' | 'terms' }> = ({ kind }) => {
  const isPrivacy = kind === 'privacy';
  const title = isPrivacy ? 'Privacy Policy' : 'Terms of Service';
  const sections = isPrivacy ? privacySections : termsSections;
  return (
    <div className="min-h-screen bg-[color:var(--bg)]">
      <Seo title={`${title} | FindShelta`} description={`${title} for FindShelta accounts, property listings, and booking enquiries.`} canonicalPath={isPrivacy ? '/privacy' : '/terms'} />
      <header className="border-b border-[color:var(--border)] bg-[color:var(--surface-solid)]">
        <div className="section-shell flex min-h-20 items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2 text-xl font-extrabold text-[color:var(--text)]"><FindSheltaLogo size={36} />FindShelta</Link>
          <Link to="/dashboard" className="text-sm font-bold text-[color:var(--brand)]">Browse stays</Link>
        </div>
      </header>
      <main className="mx-auto max-w-4xl px-5 py-12 sm:px-8 sm:py-20">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-[color:var(--brand)]">FindShelta · Legal</p>
        <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-[color:var(--text)] sm:text-6xl">{title}</h1>
        <p className="mt-4 text-sm text-[color:var(--text-muted)]">Last updated: 31 December 2026</p>
        <nav aria-label="Legal pages" className="mt-6 flex flex-wrap gap-5 border-b border-[color:var(--border)] pb-6 text-sm font-bold text-[color:var(--brand)]">
          <Link to="/privacy" aria-current={isPrivacy ? 'page' : undefined}>Privacy Policy</Link>
          <Link to="/terms" aria-current={!isPrivacy ? 'page' : undefined}>Terms of Service</Link>
          <a href="mailto:support@findshelta.com">Contact support</a>
        </nav>
        <div className="mt-10 space-y-9">
          {sections.map(([heading, text], index) => <section key={heading}><h2 className="text-xl font-bold text-[color:var(--text)]">{index + 1}. {heading}</h2><p className="mt-3 text-base leading-8 text-[color:var(--text-muted)]">{text}</p></section>)}
        </div>
      </main>
    </div>
  );
};

export default LegalPage;
