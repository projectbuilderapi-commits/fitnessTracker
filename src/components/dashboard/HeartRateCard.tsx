const HeartRateCard = () => {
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
          ❤️
        </span>

        <p
          className="
            text-xs
            text-slate-400
          "
        >
          Heart Rate
        </p>

      </div>

      <h2
        className="
          text-2xl
          font-bold
          mt-3
        "
      >
        72 BPM
      </h2>

      <p
        className="
          text-xs
          text-red-400
          mt-2
        "
      >
        Resting
      </p>
    </div>
  );
};

export default HeartRateCard;