import { Head } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import LandingLayout from '@/Layouts/LandingLayout';

export default function PolicyPage({ title, subtitle, sections }) {
    return (
        <LandingLayout>
            <Head title={title} />

            {/* Hero */}
            <section className="relative py-20 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-primary/10 to-transparent" />
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-center"
                    >
                        <div className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 mb-8">
                            <Sparkles className="w-4 h-4 text-primary mr-2" />
                            <span className="text-sm font-semibold text-white">Legal</span>
                        </div>
                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-6">
                            {title}
                        </h1>
                        {subtitle && (
                            <p className="text-xl text-gray-300 max-w-3xl mx-auto">{subtitle}</p>
                        )}
                    </motion.div>
                </div>
            </section>

            {/* Content */}
            <section className="py-16">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    {sections.map((section, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.05 }}
                            className="mb-10"
                        >
                            {section.heading && (
                                <h2 className="text-2xl font-bold text-white mb-4">
                                    {section.heading}
                                </h2>
                            )}
                            {section.body && (
                                <div className="text-gray-300 leading-relaxed space-y-3">
                                    {section.body.split('\n').map((para, i) =>
                                        para.trim() ? <p key={i}>{para}</p> : null
                                    )}
                                </div>
                            )}
                            {section.items && (
                                <ul className="list-disc list-inside text-gray-300 space-y-2 mt-3">
                                    {section.items.map((item, i) => (
                                        <li key={i}>{item}</li>
                                    ))}
                                </ul>
                            )}
                        </motion.div>
                    ))}

                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="text-gray-500 text-sm mt-12 border-t border-white/10 pt-6"
                    >
                        For questions, contact us at{' '}
                        <a href="mailto:info@envoklear.info" className="text-primary hover:underline">
                            info@envoklear.info
                        </a>
                        {' '}or call{' '}
                        <a href="tel:+919982432654" className="text-primary hover:underline">
                            +91 9982432654
                        </a>.
                    </motion.p>
                </div>
            </section>
        </LandingLayout>
    );
}
