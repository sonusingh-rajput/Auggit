import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import ProductFaqSection from "../components/common/ProductFaqSection";
import {
  FiDatabase,
  FiShield,
  FiZap,
  FiTrendingUp,
  FiLock,
  FiCloud,
  FiCheckCircle,
  FiArrowRight,
  FiLayers,
  FiCpu,
  FiBarChart2,
} from "react-icons/fi";
import { SiSap } from "react-icons/si";

const features = [
  {
    icon: FiDatabase,
    title: "Precision Data Carving",
    description:
      "Instead of copying entire SAP systems, SLaiCE allows organizations to carve out precise subsets of data using defined parameters, eliminating terabytes of legacy data.",
  },
  {
    icon: FiShield,
    title: "Seamless Compliance",
    description:
      "Meet Indian Companies Act mandates without full system replication. Host regulated data in a live, SAP-native environment within India.",
  },
  {
    icon: FiZap,
    title: "Real-Time Performance",
    description:
      "Built on SAP's native SLT framework, SLaiCE performs in near real-time while production environments remain fully available.",
  },
  {
    icon: FiTrendingUp,
    title: "Accelerated Migrations",
    description:
      "Ditch the 'copy-everything' approach to S/4HANA transitions. Selectively migrate only critical data subsets and minimize downtime.",
  },
  {
    icon: FiCloud,
    title: "Low-Cost Test Environments",
    description:
      "Extract exact production data 'slices' to build high-performance test environments that accelerate releases while slashing infrastructure costs.",
  },
  {
    icon: FiLock,
    title: "Native SAP Integration",
    description:
      "Runs entirely within the existing SAP landscape without storing or processing data outside it, leveraging SLT, SAP Data Services, and other SAP-native technologies.",
  },
];

const benefits = [
  {
    icon: FiCpu,
    title: "Targeted Extraction",
    desc: "Extract precisely what you need instead of reprocessing entire databases.",
  },
  {
    icon: FiShield,
    title: "Data Sovereignty",
    desc: "Stay compliant without full database replication across borders.",
  },
  {
    icon: FiTrendingUp,
    title: "Cost Efficiency",
    desc: "Reduce infrastructure costs and accelerate time to production.",
  },
  {
    icon: FiLock,
    title: "Data Masking",
    desc: "Supports data scrambling for sensitive information in non-prod environments.",
  },
  {
    icon: FiDatabase,
    title: "Broad Compatibility",
    desc: "Works on SAP ECC, SAP S/4HANA on-premise, and private cloud.",
  },
  {
    icon: FiLayers,
    title: "Add-on Support",
    desc: "Supports custom and partner add-on tables seamlessly.",
  },
];

const steps = [
  {
    number: "01",
    title: "Connect to SAP",
    desc: "Securely connect SLaiCE to your existing SAP landscape (ECC or S/4HANA) with minimal configuration.",
  },
  {
    number: "02",
    title: "Configure Parameters",
    desc: "Define your data extraction parameters—company codes, document types, date ranges, and more.",
  },
  {
    number: "03",
    title: "Carve & Comply",
    desc: "SLaiCE extracts a precise subset of data, ensuring compliance and ready for reporting or migration.",
  },
];

