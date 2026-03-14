import PolicyPage from '@/Components/PolicyPage';

const sections = [
    {
        body: 'Welcome to EnvoKlear. By accessing or using our website and services, you agree to be bound by these Terms and Conditions. Please read them carefully before proceeding.',
    },
    {
        heading: '1. Acceptance of Terms',
        body: 'By accessing our website at envoklear.info, you confirm that you are at least 18 years of age, have read and understood these Terms, and agree to be legally bound by them. If you do not agree, please discontinue use of our website immediately.',
    },
    {
        heading: '2. Services',
        body: 'EnvoKlear provides digital solutions including web development, mobile application development, digital marketing, SEO optimization, hardware solutions, and cloud services. The details and scope of any specific engagement are governed by a separate service agreement or statement of work.',
    },
    {
        heading: '3. Intellectual Property',
        body: 'All content on this website—including text, graphics, logos, icons, images, audio clips, and software—is the property of EnvoKlear or its content suppliers and is protected by applicable intellectual property laws. You may not reproduce, distribute, or create derivative works without our express written permission.',
    },
    {
        heading: '4. User Conduct',
        body: 'You agree not to:',
        items: [
            'Use the website for any unlawful purpose or in violation of any regulations.',
            'Attempt to gain unauthorized access to any part of the website or its related systems.',
            'Transmit any harmful, offensive, or disruptive content.',
            'Impersonate any person or entity or misrepresent your affiliation with any person or entity.',
            'Interfere with the proper working of the website.',
        ],
    },
    {
        heading: '5. Limitation of Liability',
        body: 'To the fullest extent permitted by law, EnvoKlear shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising out of your access to or use of the website or our services, even if we have been advised of the possibility of such damages.',
    },
    {
        heading: '6. Disclaimer of Warranties',
        body: 'The website and its content are provided on an "as is" and "as available" basis without any warranties of any kind, either express or implied, including but not limited to warranties of merchantability, fitness for a particular purpose, or non-infringement.',
    },
    {
        heading: '7. Third-Party Links',
        body: 'Our website may contain links to third-party websites. These links are provided for your convenience only. EnvoKlear has no control over the content of those sites and accepts no responsibility for them or for any loss or damage that may arise from your use of them.',
    },
    {
        heading: '8. Governing Law',
        body: 'These Terms shall be governed by and construed in accordance with the laws of India. Any disputes arising under these Terms shall be subject to the exclusive jurisdiction of the courts located in Alwar, Rajasthan, India.',
    },
    {
        heading: '9. Changes to Terms',
        body: 'EnvoKlear reserves the right to modify these Terms at any time. Changes will be effective immediately upon posting to the website. Your continued use of the website after any changes constitutes your acceptance of the new Terms.',
    },
    {
        heading: '10. Contact',
        body: 'For any questions regarding these Terms and Conditions, please reach out to us at 118, Khasra No. 1664, Near Trishakti Resort, Old Delhi Road, Bahala, Alwar, Rajasthan – 301001.',
    },
];

export default function TermsConditions() {
    return (
        <PolicyPage
            title="Terms & Conditions"
            subtitle="Please read these terms carefully before using our website and services."
            sections={sections}
        />
    );
}
