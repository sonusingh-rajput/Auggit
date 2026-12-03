import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiLayers, FiChevronDown } from "react-icons/fi";

export interface ProductFaqItem {
  q: string;
  a: string;
}

interface ProductFaqSectionProps {
  id?: string;
  title: string;
  subtitle: string;
  faqs: ProductFaqItem[];
  className?: string;
  jsonLd?: Record<string, unknown>;
}

export default function ProductFaqSection({
  id = "faq",
  title,
  subtitle,
  faqs,
  className = "bg-white",
  jsonLd,
}: ProductFaqSectionProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaq((prev) => (prev === index ? null : index));
  };

  return (
    <section id={id} className={`scroll-mt-24 py-20 sm:py-28 ${className}`}>
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#f1f2f2] border border-[#e3e3e3] text-[#41a0c8] text-xs font-bold uppercase tracking-wider shadow-2xs mb-4">
            <FiLayers className="w-3.5 h-3.5 text-[#f7c037]" />
            <span>Frequently Asked Questions</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-[#062039] tracking-tight">
            {title}
          </h2>
          <p className="mt-4 text-slate-600 text-base sm:text-lg">{subtitle}</p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openFaq === index;
            return (
              <div
                key={index}
                className="rounded-2xl border border-slate-200 overflow-hidden bg-white shadow-xs"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(index)}
                  aria-expanded={isOpen}
                  className="w-full p-5 sm:p-6 text-left font-bold text-base sm:text-lg text-[#062039] hover:text-[#1267a7] flex items-center justify-between gap-4 transition-colors cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <span
                    className={`w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center shrink-0 text-[#1267a7] transition-transform duration-200 ${
                      isOpen ? "rotate-180 bg-sky-100" : ""
                    }`}
                  >
                    <FiChevronDown className="w-4 h-4" />
                  </span>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="px-5 pb-6 sm:px-6 sm:pb-7 text-sm sm:text-base text-slate-600 leading-relaxed border-t border-slate-100 pt-4">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
