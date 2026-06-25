type Props = {
  title: string;
};

const QuickActionCard = ({
  title,
}: Props) => {
  return (
    <button
      className="
        w-full
        p-4
        rounded-2xl
        text-sm
        font-medium
        transition-all
        duration-200
        active:scale-95
      "
      style={{
        backgroundColor: "var(--card)",
        color: "var(--text)",
      }}
    >
      <div className="flex items-center justify-center gap-2">

        <span>
          ⚡
        </span>

        <span>
          {title}
        </span>

      </div>
    </button>
  );
};

export default QuickActionCard;