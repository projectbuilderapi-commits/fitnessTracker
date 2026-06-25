const StreakCard = () => {
  return (
    <div
      className="
        rounded-2xl
        p-4
        border
      "
      style={{
        backgroundColor: "var(--card)",
        color: "var(--text)",
        borderColor: "rgba(249,115,22,0.25)",
      }}
    >
      <div className="flex items-center gap-2">

        <span className="text-lg">
          🔥
        </span>

        <p
          className="
            text-xs
            text-orange-400
            font-medium
          "
        >
          Workout Streak
        </p>

      </div>

      <h2
        className="
          text-3xl
          font-bold
          mt-3
        "
      >
        12 Days
      </h2>

      <p
        className="
          text-xs
          text-slate-400
          mt-2
        "
      >
        Keep going, you're doing great.
      </p>
    </div>
  );
};

export default StreakCard;