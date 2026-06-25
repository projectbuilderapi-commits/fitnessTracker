const DailyGoalCard = () => {
  const progress = 78;

  return (
    <div
      className="
        rounded-2xl
        p-4
      "
      style={{
        backgroundColor: "var(--card)",
        color: "var(--text)",
      }}
    >
      <div className="flex justify-between items-center">

        <h3
          className="
            text-sm
            font-semibold
          "
        >
          Daily Goal
        </h3>

        <span
          className="
            text-xs
            font-medium
            text-green-400
          "
        >
          {progress}%
        </span>

      </div>

      <div
        className="
          mt-3
          h-2
          bg-slate-700
          rounded-full
          overflow-hidden
        "
      >
        <div
          className="
            h-2
            bg-green-500
            rounded-full
          "
          style={{
            width: `${progress}%`,
          }}
        />
      </div>

      <p
        className="
          text-xs
          text-slate-400
          mt-3
        "
      >
        7,800 / 10,000 Steps
      </p>
    </div>
  );
};

export default DailyGoalCard;