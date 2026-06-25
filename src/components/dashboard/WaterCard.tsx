const WaterCard = () => {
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
      <div className="flex items-center gap-2">

        <span className="text-lg">
          💧
        </span>

        <p
          className="
            text-xs
            text-slate-400
          "
        >
          Water
        </p>

      </div>

      <h2
        className="
          text-2xl
          font-bold
          mt-3
        "
      >
        2.3L
      </h2>

      <p
        className="
          text-xs
          text-cyan-400
          mt-2
        "
      >
        Goal: 3L
      </p>
    </div>
  );
};

export default WaterCard;