import BottomNavigation from "../layout/BottomNavigation";
import WeightChart from "../components/progress/WeightChart";
import ActivityChart from "../components/progress/ActivityChart";

const Progress = () => {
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
          Progress
        </h1>

        <p
          className="
            text-sm
            text-slate-400
            mt-1
          "
        >
          Monitor your fitness growth and activity trends.
        </p>

      </div>

      {/* Charts */}

      <div className="space-y-4">

        <WeightChart />

        <ActivityChart />

      </div>

      <BottomNavigation />
    </div>
  );
};

export default Progress;