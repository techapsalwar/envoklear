import PolicyPage from '@/Components/PolicyPage';

const sections = [
    {
        body: 'EnvoKlear provides digital and technology-based services. This Return Policy clarifies our position on the return of deliverables associated with our services.',
    },
    {
        heading: '1. Nature of Our Services',
        body: 'Since EnvoKlear delivers digital products and services (websites, mobile applications, digital marketing campaigns, software solutions, etc.), physical returns are generally not applicable. However, we recognise that delivered digital work may sometimes not meet expectations, and this policy governs how such situations are handled.',
    },
    {
        heading: '2. Revision & Correction Requests',
        body: 'If the delivered work does not conform to the specifications agreed upon in the project brief or statement of work, we will revise the work at no additional charge. We offer:',
        items: [
            'Up to 3 rounds of minor revisions included in standard project pricing.',
            'Additional revisions available at our standard hourly rate.',
            'Bug fixes for technical issues identified within 30 days of project delivery at no extra cost.',
        ],
    },
    {
        heading: '3. Return of Physical Hardware',
        body: 'For hardware solutions supplied by EnvoKlear, the following return conditions apply:',
        items: [
            'Hardware may be returned within 7 days of delivery if it is defective or damaged upon arrival.',
            'The hardware must be unused, in its original packaging, and accompanied by proof of purchase.',
            'Shipping costs for returns are borne by the customer unless the return is due to a defect or error on our part.',
        ],
    },
    {
        heading: '4. Non-Returnable Items',
        body: 'The following are not eligible for return:',
        items: [
            'Custom-developed software or digital assets that have been accepted by the client.',
            'Digital marketing services or SEO campaigns already executed.',
            'Licences for third-party software purchased on behalf of the client.',
            'Hardware that has been used or is returned without original packaging.',
        ],
    },
    {
        heading: '5. How to Initiate a Return',
        body: 'To initiate a return or report an issue with a delivered project, please email info@envoklear.info with your project reference number, a description of the issue, and any supporting documentation (screenshots, error messages, etc.). We will respond within 5 business days.',
    },
    {
        heading: '6. Contact',
        body: 'For return-related queries, please contact us at 118, Khasra No. 1664, Near Trishakti Resort, Old Delhi Road, Bahala, Alwar, Rajasthan – 301001.',
    },
];

export default function ReturnPolicy() {
    return (
        <PolicyPage
            title="Return Policy"
            subtitle="Learn how we handle returns and revision requests."
            sections={sections}
        />
    );
}
