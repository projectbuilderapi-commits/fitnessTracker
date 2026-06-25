type Props = {
  title: string;
  current: number;
  goal: number;
};

const MacroProgress = ({
  title,
  current,
  goal,
}: Props) => {
  const percent =
    (current / goal) * 100;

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
          {title}
        </h3>

        <span
          className="
            text-xs
            text-slate-400
          "
        >
          {current}/{goal}g
        </span>

      </div>

      <div
        className="
          h-2
          bg-slate-700
          rounded-full
          mt-3
          overflow-hidden
        "
      >
        <div
          className="
            h-2
            bg-blue-500
            rounded-full
          "
          style={{
            width: `${Math.min(percent, 100)}%`,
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
        {Math.round(percent)}% Completed
      </p>

    </div>
  );
};

export default MacroProgress;