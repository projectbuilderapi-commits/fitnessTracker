import GreetingCard from "../components/dashboard/GreetingCard";
import CaloriesCard from "../components/dashboard/CaloriesCard";
import StepsCard from "../components/dashboard/StepsCard";
import WaterCard from "../components/dashboard/WaterCard";
import BottomNavigation from "../layout/BottomNavigation";
import WeightCard from "../components/dashboard/WeightCard";
import DailyGoalCard from "../components/dashboard/DailyGoalCard";
import StreakCard from "../components/dashboard/StreakCard";
import SleepCard from "../components/dashboard/SleepCard";
import HeartRateCard from "../components/dashboard/HeartRateCard";
import ExerciseCard from "../components/dashboard/ExerciseCard";
import QuickActionCard from "../components/dashboard/QuickActionCard";

const Dashboard = () => {
  return (
    <div
      className="
        min-h-screen
        max-w-md
        mx-auto
        px-4
        pt-4
        pb-28
      "
      style={{
        backgroundColor: "var(--bg)",
        color: "var(--text)",
      }}
    >
      {/* Header */}

      <div className="mb-5">
        <h1
          className="
            text-2xl
            font-bold
          "
        >
          Dashboard
        </h1>

        <p
          className="
            text-sm
            text-slate-400
            mt-1
          "
        >
          Track your daily fitness journey.
        </p>
      </div>

      {/* Greeting */}

      <GreetingCard />

      {/* Stats */}

      <div className="grid grid-cols-2 gap-3 mt-4">

        <CaloriesCard />

        <StepsCard />

        <WaterCard />

        <WeightCard />

      </div>

      {/* Goals */}

      <div className="space-y-3 mt-4">

        <DailyGoalCard />

        <StreakCard />

        <div className="grid grid-cols-2 gap-3">

          <SleepCard />

          <HeartRateCard />

        </div>

      </div>

      {/* Workout Section */}

      <div className="mt-7 mb-4">

        <h2
          className="
            text-lg
            font-semibold
          "
        >
          Today's Workout
        </h2>

        <p
          className="
            text-xs
            text-slate-400
            mt-1
          "
        >
          Stay consistent and complete your exercises.
        </p>

      </div>

      <div className="space-y-3">

        <ExerciseCard
          name="Bench Press"
          duration="20 mins"
        />

        <ExerciseCard
          name="Pull Ups"
          duration="15 mins"
        />

      </div>

      {/* Quick Actions */}

      <div
        className="
          grid
          grid-cols-2
          gap-3
          mt-5
        "
      >
        <QuickActionCard
          title="Add Workout"
        />

        <QuickActionCard
          title="Log Meal"
        />
      </div>

      <BottomNavigation />
    </div>
  );
};

export default Dashboard;