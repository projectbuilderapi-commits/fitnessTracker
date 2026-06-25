type Props = {
  title: string;
  description: string;
  emoji: string;
};

const OnboardingCard = ({
  title,
  description,
  emoji,
}: Props) => {
  return (
    <div
      className="
        rounded-3xl
        p-6
        text-center
      "
      style={{
        backgroundColor: "var(--card)",
        color: "var(--text)",
      }}
    >
      {/* Emoji */}

      <div
        className="
          text-6xl
          mb-5
        "
      >
        {emoji}
      </div>

      {/* Title */}

      <h2
        className="
          text-2xl
          font-bold
        "
      >
        {title}
      </h2>

      {/* Description */}

      <p
        className="
          text-sm
          text-slate-400
          mt-3
          leading-6
        "
      >
        {description}
      </p>

      {/* Indicator */}

      <div className="flex justify-center gap-2 mt-6">

        <div
          className="
            w-2
            h-2
            rounded-full
          "
          style={{
            backgroundColor: "var(--primary)",
          }}
        />

        <div
          className="
            w-2
            h-2
            rounded-full
            bg-slate-600
          "
        />

        <div
          className="
            w-2
            h-2
            rounded-full
            bg-slate-600
          "
        />

      </div>
    </div>
  );
};

export default OnboardingCard;