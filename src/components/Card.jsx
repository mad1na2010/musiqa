export const Card = ({ children, title, className = "" }) => (
  <div className={`glass-card p-6 rounded-[1.5rem] transition-all duration-300 ${className}`}>
    {title && (
      <h3 className="text-xl font-bold mb-6 text-slate-800 dark:text-white border-b border-slate-100 dark:border-slate-700 pb-2">
        {title}
      </h3>
    )}
    <div className="text-slate-700 dark:text-slate-300">
      {children}
    </div>
  </div>
);