import PolicyPage from '@/Components/PolicyPage';

const sections = [
    {
        body: 'EnvoKlear primarily delivers digital services; however, this Shipping Policy applies to any physical goods or hardware solutions that we supply to our clients.',
    },
    {
        heading: '1. Delivery of Digital Services',
        body: 'All digital deliverables (websites, applications, design files, reports, etc.) are delivered electronically via email, shared cloud storage, or direct deployment to the client\'s servers. No physical shipping is involved for digital projects. Upon completion, you will receive a delivery confirmation email with access instructions.',
    },
    {
        heading: '2. Shipping of Physical Products',
        body: 'For hardware solutions and physical products, the following shipping terms apply:',
        items: [
            'We ship within India only, unless otherwise agreed in writing.',
            'Standard delivery time: 5–10 business days from the date of order confirmation.',
            'Expedited shipping options may be available at an additional charge — please contact us for details.',
            'Orders are processed on business days (Monday to Saturday, excluding public holidays).',
        ],
    },
    {
        heading: '3. Shipping Charges',
        body: 'Shipping charges, if applicable, will be communicated to you before order confirmation. Charges vary based on the size, weight, and destination of the shipment. Free shipping may be offered for orders above a certain value — such promotions will be communicated separately.',
    },
    {
        heading: '4. Order Tracking',
        body: 'Once your order has been dispatched, you will receive a tracking number and carrier details via email. You can use this information to monitor the delivery status of your shipment.',
    },
    {
        heading: '5. Delivery Issues',
        body: 'If your shipment is delayed, lost, or arrives damaged, please notify us within 48 hours of the expected delivery date at info@envoklear.info. We will investigate the matter with the carrier and work to resolve the issue promptly.',
    },
    {
        heading: '6. International Shipping',
        body: 'We do not currently offer international shipping. If you require hardware solutions to be delivered outside India, please contact us directly to discuss your requirements.',
    },
    {
        heading: '7. Address Accuracy',
        body: 'Please ensure that the shipping address provided at the time of order is accurate and complete. EnvoKlear is not responsible for delays or non-delivery resulting from incorrect or incomplete address information provided by the client.',
    },
    {
        heading: '8. Contact',
        body: 'For shipping-related queries, please contact us at 118, Khasra No. 1664, Near Trishakti Resort, Old Delhi Road, Bahala, Alwar, Rajasthan – 301001.',
    },
];

export default function ShippingPolicy() {
    return (
        <PolicyPage
            title="Shipping Policy"
            subtitle="Delivery information for digital services and physical hardware products."
            sections={sections}
        />
    );
}
