import { site, telLink } from '../data/site.js'
import { usePageMeta } from '../hooks/useRouter.jsx'

const docs = {
  privacy: {
    title: 'Privacy',
    updated: 'December 2026',
    intro: `This Privacy Policy explains how ${site.company} ("1000X", "we", "our") collects, uses, and protects information you share when visiting our website or sending us an enquiry.`,
    sections: [
      {
        h: 'Information we collect',
        p: 'When you submit our enquiry form or contact us via WhatsApp, phone, or email, we collect the contact details and project requirements you voluntarily provide (such as your name, company name, email address, phone number, and project description).',
      },
      {
        h: 'Visits to this website',
        p: `When you send an enquiry through our form, it may include the page you started on and the website or advert that brought you here, so we know which of these are useful.${site.ga4 ? ' We also use Google Analytics to count visits, page views and button clicks. It sets cookies and does not receive the details you type into our forms.' : ''}`,
      },
      {
        h: 'How we use your information',
        p: 'We use your details solely to respond to your enquiry, prepare project estimates and architecture proposals, deliver contracted website/app services, and provide ongoing customer support. We never sell or rent your personal data.',
      },
      {
        h: 'Data security and contact',
        p: `We apply reasonable technical and organisational safeguards to protect client data. To request access, correction, or deletion of your information, email ${site.email} or call ${site.phone}.`,
      },
    ],
  },
  terms: {
    title: 'Terms and conditions',
    updated: 'December 2026',
    intro: `These terms and conditions govern the use of this website and digital design, development, and integration services provided by ${site.company} (1000X, a DMS company).`,
    sections: [
      {
        h: 'Scope and proposals',
        p: 'Every website, e-commerce store, mobile app, or API/Tally integration project begins with a written scope, timeline, and transparent quote agreed upon before work starts. GST applies as per Indian tax regulations.',
      },
      {
        h: 'Ownership and deliverables',
        p: 'Upon full payment of agreed project milestones, clients receive ownership of their custom brand content, domain configurations, and agreed deliverables as defined in the project statement of work.',
      },
      {
        h: 'Third-party services',
        p: 'Integrations with payment gateways (Razorpay, Cashfree, PhonePe, Stripe), WhatsApp Business API, TallyPrime, and logistics providers remain subject to the respective provider’s terms and account approvals.',
      },
    ],
  },
  refund: {
    title: 'Cancellations and refunds',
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
        h: 'Support and queries',
        p: `For any billing, GST invoice, or cancellation requests, contact our team at ${site.email} or ${site.phone} (${site.hours}).`,
      },
    ],
  },
}

export default function LegalPage({ type }) {
  const doc = docs[type] ?? docs.privacy
  usePageMeta(`${doc.title} | 1000X`, doc.intro)

  return (
    <article className="wrap pt-[clamp(40px,5vw,72px)]">
      <div className="mx-auto max-w-[760px]">
        <h1 className="text-[clamp(44px,6vw,80px)]">{doc.title}</h1>
        <p className="mt-5 text-muted">Last updated {doc.updated}</p>
        <p className="mt-7 text-[21px] leading-normal">{doc.intro}</p>
        {doc.sections.map((s) => (
          <section key={s.h} className="mt-10">
            <h2 className="text-[clamp(26px,2.6vw,34px)]">{s.h}</h2>
            <p className="mt-3 text-[19px]">{s.p}</p>
          </section>
        ))}
        <address className="mt-14 border-t border-line pt-7 not-italic text-muted">
          <b className="block text-text">{site.company}</b>
          {site.address}
          <span className="mt-3 block">GSTIN {site.gstin}</span>
          <a href={`mailto:${site.email}`} className="mt-3 block w-fit font-bold text-text underline underline-offset-4">{site.email}</a>
          <a href={telLink} className="mt-2 block w-fit font-bold text-text underline underline-offset-4">{site.phone}</a>
        </address>
      </div>
    </article>
  )
}
