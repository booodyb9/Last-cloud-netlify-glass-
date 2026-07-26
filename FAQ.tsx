import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { faqsService } from '../services/entityServices';
import type { Faq } from '../types';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [faqs, setFaqs] = useState<Faq[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    faqsService.list().then(setFaqs).catch((e) => console.error('faqs:', e)).finally(() => setLoading(false));
    return faqsService.subscribe(() => {
      faqsService.list().then(setFaqs).catch(() => {});
    });
  }, []);

  return (
    <section id="faq" className="py-24 bg-frost relative overflow-hidden">
      {faqs.length > 0 && (
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: faqs.map((f) => ({
              '@type': 'Question',
              name: f.question,
              acceptedAnswer: { '@type': 'Answer', text: f.answer },
            })),
          })}
        </script>
      )}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-accent text-sm font-bold tracking-widest uppercase mb-3">الأسئلة الشائعة</h2>
          <h3 className="font-display text-3xl md:text-5xl font-extrabold text-ink leading-tight">إجابات لاستفساراتكم</h3>
        </div>

        {loading && (
          <div className="space-y-4">{[1, 2, 3].map((i) => <div key={i} className="h-16 bg-border/30 animate-pulse" />)}</div>
        )}

        {!loading && faqs.length === 0 && (
          <div className="text-center text-gray-500 border border-dashed border-border rounded-sm py-16">
            لا توجد أسئلة شائعة منشورة بعد.
          </div>
        )}

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={faq.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
              className="bg-white border-2 border-gray-200 hover:border-accent transition-colors duration-300"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                aria-expanded={openIndex === index}
                aria-controls={`faq-answer-${faq.id}`}
                className="w-full flex justify-between items-center p-6 text-right focus:outline-none"
              >
                <span className="font-bold text-lg text-ink">{faq.question}</span>
                <ChevronDown className={`h-5 w-5 text-accent transition-transform duration-300 flex-shrink-0 ${openIndex === index ? 'rotate-180' : ''}`} />
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    id={`faq-answer-${faq.id}`}
                    role="region"
                  >
                    <div className="p-6 pt-0 text-gray-600 leading-relaxed">{faq.answer}</div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
