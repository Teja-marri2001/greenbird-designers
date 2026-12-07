import React from 'react';

export const StatCard = ({ title, value, subtitle, icon: Icon, variant = 'emerald' }) => {
  const variantStyles = {
    emerald: {
      iconBg: 'bg-emerald-50 text-emerald-800 border-emerald-200',
      accentGlow: 'hover:border-emerald-600/40',
      valueColor: 'text-[#15372B]',
    },
    gold: {
      iconBg: 'bg-amber-50 text-[#C5A04A] border-amber-200',
      accentGlow: 'hover:border-[#C5A04A]/60',
      valueColor: 'text-[#15372B]',
    },
    sky: {
      iconBg: 'bg-sky-50 text-sky-800 border-sky-200',
      accentGlow: 'hover:border-sky-500/40',
      valueColor: 'text-[#15372B]',
    },
    purple: {
      iconBg: 'bg-purple-50 text-purple-800 border-purple-200',
      accentGlow: 'hover:border-purple-500/40',
      valueColor: 'text-[#15372B]',
    }
  };

  const style = variantStyles[variant] || variantStyles.emerald;

  return (
    <div
      className={`bg-white border border-[#DCE6DD] rounded-2xl p-5 shadow-xs transition-all ${style.accentGlow} relative overflow-hidden group`}
    >
      <div className="flex items-center justify-between gap-4 mb-3">
        <span className="text-xs font-mono uppercase tracking-wider text-[#15372B]/70 font-semibold">
          {title}
        </span>
        <div className={`w-9 h-9 rounded-xl border flex items-center justify-center ${style.iconBg} transition-transform group-hover:scale-110 shadow-xs`}>
          {Icon && <Icon className="w-4 h-4" />}
        </div>
      </div>

      <div className="space-y-1">
        <p className={`text-2xl md:text-3xl font-bold font-mono tracking-tight ${style.valueColor}`}>
          {value !== undefined && value !== null ? value : '—'}
        </p>
        {subtitle && (
          <p className="text-xs text-gray-500 font-medium truncate">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
};

export default StatCard;
