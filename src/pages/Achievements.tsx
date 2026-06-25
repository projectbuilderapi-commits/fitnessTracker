import BottomNavigation from "../layout/BottomNavigation";
import AchievementCard from "../components/achievements/AchievementCard";

const Achievements = () => {
  return (
    <div
      className="
        min-h-screen
        max-w-md
        mx-auto
        px-4
        pt-5
        pb-24
      "
      style={{
        backgroundColor: "var(--bg)",
        color: "var(--text)",
      }}
    >
      {/* Header */}

      <div className="mb-6">
        <h1
          className="
            text-2xl
            font-bold
          "
        >
          Achievements
        </h1>

        <p
          className="
            text-sm
            text-slate-400
            mt-1
          "
        >
          Track your fitness milestones and rewards.
        </p>
      </div>

      {/* Achievement List */}

      <div className="space-y-3">

        <AchievementCard
          title="7 Day Streak"
          description="Completed workouts for 7 days."
        />

        <AchievementCard
          title="10K Steps"
          description="Walked 10,000 steps in a day."
        />

        <AchievementCard
          title="Weight Loss"
          description="Lost your first 5kg successfully."
        />

      </div>

      <BottomNavigation />
    </div>
  );
};

export default Achievements;