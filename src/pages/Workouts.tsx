import BottomNavigation from "../layout/BottomNavigation";

const workouts = [
  {
    name: "Push Day",
    icon: "💪",
    duration: "45 Min",
    level: "Intermediate",
  },
  {
    name: "Pull Day",
    icon: "🏋️",
    duration: "50 Min",
    level: "Intermediate",
  },
  {
    name: "Leg Day",
    icon: "🦵",
    duration: "60 Min",
    level: "Advanced",
  },
  {
    name: "Cardio",
    icon: "🏃",
    duration: "30 Min",
    level: "Beginner",
  },
  {
    name: "Yoga",
    icon: "🧘",
    duration: "40 Min",
    level: "Beginner",
  },
];

const Workouts = () => {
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
          Workouts
        </h1>

        <p
          className="
            text-sm
            text-slate-400
            mt-1
          "
        >
          Choose a workout and stay consistent.
        </p>

      </div>

      {/* Workout Cards */}

      <div className="space-y-3">

        {workouts.map((workout) => (
          <div
            key={workout.name}
            className="
              rounded-2xl
              p-4
            "
            style={{
              backgroundColor: "var(--card)",
              color: "var(--text)",
            }}
          >
            <div className="flex justify-between items-start">

              <div className="flex items-center gap-3">

                <span className="text-2xl">
                  {workout.icon}
                </span>

                <div>

                  <h2
                    className="
                      text-sm
                      font-semibold
                    "
                  >
                    {workout.name}
                  </h2>

                  <p
                    className="
                      text-xs
                      text-slate-400
                      mt-1
                    "
                  >
                    {workout.level}
                  </p>

                </div>

              </div>

              <span
                className="
                  text-xs
                  px-3
                  py-1
                  rounded-full
                  bg-blue-500/20
                  text-blue-400
                "
              >
                {workout.duration}
              </span>

            </div>

          </div>
        ))}

      </div>

      {/* Summary Card */}

      <div
        className="
          rounded-2xl
          p-4
          mt-5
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
          Weekly Target
        </h3>

        <p
          className="
            text-xs
            text-slate-400
            mt-2
          "
        >
          Complete 5 workouts this week.
        </p>

        <div
          className="
            h-2
            bg-slate-700
            rounded-full
            mt-3
          "
        >
          <div
            className="
              h-2
              bg-green-500
              rounded-full
            "
            style={{
              width: "60%",
            }}
          />
        </div>

        <p
          className="
            text-xs
            text-slate-400
            mt-2
          "
        >
          3 / 5 Completed
        </p>
      </div>

      <BottomNavigation />
    </div>
  );
};

export default Workouts;