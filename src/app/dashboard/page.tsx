import { auth } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';

export default async function DashboardPage() {
  const { userId } = await auth();

  if (!userId) {
    redirect('/');
  }

  // TODO: Fetch user's workout data from database
  const mockStats = {
    totalWorkouts: 47,
    thisWeek: 4,
    personalRecords: 12,
    currentStreak: 8
  };

  const recentWorkouts = [
    { id: 1, name: 'Upper Body Power', date: '2026-02-16', exercises: 6, duration: '52 min' },
    { id: 2, name: 'Leg Day', date: '2026-02-14', exercises: 5, duration: '48 min' },
    { id: 3, name: 'Push Day', date: '2026-02-12', exercises: 7, duration: '56 min' },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      {/* Hero Stats Section */}
      <section className="relative border-b-2 border-[#1a1a1a] bg-gradient-to-br from-[#0f0f0f] to-[#0a0a0a] px-6 py-12 lg:px-12">
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 2px, #fff 2px, #fff 4px)`,
          backgroundSize: '100% 40px'
        }} />

        <div className="relative mx-auto max-w-7xl">
          <h1 className="mb-2 font-black text-5xl uppercase tracking-tight lg:text-7xl" style={{
            fontFamily: 'Impact, Haettenschweiler, "Franklin Gothic Bold", "Charcoal", "Helvetica Inserat", sans-serif',
            textShadow: '4px 4px 0 rgba(0,0,0,0.5)'
          }}>
            DASHBOARD
          </h1>
          <p className="text-[#888] text-lg">Your lifting command center</p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-6 py-8 lg:px-12">
        {/* Quick Action */}
        <div className="mb-8">
          <button className="group relative w-full overflow-hidden border-2 border-[#c4f542] bg-gradient-to-r from-[#c4f542] to-[#a8d936] px-8 py-6 font-black text-3xl text-black uppercase tracking-tight transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(196,245,66,0.5)] active:scale-[0.98] lg:text-5xl" style={{
            fontFamily: 'Impact, Haettenschweiler, "Franklin Gothic Bold", sans-serif'
          }}>
            <span className="relative z-10">+ LOG WORKOUT</span>
            <div className="absolute inset-0 translate-y-full bg-black transition-transform duration-300 group-hover:translate-y-0" />
            <span className="absolute inset-0 z-20 flex items-center justify-center translate-y-full text-[#c4f542] transition-transform duration-300 group-hover:translate-y-0">
              + LOG WORKOUT
            </span>
          </button>
        </div>

        {/* Stats Grid */}
        <div className="mb-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: 'Total Workouts', value: mockStats.totalWorkouts, unit: 'sessions' },
            { label: 'This Week', value: mockStats.thisWeek, unit: 'workouts' },
            { label: 'Personal Records', value: mockStats.personalRecords, unit: 'PRs' },
            { label: 'Current Streak', value: mockStats.currentStreak, unit: 'days' }
          ].map((stat, idx) => (
            <div
              key={stat.label}
              className="group relative overflow-hidden border-2 border-[#1a1a1a] bg-gradient-to-br from-[#151515] to-[#0f0f0f] p-6 transition-all duration-300 hover:border-[#c4f542]"
              style={{
                animation: `slideUp 0.6s ease-out ${idx * 0.1}s both`
              }}
            >
              <div className="absolute right-0 top-0 h-1 w-0 bg-[#c4f542] transition-all duration-500 group-hover:w-full" />

              <p className="mb-2 font-bold text-[#888] text-xs uppercase tracking-wider">
                {stat.label}
              </p>
              <div className="flex items-baseline gap-2">
                <span className="font-black text-5xl leading-none lg:text-6xl" style={{
                  fontFamily: 'Impact, Haettenschweiler, "Franklin Gothic Bold", sans-serif',
                  color: '#c4f542'
                }}>
                  {stat.value}
                </span>
                <span className="text-[#666] text-sm uppercase">{stat.unit}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Recent Workouts - 2 columns */}
          <div className="lg:col-span-2">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="font-black text-3xl uppercase tracking-tight" style={{
                fontFamily: 'Impact, Haettenschweiler, "Franklin Gothic Bold", sans-serif'
              }}>
                Recent Workouts
              </h2>
              <button className="border border-[#333] px-4 py-2 font-bold text-[#c4f542] text-xs uppercase tracking-wider transition-colors hover:border-[#c4f542] hover:bg-[#c4f542] hover:text-black">
                View All
              </button>
            </div>

            <div className="space-y-3">
              {recentWorkouts.map((workout, idx) => (
                <div
                  key={workout.id}
                  className="group relative overflow-hidden border border-[#1a1a1a] bg-gradient-to-r from-[#151515] to-[#0f0f0f] transition-all duration-300 hover:border-[#c4f542]"
                  style={{
                    animation: `slideUp 0.6s ease-out ${0.4 + idx * 0.1}s both`
                  }}
                >
                  <div className="absolute left-0 top-0 h-full w-1 bg-[#c4f542] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                  <div className="p-5">
                    <div className="mb-3 flex items-start justify-between">
                      <div>
                        <h3 className="mb-1 font-bold text-xl uppercase tracking-tight">
                          {workout.name}
                        </h3>
                        <p className="text-[#666] text-sm">{workout.date}</p>
                      </div>
                      <button className="rounded-full border border-[#333] p-2 transition-colors hover:border-[#c4f542] hover:bg-[#c4f542] hover:text-black">
                        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </button>
                    </div>

                    <div className="flex gap-6 border-t border-[#1a1a1a] pt-3 text-sm">
                      <div>
                        <span className="text-[#888]">Exercises: </span>
                        <span className="font-bold text-[#c4f542]">{workout.exercises}</span>
                      </div>
                      <div>
                        <span className="text-[#888]">Duration: </span>
                        <span className="font-bold text-white">{workout.duration}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Access Sidebar */}
          <div className="space-y-6">
            {/* Progress Card */}
            <div className="border-2 border-[#1a1a1a] bg-gradient-to-br from-[#151515] to-[#0f0f0f] p-6">
              <h3 className="mb-4 font-black text-xl uppercase tracking-tight" style={{
                fontFamily: 'Impact, Haettenschweiler, "Franklin Gothic Bold", sans-serif'
              }}>
                Progress
              </h3>

              <div className="mb-6 space-y-3">
                <div>
                  <div className="mb-1 flex justify-between text-sm">
                    <span className="text-[#888]">Weekly Goal</span>
                    <span className="font-bold text-[#c4f542]">{mockStats.thisWeek}/5</span>
                  </div>
                  <div className="h-2 overflow-hidden bg-[#1a1a1a]">
                    <div
                      className="h-full bg-gradient-to-r from-[#c4f542] to-[#a8d936]"
                      style={{ width: `${(mockStats.thisWeek / 5) * 100}%` }}
                    />
                  </div>
                </div>
              </div>

              <button className="w-full border border-[#333] py-3 font-bold text-sm uppercase tracking-wider transition-all hover:border-[#c4f542] hover:bg-[#c4f542] hover:text-black">
                View Analytics
              </button>
            </div>

            {/* Exercise Library */}
            <div className="border-2 border-[#1a1a1a] bg-gradient-to-br from-[#151515] to-[#0f0f0f] p-6">
              <h3 className="mb-4 font-black text-xl uppercase tracking-tight" style={{
                fontFamily: 'Impact, Haettenschweiler, "Franklin Gothic Bold", sans-serif'
              }}>
                Exercise Library
              </h3>

              <div className="mb-4 space-y-2 text-sm">
                <p className="text-[#888]">Quick access to your exercises</p>
                <div className="flex flex-wrap gap-2">
                  {['Bench Press', 'Squats', 'Deadlift', 'OHP'].map(exercise => (
                    <span
                      key={exercise}
                      className="border border-[#333] px-3 py-1 text-xs uppercase transition-colors hover:border-[#c4f542] hover:text-[#c4f542]"
                    >
                      {exercise}
                    </span>
                  ))}
                </div>
              </div>

              <button className="w-full border border-[#333] py-3 font-bold text-sm uppercase tracking-wider transition-all hover:border-[#c4f542] hover:bg-[#c4f542] hover:text-black">
                Browse All
              </button>
            </div>

            {/* Templates */}
            <div className="border-2 border-[#1a1a1a] bg-gradient-to-br from-[#151515] to-[#0f0f0f] p-6">
              <h3 className="mb-4 font-black text-xl uppercase tracking-tight" style={{
                fontFamily: 'Impact, Haettenschweiler, "Franklin Gothic Bold", sans-serif'
              }}>
                Templates
              </h3>

              <div className="space-y-2">
                {['Push Day', 'Pull Day', 'Leg Day'].map(template => (
                  <button
                    key={template}
                    className="w-full border border-[#1a1a1a] bg-[#0a0a0a] px-4 py-3 text-left text-sm transition-all hover:border-[#c4f542] hover:bg-[#151515]"
                  >
                    <span className="font-bold uppercase">{template}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