const slaiceFaqs = [
  {
    id: "01",
    question: "What is SLaiCE?",
    answer:
      "SLaiCE is an SAP-approved product and published on the SAP Store, that selectively moves data subsets between SAP systems, with optional data masking, while preserving system integrity. Built using SAP products and tools, it runs entirely within the existing SAP landscape and never moves data outside it.",
  },
  {
    id: "02",
    question: "How does SLaiCE work?",
    answer:
      "SLaiCE works by identifying the required data in the source SAP system based on predefined rules such as date ranges, business objects, or organizational structures. Once configured, it securely moves only the selected data to one or more target systems, following SAP's standard business and security controls.",
  },
  {
    id: "03",
    question: "What is SAP data subsetting?",
    answer:
      "SAP data subsetting is the process of extracting a defined, consistent portion of SAP data, such as a specific company code or time period, instead of copying an entire system. It is used to build smaller, targeted environments for testing, migration, or compliance without the cost of a full replication.",
  },
  {
    id: "04",
    question: "What technology does SLaiCE use?",
    answer:
      "SLaiCE is built entirely on SAP-native technologies, leveraging SLT (SAP Landscape Transformation) replication services, SAP Data Services, and other SAP-provided solutions. This native foundation ensures seamless integration and consistent performance within an organization's existing SAP landscape, without relying on external or third-party replication tools.",
  },
  {
    id: "05",
    question: "What platforms does SLaiCE work on?",
    answer:
      "SLaiCE works on SAP ECC, SAP S/4HANA on premise, and SAP S/4HANA private cloud. This covers organizations still running ECC, those already on S/4HANA, and those operating in a private cloud SAP environment, without requiring a separate version of the tool for each platform.",
  },
  {
    id: "06",
    question: "Does SLaiCE support data masking or scrambling?",
    answer:
      "Yes, SLaiCE supports data masking and scrambling, applied at the point of extraction from the source system. Masking rules are configured based on business requirements, data objects, and field level sensitivity. If data is already masked or encrypted at the source, SLaiCE replicates it in that same protected form.",
  },
  {
    id: "07",
    question: "Does SLaiCE support custom or add-on tables?",
    answer:
      "Yes, SLaiCE supports custom tables and partner add-ons. These can be selected for data slicing, masked where required, and included in dependency-aware replication scenarios alongside standard SAP tables. No additional development work is needed to bring custom or partner add-on tables into the replication process.",
  },
  {
    id: "08",
    question: "What is the execution process of SLaiCE?",
    answer:
      "SLaiCE follows a source-system-driven execution process, meaning every activity is initiated and executed from the source SAP system itself. From there, data is selectively extracted to one or more target systems, using SAP-native mechanisms to control selection, entirely within the customer's own SAP landscape.",
  },
  {
    id: "09",
    question: "Where does SLaiCE store the extracted data?",
    answer:
      "SLaiCE does not extract the data outside the customer’s SAP landscape. SLaiCE moves data directly from the source to target while data that is already encrypted at the source stays encrypted during replication, so confidentiality and integrity are maintained across the entire landscape.",
  },
  {
    id: "10",
    question: "Can SLaiCE process unstructured data?",
    answer:
      "SLaiCE does not independently scan or classify structured or unstructured data on its own. Instead, it integrates with existing SAP or third-party data discovery and classification tools already in the customer's landscape, then replicates data according to the classifications and masking policies those tools define.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: slaiceFaqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

interface SlaiceFeature {
  icon: any;
  title: string;
  description: string;
}

interface SlaiceBenefit {
  icon: any;
  title: string;
  desc: string;
}

const FeatureCard = ({ feature, index }: { feature: SlaiceFeature; index: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const Icon = feature.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 25 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="bg-white rounded-3xl p-7 border border-slate-200/90 shadow-[0_10px_30px_rgba(6,32,57,0.06)] hover:shadow-xl hover:border-[#41a0c8]/60 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group"
    >
      <div>
        <div className="w-12 h-12 rounded-2xl bg-sky-50 text-[#1267a7] border border-sky-100 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
          <Icon className="w-6 h-6" />
        </div>
        <h3 className="text-xl font-bold text-[#062039] group-hover:text-[#1267a7] transition-colors mb-2">
          {feature.title}
        </h3>
        <p className="text-sm text-slate-600 leading-relaxed">
          {feature.description}
        </p>
      </div>
    </motion.div>
  );
};

const BenefitCard = ({ benefit, index }: { benefit: SlaiceBenefit; index: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const Icon = benefit.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      className="flex items-start gap-4 p-5 rounded-2xl bg-white border border-slate-200/90 shadow-[0_8px_24px_rgba(6,32,57,0.04)] hover:border-[#41a0c8]/60 hover:shadow-md transition-all"
    >
      <div className="w-10 h-10 rounded-xl bg-sky-50 text-[#1267a7] border border-sky-100 flex items-center justify-center shrink-0">
        <Icon className="w-5 h-5" />
      </div>
      <div>
        <h4 className="text-sm font-bold text-[#062039]">{benefit.title}</h4>
        <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">{benefit.desc}</p>
      </div>
    </motion.div>
  );
};

export default function ProductSlaice() {
  const heroRef = useRef(null);
  const isHeroInView = useInView(heroRef, { once: true, amount: 0.3 });

  return (
    <div className="relative min-h-screen bg-white text-[#14233d] selection:bg-[#41a0c8] selection:text-white overflow-x-hidden">

      {/* ========== HERO SECTION ========== */}
      <section
        ref={heroRef}
        className="relative bg-gradient-to-br from-[#06172f] via-[#0a3159] to-[#087ca7] text-white pt-28 pb-20 sm:pt-36 sm:pb-28 overflow-hidden"
      >
        {/* Ambient radial accents */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full border border-white/5 bg-radial from-[#41a0c8]/25 via-transparent to-transparent blur-3xl" />
          <div className="absolute bottom-[-150px] left-[-100px] w-[500px] h-[500px] rounded-full border border-white/5 bg-radial from-[#1267a7]/25 via-transparent to-transparent blur-2xl" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 text-center lg:text-left space-y-6"
          >
            <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-[#9eddf7] text-xs font-bold uppercase tracking-widest shadow-sm">
              SAP Integration Engine
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.06]">
              SLaiCE <br className="sm:hidden" />
              <span className="bg-gradient-to-r from-[#41a0c8] via-[#9eddf7] to-[#10b981] bg-clip-text text-transparent">
                Integration
              </span>
            </h1>

            <p className="text-slate-200 text-base sm:text-lg leading-relaxed max-w-xl mx-auto lg:mx-0">
              Seamlessly connect your SAP landscape with real-time, parameter-driven
              data extraction—eliminating the need for full system replication while
              ensuring compliance and reducing infrastructure costs.
            </p>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <a
                href="#features"
                className="px-7 py-3.5 rounded-xl bg-[#f7c037] hover:bg-[#e5b02a] text-[#062039] font-bold text-sm shadow-[0_8px_24px_rgba(247,192,55,0.3)] hover:scale-105 active:scale-95 transition-all flex items-center gap-2 cursor-pointer"
              >
                Explore Features
                <FiArrowRight className="w-4 h-4" />
              </a>
              <a
                href="https://www.sap.com/products/erp/partners/vouch-application-private-limited-slaice-for-sap-hana.html"
                target="_blank"
                rel="noopener noreferrer"
                className="px-7 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 text-white font-bold text-sm border border-white/25 hover:border-white/40 transition-all flex items-center gap-2 cursor-pointer shadow-md"
              >
                <SiSap className="w-4 h-4 text-[#9eddf7]" />
                View Partner Page
              </a>
            </div>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs font-semibold text-slate-300 pt-2">
              <span className="flex items-center gap-2">
                <FiCheckCircle className="w-4 h-4 text-emerald-400" />
                SAP Certified
              </span>
              <span className="flex items-center gap-2">
                <FiCheckCircle className="w-4 h-4 text-emerald-400" />
                Patent Pending
              </span>
              <span className="flex items-center gap-2">
                <FiCheckCircle className="w-4 h-4 text-emerald-400" />
                Near-Zero Latency
              </span>
            </div>
          </motion.div>

          {/* Right Architecture Visualizer */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isHeroInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative rounded-3xl p-2 sm:p-3 bg-white/10 backdrop-blur-md border border-white/20 shadow-[0_20px_60px_rgba(0,0,0,0.35)]">
              <div className="bg-white rounded-2xl p-6 sm:p-8 text-[#062039]">
                <div className="flex items-center justify-between pb-6 border-b border-slate-200">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-2xl bg-sky-50 border border-sky-100 text-[#1267a7] flex items-center justify-center">
                      <FiDatabase className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-bold text-[#062039] text-base">SAP ECC / S4HANA</h3>
                      <p className="text-xs text-slate-500">Live Production Environment</p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    Connected
                  </span>
                </div>

                <div className="py-6 space-y-4">
                  <div className="flex items-center justify-between text-xs text-slate-500 font-semibold">
                    <span>Carving Stream</span>
                    <span className="font-mono text-[#1267a7]">SLT Direct Replication</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                    <motion.div
                      className="bg-gradient-to-r from-[#41a0c8] to-[#1267a7] h-full rounded-full"
                      animate={{ width: ["30%", "85%", "60%", "95%"] }}
                      transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-3 pt-2">
                    <div className="p-3 rounded-2xl bg-[#f8fafc] border border-slate-200/80 text-center">
                      <p className="text-xs text-slate-500">Data Reduced</p>
                      <p className="text-sm font-black text-[#062039] mt-0.5">Up to 70%</p>
                    </div>
                    <div className="p-3 rounded-2xl bg-[#f8fafc] border border-slate-200/80 text-center">
                      <p className="text-xs text-slate-500">Downtime</p>
                      <p className="text-sm font-black text-emerald-600 mt-0.5">0 Hours</p>
                    </div>
                    <div className="p-3 rounded-2xl bg-[#f8fafc] border border-slate-200/80 text-center">
                      <p className="text-xs text-slate-500">Latency</p>
                      <p className="text-sm font-black text-[#1267a7] mt-0.5">&lt; 100ms</p>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200 flex items-center justify-between text-xs text-slate-600 font-semibold">
                  <span className="flex items-center gap-2">
                    <SiSap className="w-5 h-5 text-[#1267a7]" />
                    Section 128 Native Alignment
                  </span>
                  <span className="text-emerald-600 font-bold">100% In-Country</span>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </section>

      {/* ========== FEATURES SECTION ========== */}
      <section id="features" className="scroll-mt-24 py-20 sm:py-28 bg-[#f8fafc] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#f1f2f2] border border-[#e3e3e3] text-[#41a0c8] text-xs font-bold uppercase tracking-wider shadow-2xs mb-4">
              <FiLayers className="w-3.5 h-3.5 text-[#f7c037]" />
              <span>Key Capabilities</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-[#062039] tracking-tight">
              Select. Filter. Save.{" "}
              <span className="bg-gradient-to-r from-[#41a0c8] to-[#1267a7] bg-clip-text text-transparent">
                It's That Simple.
              </span>
            </h2>
            <p className="mt-4 text-slate-600 text-base sm:text-lg">
              SLaiCE gives you the power to carve out exactly the data you need with
              full control and zero overhead.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {features.map((feature, index) => (
              <FeatureCard key={index} feature={feature} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* ========== HOW IT WORKS ========== */}
      <section className="py-20 sm:py-28 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#f1f2f2] border border-[#e3e3e3] text-[#41a0c8] text-xs font-bold uppercase tracking-wider shadow-2xs mb-4">
              <FiZap className="w-3.5 h-3.5 text-[#f7c037]" />
              <span>How It Works</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-[#062039] tracking-tight">
              From Connection to{" "}
              <span className="bg-gradient-to-r from-[#41a0c8] to-[#1267a7] bg-clip-text text-transparent">
                Compliance in 3 Steps
              </span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 relative">
            <div className="hidden md:block absolute top-1/2 left-[15%] right-[15%] h-0.5 bg-gradient-to-r from-[#9eddf7] via-[#41a0c8] to-[#9eddf7] -translate-y-1/2" />
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative bg-white rounded-3xl p-7 border border-slate-200/90 shadow-[0_10px_30px_rgba(6,32,57,0.06)] hover:shadow-xl hover:border-[#41a0c8]/60 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#1267a7] to-[#41a0c8] text-white flex items-center justify-center font-black text-xs shadow-2xs">
                      {step.number}
                    </span>
                    <div className="w-11 h-11 rounded-2xl bg-sky-50 text-[#1267a7] border border-sky-100 flex items-center justify-center group-hover:scale-110 transition-transform">
                      {index === 0 && <FiDatabase className="w-5 h-5" />}
                      {index === 1 && <FiLayers className="w-5 h-5" />}
                      {index === 2 && <FiShield className="w-5 h-5" />}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-[#062039] mb-2">{step.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== BENEFITS / WHY SLaiCE ========== */}
      <section className="py-20 sm:py-28 bg-[#f8fafc] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 lg:grid-rows-[auto_1fr] gap-x-12 gap-y-8 items-start">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center lg:text-left lg:col-start-1 lg:row-start-1"
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#f1f2f2] border border-[#e3e3e3] text-[#41a0c8] text-xs font-bold uppercase tracking-wider shadow-2xs mb-4">
                <FiTrendingUp className="w-3.5 h-3.5 text-[#f7c037]" />
                <span>Why SLaiCE</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-black text-[#062039] tracking-tight">
                Leaner, Smarter Alternative to{" "}
                <span className="bg-gradient-to-r from-[#41a0c8] to-[#1267a7] bg-clip-text text-transparent">
                  Traditional Replication
                </span>
              </h2>
              <p className="mt-4 text-slate-600 text-base sm:text-lg leading-relaxed">
                Where others copy everything, SLaiCE helps enterprises extract only
                what is needed and achieve more.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left lg:col-start-1 lg:row-start-2"
            >
              {benefits.map((benefit, index) => (
                <BenefitCard key={index} benefit={benefit} index={index} />
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="grid grid-cols-2 gap-5 lg:col-start-2 lg:row-start-2"
            >
              {[
                { label: "Data Extraction", value: "Precision", icon: FiDatabase },
                { label: "Compliance", value: "Native", icon: FiShield },
                { label: "Infrastructure", value: "Reduced", icon: FiTrendingUp },
                { label: "Integration", value: "Seamless", icon: FiCloud },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -5 }}
                  className="bg-white rounded-3xl p-7 text-center border border-slate-200/90 shadow-[0_10px_30px_rgba(6,32,57,0.06)] hover:shadow-xl hover:border-[#41a0c8]/60 transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-2xl bg-sky-50 text-[#1267a7] border border-sky-100 flex items-center justify-center mx-auto mb-4">
                    <stat.icon className="w-6 h-6" />
                  </div>
                  <div className="text-2xl font-black text-[#062039]">{stat.value}</div>
                  <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mt-1">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ========== TRUST & COMPLIANCE ========== */}
      <section className="py-20 sm:py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-3xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#f1f2f2] border border-[#e3e3e3] text-[#41a0c8] text-xs font-bold uppercase tracking-wider shadow-2xs mb-4">
              <FiShield className="w-3.5 h-3.5 text-[#f7c037]" />
              <span>Trust & Compliance</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-[#062039] tracking-tight">
              Built for <span className="bg-gradient-to-r from-[#41a0c8] to-[#1267a7] bg-clip-text text-transparent">Enterprise Security</span>
            </h2>
            <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-5">
              <motion.div whileHover={{ y: -4 }} className="flex flex-col items-center gap-3 p-6 bg-white rounded-3xl border border-slate-200/90 shadow-[0_10px_30px_rgba(6,32,57,0.06)] hover:shadow-xl hover:border-[#41a0c8]/60 transition-all cursor-default">
                <div className="w-12 h-12 rounded-2xl bg-sky-50 border border-sky-100 flex items-center justify-center">
                  <SiSap className="w-7 h-7 text-[#1267a7]" />
                </div>
                <span className="text-sm font-bold text-[#062039]">SAP Partner</span>
              </motion.div>
              <motion.div whileHover={{ y: -4 }} className="flex flex-col items-center gap-3 p-6 bg-white rounded-3xl border border-slate-200/90 shadow-[0_10px_30px_rgba(6,32,57,0.06)] hover:shadow-xl hover:border-[#41a0c8]/60 transition-all cursor-default">
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center">
                  <FiShield className="w-7 h-7 text-emerald-600" />
                </div>
                <span className="text-sm font-bold text-[#062039]">ISO 27001</span>
              </motion.div>
              <motion.div whileHover={{ y: -4 }} className="flex flex-col items-center gap-3 p-6 bg-white rounded-3xl border border-slate-200/90 shadow-[0_10px_30px_rgba(6,32,57,0.06)] hover:shadow-xl hover:border-[#41a0c8]/60 transition-all cursor-default">
                <div className="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-100 flex items-center justify-center">
                  <FiLock className="w-7 h-7 text-[#d97706]" />
                </div>
                <span className="text-sm font-bold text-[#062039]">Patent Pending</span>
              </motion.div>
              <motion.div whileHover={{ y: -4 }} className="flex flex-col items-center gap-3 p-6 bg-white rounded-3xl border border-slate-200/90 shadow-[0_10px_30px_rgba(6,32,57,0.06)] hover:shadow-xl hover:border-[#41a0c8]/60 transition-all cursor-default">
                <div className="w-12 h-12 rounded-2xl bg-sky-50 border border-sky-100 flex items-center justify-center">
                  <FiCloud className="w-7 h-7 text-[#41a0c8]" />
                </div>
                <span className="text-sm font-bold text-[#062039]">SAP Certified</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ========== INDUSTRY APPLICATIONS ========== */}
      <section id="industries" className="py-20 sm:py-24 bg-[#f8fafc] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-8 sm:p-12 lg:p-14 rounded-[32px] bg-gradient-to-br from-[#0a2d4d] via-[#0e3f69] to-[#126ca8] text-white shadow-2xl relative overflow-hidden">
            <div className="text-center max-w-3xl mx-auto mb-10">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[#f7c037] text-xs font-bold uppercase tracking-widest shadow-sm mb-4">
                <span>TAILORED FOR ENTERPRISE VERTICALS</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
                Trusted Across High-Volume SAP Landscapes
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  title: "Manufacturing",
                  desc: "Archive legacy SAP ECC data cleanly while isolating entity-specific records for S/4HANA migration.",
                },
                {
                  title: "Pharmaceuticals",
                  desc: "Meet strict India daily backup compliance and audit-log mandates across multi-plant SAP landscapes.",
                },
                {
                  title: "Automotive & OEMs",
                  desc: "Carve out subsidiary databases or reduce SAP RISE HANA memory footprint without operational downtime.",
                },
                {
                  title: "Retail & Conglomerates",
                  desc: "Support rapid M&A divestitures, carve-outs, and company-code archiving with zero data loss.",
                },
              ].map((ind, i) => (
                <div
                  key={i}
                  className="p-6 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-xs hover:bg-white/15 transition-all"
                >
                  <h3 className="text-lg font-bold text-white mb-2">{ind.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">{ind.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ========== AUGGIT SLAICE FAQS (MATCHING GATE PASS FAQ DESIGN) ========== */}
      <ProductFaqSection
        id="faq"
        title="Auggit SLaiCE FAQs"
        subtitle="Everything you need to know about SLaiCE architecture, SAP replication, data subsetting, and security controls."
        faqs={slaiceFaqs.map((f) => ({ q: f.question, a: f.answer }))}
        jsonLd={faqSchema}
        className="bg-white"
      />

      {/* ========== BOTTOM CTA ========== */}
      <section id="contact" className="py-24 sm:py-32 bg-[#06172f] relative overflow-hidden text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(18,103,167,0.25),transparent_70%)] pointer-events-none" />
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-sky-500/20 to-transparent" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6 sm:space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#0b2440]/80 border border-[#f7c037]/50 text-[#f7c037] text-xs font-bold uppercase tracking-widest shadow-lg backdrop-blur-md">
              <span>AUGGIT SLAICE ENGINE</span>
            </div>

            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-tight max-w-4xl mx-auto">
              Ready to Build the Enterprise of Tomorrow?
            </h2>

            <p className="text-slate-300 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto leading-relaxed">
              From documents to data. From data to intelligence. Auggit is your digital foundation.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-4 sm:pt-6">
              <a
                href="/contact"
                className="px-8 py-4 rounded-full bg-[#f7c037] hover:bg-[#eab327] text-[#062039] font-bold text-xs uppercase tracking-wider transition-all shadow-lg shadow-amber-500/20 hover:scale-105 active:scale-95 flex items-center gap-2 cursor-pointer"
              >
                <span>Talk to our team</span>
                <FiArrowRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}