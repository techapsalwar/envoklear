import PolicyPage from '@/Components/PolicyPage';

const sections = [
    {
        body: 'EnvoKlear ("we", "our", or "us") is committed to protecting your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website envoklear.info or engage with our services.',
    },
    {
        heading: '1. Information We Collect',
        body: 'We may collect the following types of information:',
        items: [
            'Personal identification information: name, email address, phone number, company name.',
            'Technical data: IP address, browser type and version, time zone, operating system.',
            'Usage data: pages visited, time spent on pages, links clicked.',
            'Communications: messages you send us via contact forms or email.',
        ],
    },
    {
        heading: '2. How We Use Your Information',
        body: 'We use the information we collect to:',
        items: [
            'Provide, operate, and maintain our website and services.',
            'Respond to your inquiries, comments, or questions.',
            'Send periodic emails including newsletters (if you opt in).',
            'Improve our website, products, and services.',
            'Comply with applicable laws and regulations.',
        ],
    },
    {
        heading: '3. Cookies',
        body: 'We use cookies and similar tracking technologies to enhance your browsing experience. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent. However, if you do not accept cookies, some parts of our website may not function properly.',
    },
    {
        heading: '4. Data Sharing and Disclosure',
        body: 'We do not sell, trade, or rent your personal information to third parties. We may share your information with trusted service providers who assist us in operating our website and conducting our business, provided they agree to keep this information confidential.',
    },
    {
        heading: '5. Data Security',
        body: 'We implement appropriate technical and organisational measures to protect your personal information against accidental or unlawful destruction, loss, alteration, unauthorised disclosure, or access. However, no method of transmission over the Internet is 100% secure.',
    },
    {
        heading: '6. Data Retention',
        body: 'We retain personal data only for as long as necessary to fulfil the purposes outlined in this policy, or as required by applicable law. When data is no longer needed, we securely delete or anonymise it.',
    },
    {
        heading: '7. Your Rights',
        body: 'You have the right to:',
        items: [
            'Access the personal information we hold about you.',
            'Request correction of inaccurate or incomplete data.',
            'Request deletion of your personal data.',
            'Opt out of marketing communications at any time.',
        ],
    },
    {
        heading: '8. Children\'s Privacy',
        body: 'Our website is not directed at children under the age of 13. We do not knowingly collect personal information from children. If you believe we have inadvertently collected such information, please contact us and we will delete it promptly.',
    },
    {
        heading: '9. Changes to This Policy',
        body: 'We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new policy on this page with a revised effective date. We encourage you to review this policy periodically.',
    },
    {
        heading: '10. Contact Us',
        body: 'If you have questions or concerns about this Privacy Policy, please contact us at 118, Khasra No. 1664, Near Trishakti Resort, Old Delhi Road, Bahala, Alwar, Rajasthan – 301001.',
    },
];

export default function PrivacyPolicy() {
    return (
        <PolicyPage
            title="Privacy Policy"
            subtitle="Your privacy matters to us. Learn how we collect and use your information."
            sections={sections}
        />
    );
}
