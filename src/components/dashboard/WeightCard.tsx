const WeightCard = () => {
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
          ⚖️
        </span>

        <p
          className="
            text-xs
            text-slate-400
          "
        >
          Weight
        </p>

      </div>

      <h2
        className="
          text-2xl
          font-bold
          mt-3
        "
      >
        78 kg
      </h2>

      <p
        className="
          text-xs
          text-orange-400
          mt-2
        "
      >
        Target: 70 kg
      </p>
    </div>
  );
};

export default WeightCard;