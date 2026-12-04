export default function SectionHeader({ 
  badge, 
  title, 
  highlight, 
  description, 
  center = true,
  goldBadge = false
}) {
  return (
    <div className={`max-w-3xl mb-10 md:mb-14 ${center ? 'mx-auto text-center' : ''}`}>
      {badge && (
        <div className="mb-3 inline-block">
          <span className={`iqra-badge ${goldBadge ? 'iqra-badge-gold' : ''}`}>
            {badge}
          </span>
        </div>
      )}
      <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#0F172A] tracking-tight mb-4 leading-tight">
        {title}{' '}
        {highlight && (
          <span className="text-[#0D9488]">{highlight}</span>
        )}
      </h2>
      {description && (
        <p className="text-base text-[#64748B] leading-relaxed max-w-2xl mx-auto">
          {description}
        </p>
      )}
    </div>
  );
}
