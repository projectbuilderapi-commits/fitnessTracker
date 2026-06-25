const BMIcard = () => {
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
        borderColor: "rgba(34,197,94,0.20)",
      }}
    >
      <div className="flex items-center gap-2">

        <span className="text-lg">
          📊
        </span>

        <h3
          className="
            text-sm
            font-semibold
          "
        >
          BMI
        </h3>

      </div>

      <h2
        className="
          text-3xl
          font-bold
          text-green-400
          mt-3
        "
      >
        23.4
      </h2>

      <p
        className="
          text-xs
          text-slate-400
          mt-2
        "
      >
        Healthy Range
      </p>

      <div
        className="
          mt-4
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
            width: "65%",
          }}
        />
      </div>

    </div>
  );
};

export default BMIcard;