import PolicyPage from '@/Components/PolicyPage';

const sections = [
    {
        body: 'This Refund Policy outlines the conditions under which EnvoKlear ("we", "our", or "us") offers refunds for our digital services. Please read this policy carefully before engaging our services.',
    },
    {
        heading: '1. General Policy',
        body: 'EnvoKlear provides digital services including web development, mobile application development, digital marketing, SEO, hardware solutions, and cloud services. Due to the nature of these services, all payments are generally non-refundable once work has commenced. However, we are committed to client satisfaction and handle refund requests on a case-by-case basis.',
    },
    {
        heading: '2. Eligibility for Refunds',
        body: 'A refund may be considered under the following circumstances:',
        items: [
            'The project has not yet been started and a written cancellation request is submitted within 48 hours of payment.',
            'EnvoKlear fails to deliver the agreed-upon deliverables within the stipulated timeline without prior communication.',
            'The delivered work fundamentally deviates from the agreed scope of work as documented in the signed agreement.',
        ],
    },
    {
        heading: '3. Non-Refundable Situations',
        body: 'Refunds will not be issued in the following cases:',
        items: [
            'Work has already commenced or been partially completed.',
            'The client changes their mind about the project scope or requirements after work has begun.',
            'Delays caused by the client, including failure to provide content, feedback, or approvals in a timely manner.',
            'Third-party costs (domain registration, hosting fees, software licences, etc.) are non-refundable.',
            'Dissatisfaction based on subjective preference rather than failure to meet agreed specifications.',
        ],
    },
    {
        heading: '4. Refund Process',
        body: 'To request a refund, please contact us at info@envoklear.info with:\n- Your name and contact details\n- Invoice or order number\n- A detailed description of the reason for the refund request\n\nWe will review your request within 7 business days and respond with our decision. Approved refunds will be processed within 10–15 business days via the original payment method.',
    },
    {
        heading: '5. Partial Refunds',
        body: 'In cases where work has been partially completed, EnvoKlear may, at its discretion, offer a partial refund corresponding to the portion of work not yet performed.',
    },
    {
        heading: '6. Disputes',
        body: 'If you are dissatisfied with a refund decision, you may escalate the matter by contacting our management team. We are committed to resolving disputes fairly and in accordance with applicable Indian consumer protection laws.',
    },
    {
        heading: '7. Contact',
        body: 'For refund-related queries, please contact us at 118, Khasra No. 1664, Near Trishakti Resort, Old Delhi Road, Bahala, Alwar, Rajasthan – 301001.',
    },
];

export default function RefundPolicy() {
    return (
        <PolicyPage
            title="Refund Policy"
            subtitle="Understand our refund process and eligibility criteria."
            sections={sections}
        />
    );
}
