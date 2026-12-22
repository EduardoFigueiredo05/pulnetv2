import React from 'react';

interface FeatureCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export const FeatureCard = ({ title, description, icon }: FeatureCardProps) => {
  return (
    <div className="flex flex-col sm:flex-row gap-5 p-6 rounded-2xl bg-white border border-slate-100 hover:border-sky-200 hover:shadow-lg transition-all duration-300">
      <div className="flex-shrink-0 w-14 h-14 rounded-full bg-slate-50 flex items-center justify-center text-[#00D4FF] border border-slate-100">
        {icon}
      </div>
      <div>
        <h3 className="text-xl font-heading font-semibold text-slate-900 mb-2">{title}</h3>
        <p className="text-slate-600 leading-relaxed text-[15px]">
          {description}
        </p>
      </div>
    </div>
  );
};
