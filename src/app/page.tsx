import { auth } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';
import { SignInButton, SignUpButton } from '@clerk/nextjs';

export default async function Home() {
  const { userId } = await auth();

  // Redirect authenticated users to dashboard
  if (userId) {
    redirect('/dashboard');
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      {/* Hero Section */}
      <div className="relative flex min-h-screen items-center justify-center overflow-hidden px-6">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 35px, #fff 35px, #fff 37px)`,
        }} />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0a0a0a]/50 to-[#0a0a0a]" />

        <div className="relative z-10 mx-auto max-w-5xl text-center">
          {/* Main Headline */}
          <h1
            className="mb-6 font-black text-6xl uppercase leading-none tracking-tighter md:text-8xl lg:text-9xl"
            style={{
              fontFamily: 'Impact, Haettenschweiler, "Franklin Gothic Bold", sans-serif',
              textShadow: '6px 6px 0 rgba(0,0,0,0.5)',
              animation: 'slideDown 0.8s ease-out'
            }}
          >
            <span className="block">LIFT</span>
            <span className="bg-gradient-to-r from-[#c4f542] to-[#a8d936] bg-clip-text text-transparent">
              TRACK
            </span>
            <span className="block">CONQUER</span>
          </h1>

          {/* Subheadline */}
          <p
            className="mb-12 text-[#888] text-xl md:text-2xl"
            style={{ animation: 'fadeIn 1s ease-out 0.3s both' }}
          >
            Your personal lifting diary. Track every rep, every set, every victory.
          </p>

          {/* CTA Buttons */}
          <div
            className="flex flex-col items-center justify-center gap-4 sm:flex-row"
            style={{ animation: 'fadeIn 1s ease-out 0.6s both' }}
          >
            <SignUpButton mode="modal">
              <button className="group relative w-full overflow-hidden border-2 border-[#c4f542] bg-gradient-to-r from-[#c4f542] to-[#a8d936] px-10 py-5 font-black text-2xl text-black uppercase tracking-tight transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(196,245,66,0.5)] active:scale-95 sm:w-auto">
                <span className="relative z-10">START LIFTING</span>
                <div className="absolute inset-0 translate-y-full bg-black transition-transform duration-300 group-hover:translate-y-0" />
                <span className="absolute inset-0 z-20 flex items-center justify-center translate-y-full text-[#c4f542] transition-transform duration-300 group-hover:translate-y-0">
                  START LIFTING
                </span>
              </button>
            </SignUpButton>

            <SignInButton mode="modal">
              <button className="w-full border-2 border-[#333] px-10 py-5 font-bold text-xl uppercase tracking-wider transition-all duration-300 hover:border-[#c4f542] hover:bg-[#c4f542] hover:text-black sm:w-auto">
                SIGN IN
              </button>
            </SignInButton>
          </div>

          {/* Features */}
          <div
            className="mt-20 grid gap-6 text-left sm:grid-cols-3"
            style={{ animation: 'fadeIn 1s ease-out 0.9s both' }}
          >
            {[
              { title: 'TRACK', desc: 'Log every workout, exercise, and personal record' },
              { title: 'ANALYZE', desc: 'Visualize your progress with detailed analytics' },
              { title: 'DOMINATE', desc: 'Push your limits with data-driven insights' }
            ].map((feature, idx) => (
              <div
                key={feature.title}
                className="border-l-4 border-[#c4f542] bg-gradient-to-br from-[#151515] to-[#0f0f0f] p-6 transition-all duration-300 hover:border-l-8"
              >
                <h3 className="mb-2 font-black text-2xl uppercase" style={{
                  fontFamily: 'Impact, Haettenschweiler, "Franklin Gothic Bold", sans-serif'
                }}>
                  {feature.title}
                </h3>
                <p className="text-[#888]">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
