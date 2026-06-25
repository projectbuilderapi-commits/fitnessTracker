type Props = {
  children: React.ReactNode;
};

const GlassCard = ({
  children,
}: Props) => {
  return (
    <div
      className="
        backdrop-blur-lg
        border
        rounded-2xl
        p-4
        transition-all
        duration-300
      "
      style={{
        backgroundColor: "color-mix(in srgb, var(--card) 85%, transparent)",
        borderColor: "color-mix(in srgb, var(--text) 10%, transparent)",
        color: "var(--text)",
      }}
    >
      {children}
    </div>
  );
};

export default GlassCard;