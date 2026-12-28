import { site, telLink } from '../data/site.js'
import { Link, usePageMeta } from '../hooks/useRouter.jsx'

const docs = {
  privacy: {
    title: 'Privacy Policy',
    updated: 'December 2026',
    intro: `This Privacy Policy explains how ${site.company} ("1000X", "we", "our") collects, uses, and protects information you share when visiting our website or requesting a quote.`,
    sections: [
      {
        h: 'Information we collect',
        p: 'When you submit our quote form or contact us via WhatsApp, phone, or email, we collect the contact details and project requirements you voluntarily provide (such as your name, company name, email address, phone number, and project description).',
      },
      {
        h: 'How we use your information',
        p: 'We use your details solely to respond to your enquiry, prepare project estimates and architecture proposals, deliver contracted website/app services, and provide ongoing customer support. We never sell or rent your personal data.',
      },
      {
        h: 'Data security & contact',
        p: `We apply reasonable technical and organisational safeguards to protect client data. To request access, correction, or deletion of your information, email ${site.email} or call ${site.phone}.`,
      },
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    updated: 'December 2026',
    intro: `These Terms & Conditions govern the use of this website and digital design, development, and integration services provided by ${site.company} (1000X, A DMS Product Solution).`,
    sections: [
      {
        h: 'Scope & proposals',
        p: 'Every website, e-commerce store, mobile app, or API/Tally integration project begins with a written scope, timeline, and transparent quote agreed upon before work starts. GST applies as per Indian tax regulations.',
      },
      {
        h: 'Ownership & deliverables',
        p: 'Upon full payment of agreed project milestones, clients receive ownership of their custom brand content, domain configurations, and agreed deliverables as defined in the project statement of work.',
      },
      {
        h: 'Third-party services',
        p: 'Integrations with payment gateways (Razorpay, Cashfree, PhonePe, Stripe), WhatsApp Business API, TallyPrime, and logistics providers remain subject to the respective provider’s terms and account approvals.',
      },
    ],
  },
  refund: {
    title: 'Cancellation & Refund Policy',
    updated: 'December 2026',
    intro: `${site.company} strives for complete clarity before any project begins. This policy outlines how cancellations and refunds are handled for 1000X services.`,
    sections: [
      {
        h: 'Before work begins',
        p: 'If you cancel a confirmed order before design or engineering work has commenced, any advance paid will be refunded in full within 7 working days to your original payment method.',
      },
      {
        h: 'Milestone-based projects',
        p: 'For custom websites, e-commerce stores, and mobile apps in progress, completed and approved milestones are non-refundable. Any unused advance for upcoming unstarted stages can be refunded upon written cancellation.',
      },
      {
        h: 'Support & queries',
        p: `For any billing, GST invoice, or cancellation requests, contact our team at ${site.email} or ${site.phone} (${site.hours}).`,
      },
    ],
  },
}

export default function LegalPage({ type }) {
  const doc = docs[type] ?? docs.privacy
  usePageMeta(`${doc.title} | 1000X (${site.company})`, doc.intro)

  return (
    <section className="wrap py-14 lg:py-20">
      <div className="mx-auto max-w-[780px]">
        <Link href="/" className="text-sm font-extrabold text-brand hover:underline">← Back to home</Link>
        <h1 className="section-title mt-5">{doc.title}</h1>
        <p className="mt-3 text-sm font-bold text-muted">
          Last updated: {doc.updated} · {site.company} (GSTIN: {site.gstin})
        </p>
        <p className="mt-6 text-xl leading-relaxed text-text/90">{doc.intro}</p>

        <div className="mt-10 space-y-8 border-t border-line pt-8">
          {doc.sections.map((s) => (
            <div key={s.h}>
              <h2 className="text-2xl">{s.h}</h2>
              <p className="mt-2.5 text-lg leading-relaxed text-muted">{s.p}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-[22px] border border-line bg-surface p-6 text-sm text-muted">
          <p className="font-bold text-text">{site.company}</p>
          <p className="mt-1">{site.address}</p>
          <p className="mt-1">
            Email: <a href={`mailto:${site.email}`} className="font-bold text-brand hover:underline">{site.email}</a> · Phone:{' '}
            <a href={telLink} className="font-bold text-brand hover:underline">{site.phone}</a> · {site.hours}
          </p>
        </div>
      </div>
    </section>
  )
}
