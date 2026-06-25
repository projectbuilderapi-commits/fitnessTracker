const CaloriesCard = () => {
  return (
    <div
      className="
        p-4
        rounded-2xl
      "
      style={{
        backgroundColor: "var(--card)",
        color: "var(--text)",
      }}
    >
      <p
        className="
          text-xs
          text-slate-400
        "
      >
        Calories
      </p>

      <h2
        className="
          text-2xl
          font-bold
          mt-2
        "
      >
        2450
      </h2>

      <p
        className="
          text-xs
          text-green-400
          mt-2
        "
      >
        Goal: 3000 kcal
      </p>
    </div>
  );
};

export default CaloriesCard;