import BottomNavigation
  from "../layout/BottomNavigation";

const WorkoutDetails = () => {
  const exercises = [
    "Bench Press",
    "Incline Press",
    "Dumbbell Fly",
    "Pushups",
  ];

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
          Push Day
        </h1>

        <p
          className="
            text-sm
            text-slate-400
            mt-1
          "
        >
          Chest, shoulders and triceps workout.
        </p>

      </div>

      {/* Workout Summary */}

      <div
        className="
          rounded-2xl
          p-4
          mb-5
        "
        style={{
          backgroundColor: "var(--card)",
          color: "var(--text)",
        }}
      >
        <div className="flex justify-between">

          <div>
            <p className="text-xs text-slate-400">
              Exercises
            </p>

            <h3
              className="
                text-lg
                font-semibold
                mt-1
              "
            >
              {exercises.length}
            </h3>
          </div>

          <div>
            <p className="text-xs text-slate-400">
              Duration
            </p>

            <h3
              className="
                text-lg
                font-semibold
                mt-1
              "
            >
              45 min
            </h3>
          </div>

        </div>
      </div>

      {/* Exercise List */}

      <div className="space-y-3">

        {exercises.map((exercise) => (
          <div
            key={exercise}
            className="
              rounded-2xl
              p-4
            "
            style={{
              backgroundColor: "var(--card)",
              color: "var(--text)",
            }}
          >
            <h3
              className="
                text-sm
                font-semibold
              "
            >
              {exercise}
            </h3>

            <p
              className="
                text-xs
                text-slate-400
                mt-2
              "
            >
              4 Sets × 12 Reps
            </p>
          </div>
        ))}

      </div>

      <BottomNavigation />
    </div>
  );
};

export default WorkoutDetails;