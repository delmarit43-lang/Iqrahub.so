import Logo from './Logo';

export default function LoadingScreen({ message = 'Loading IqraHub Workspace...' }) {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0B1023] text-white">
      {/* Background radial glow */}
      <div className="absolute inset-0 bg-radial-gradient from-[#0F766E]/15 via-transparent to-transparent pointer-events-none" />

      {/* Large Branded Logo */}
      <div className="relative z-10 flex flex-col items-center space-y-6 animate-pulse">
        <Logo size="hero" theme="dark" linkTo={null} />

        {/* Loading Progress Bar with subtle Teal and Gold Accents */}
        <div className="w-48 h-1 bg-white/10 rounded-full overflow-hidden relative">
          <div className="absolute inset-y-0 left-0 bg-gradient-to-r from-[#0F766E] via-[#C8A45D] to-[#0F766E] w-1/2 rounded-full animate-[shimmer_1.5s_infinite_linear]" 
               style={{ animation: 'iqra-load-slide 1.6s infinite ease-in-out' }} />
        </div>

        <p className="text-xs text-slate-400 font-medium tracking-wide">
          {message}
        </p>
      </div>

      <style>{`
        @keyframes iqra-load-slide {
          0% { transform: translateX(-100%); }
          50% { transform: translateX(100%); }
          100% { transform: translateX(200%); }
        }
      `}</style>
    </div>
  );
}
