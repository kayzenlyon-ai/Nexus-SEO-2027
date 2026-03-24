import React from 'react';
import { Info } from 'lucide-react';
import { motion } from 'motion/react';

interface ToolInfoProps {
  title: string;
  description: string;
  benefit: string;
}

const ToolInfo: React.FC<ToolInfoProps> = ({ title, description, benefit }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-bg-surface border border-border-main rounded-2xl p-6 mb-12 shadow-sm relative overflow-hidden group"
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-nexus-primary/5 blur-[40px] rounded-full group-hover:scale-150 transition-transform duration-700" />
      
      <div className="flex items-start gap-4 relative z-10">
        <div className="w-10 h-10 rounded-xl bg-nexus-primary/10 flex items-center justify-center text-nexus-primary flex-shrink-0">
          <Info size={20} />
        </div>
        <div className="space-y-3">
          <div>
            <h3 className="text-sm font-bold text-text-main tracking-tight mb-1">À propos de {title}</h3>
            <p className="text-xs text-text-muted font-medium leading-relaxed">
              {description}
            </p>
          </div>
          <div className="pt-3 border-t border-border-main">
            <p className="text-[10px] text-nexus-primary font-bold uppercase tracking-wider mb-1">
              L'intérêt pour vous :
            </p>
            <p className="text-xs text-text-muted font-medium leading-relaxed italic">
              {benefit}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ToolInfo;
