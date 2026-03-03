export default function LoadingInterstitial() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center space-y-8 px-6">
        {/* Animated logo/icon */}
        <div className="flex justify-center">
          <div className="relative">
            <svg
              width="80"
              height="80"
              viewBox="0 0 80 80"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="animate-pulse"
            >
              <circle cx="40" cy="40" r="38" fill="url(#gradient)" className="animate-spin-slow" />
              <path
                d="M20 53L27 43L33 47L40 33L47 40L53 30L60 37"
                stroke="white"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M17 23H23L27 30L30 17L33 23H40"
                stroke="white"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity="0.7"
              />
              <defs>
                <linearGradient id="gradient" x1="0" y1="0" x2="80" y2="80" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#8B5CF6" />
                  <stop offset="100%" stopColor="#6366F1" />
                </linearGradient>
              </defs>
            </svg>

            {/* Spinning ring around icon */}
            <div className="absolute inset-0 border-4 border-violet-200 border-t-violet-600 rounded-full animate-spin"></div>
          </div>
        </div>

        {/* Loading text */}
        <div className="space-y-3">
          <h2 className="text-3xl font-bold bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
            Analyzing your funnel...
          </h2>
          <p className="text-zinc-600 text-lg">
            Mapping user journey and identifying friction points
          </p>
        </div>

        {/* Progress steps */}
        <div className="max-w-md mx-auto space-y-3">
          <LoadingStep text="Analyzing user flow" delay={0} />
          <LoadingStep text="Identifying drop-off risks" delay={400} />
          <LoadingStep text="Generating experiments" delay={800} />
          <LoadingStep text="Calculating strategic leverage" delay={1200} />
        </div>

        {/* Animated dots */}
        <div className="flex justify-center gap-2">
          <div className="w-3 h-3 bg-violet-600 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
          <div className="w-3 h-3 bg-violet-600 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
          <div className="w-3 h-3 bg-violet-600 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
        </div>
      </div>
    </div>
  );
}

function LoadingStep({ text, delay }: { text: string; delay: number }) {
  return (
    <div
      className="flex items-center gap-3 text-left opacity-0 animate-fade-in"
      style={{ animationDelay: `${delay}ms`, animationFillMode: 'forwards' }}
    >
      <div className="w-5 h-5 rounded-full bg-gradient-to-r from-violet-500 to-indigo-500 flex items-center justify-center flex-shrink-0">
        <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
        </svg>
      </div>
      <span className="text-zinc-700 font-medium">{text}</span>
    </div>
  );
}
