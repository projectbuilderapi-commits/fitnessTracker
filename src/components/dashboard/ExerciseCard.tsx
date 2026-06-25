type Props = {
  name: string;
  duration: string;
};

const ExerciseCard = ({
  name,
  duration,
}: Props) => {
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
      <div className="flex items-center justify-between">

        <div className="flex items-center gap-3">

          <span className="text-xl">
            🏋️
          </span>

          <div>

            <h3
              className="
                text-sm
                font-semibold
              "
            >
              {name}
            </h3>

            <p
              className="
                text-xs
                text-slate-400
                mt-1
              "
            >
              Strength Training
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
          {duration}
        </span>

      </div>
    </div>
  );
};

export default ExerciseCard;