type Props = {
  title: string;
  description: string;
};

const AchievementCard = ({
  title,
  description,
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
      <div className="flex items-start gap-3">

        {/* Trophy */}

        <div
          className="
            text-2xl
            flex-shrink-0
          "
        >
          🏆
        </div>

        {/* Content */}

        <div>

          <h3
            className="
              text-sm
              font-semibold
            "
          >
            {title}
          </h3>

          <p
            className="
              text-xs
              text-slate-400
              mt-2
              leading-5
            "
          >
            {description}
          </p>

        </div>

      </div>
    </div>
  );
};

export default AchievementCard;