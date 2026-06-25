import OnboardingCard
  from "../components/onboarding/OnboardingCard";

import GetStartedButton
  from "../components/onboarding/GetStartedButton";

const Onboarding = () => {
  return (
    <div
      className="
        min-h-screen
        max-w-md
        mx-auto
        px-5
        py-8
        flex
        flex-col
        justify-between
      "
      style={{
        backgroundColor: "var(--bg)",
        color: "var(--text)",
      }}
    >
      {/* App Logo */}

      <div className="text-center">

        <div
          className="
            w-16
            h-16
            mx-auto
            rounded-2xl
            flex
            items-center
            justify-center
            text-3xl
            mb-4
          "
          style={{
            backgroundColor: "var(--card)",
          }}
        >
          💪
        </div>

        <h1
          className="
            text-xl
            font-bold
          "
        >
          FitTrack
        </h1>

        <p
          className="
            text-xs
            text-slate-400
            mt-1
          "
        >
          Your personal fitness companion
        </p>

      </div>

      {/* Main Content */}

      <OnboardingCard
        emoji="🔥"
        title="Track Everything"
        description="
Monitor workouts, nutrition,
progress, sleep and goals
all in one place.
        "
      />

      {/* Footer */}

      <div className="space-y-4">

        <p
          className="
            text-center
            text-xs
            text-slate-400
          "
        >
          Start your fitness journey today.
        </p>

        <GetStartedButton />

      </div>

    </div>
  );
};

export default Onboarding;