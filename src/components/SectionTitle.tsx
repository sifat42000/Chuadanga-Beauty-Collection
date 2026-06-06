import { motion } from 'motion/react';

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  light?: boolean;
}

const SectionTitle = ({ title, subtitle, light = false }: SectionTitleProps) => {
  return (
    <div className="text-center mb-20 relative">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="flex items-center justify-center space-x-4 mb-4">
          <div className="w-12 h-[1px] bg-primary/30" />
          <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-primary">হাতে তৈরি নিখুঁত সৌন্দর্য</span>
          <div className="w-12 h-[1px] bg-primary/30" />
        </div>
        
        <h2 className={`text-4xl md:text-6xl font-bold tracking-tighter mb-6 font-serif ${light ? 'text-white' : 'text-[#332D2B]'}`}>
          {title}
        </h2>
        
        {subtitle && (
          <p className={`text-base md:text-lg max-w-2xl mx-auto leading-relaxed px-6 ${light ? 'text-white/60' : 'text-[#706663]'}`}>
            {subtitle}
          </p>
        )}
      </motion.div>
    </div>
  );
};

export default SectionTitle;
