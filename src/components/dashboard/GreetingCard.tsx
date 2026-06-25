const GreetingCard = () => {
  return (
    <div
      className="
        rounded-2xl
        p-5
        overflow-hidden
        relative
      "
      style={{
        background:
          "linear-gradient(135deg, #2563eb, #7c3aed)",
        color: "#ffffff",
      }}
    >
      {/* Background Effect */}

      <div
        className="
          absolute
          top-0
          right-0
          w-24
          h-24
          rounded-full
          bg-white/10
          blur-2xl
        "
      />

      <div className="relative z-10">

        <p
          className="
            text-xs
            uppercase
            tracking-wider
            opacity-80
          "
        >
          Good Morning 👋
        </p>

        <h1
          className="
            text-2xl
            font-bold
            mt-2
          "
        >
          Buddy
        </h1>

        <p
          className="
            text-xs
            mt-3
            opacity-90
            leading-5
          "
        >
          Let's crush today's goals and stay consistent.
        </p>

      </div>
    </div>
  );
};

export default GreetingCard;