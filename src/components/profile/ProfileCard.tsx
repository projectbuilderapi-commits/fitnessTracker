const ProfileCard = () => {
  return (
    <div
      className="
        rounded-2xl
        p-5
        text-center
      "
      style={{
        backgroundColor: "var(--card)",
        color: "var(--text)",
      }}
    >
      {/* Avatar */}

      <div
        className="
          w-20
          h-20
          rounded-full
          mx-auto
          flex
          items-center
          justify-center
          text-2xl
          font-bold
        "
        style={{
          backgroundColor: "var(--primary)",
          color: "#ffffff",
        }}
      >
        S
      </div>

      {/* User Info */}

      <h2
        className="
          text-lg
          font-bold
          mt-4
        "
      >
        Shasi Kumar
      </h2>

      <p
        className="
          text-xs
          text-slate-400
          mt-1
        "
      >
        Fitness Enthusiast
      </p>

      {/* Stats */}

      <div
        className="
          grid
          grid-cols-3
          gap-3
          mt-5
          pt-4
          border-t
          border-slate-700
        "
      >
        <div>
          <h3
            className="
              text-sm
              font-bold
            "
          >
            125
          </h3>

          <p
            className="
              text-xs
              text-slate-400
            "
          >
            Workouts
          </p>
        </div>

        <div>
          <h3
            className="
              text-sm
              font-bold
            "
          >
            12
          </h3>

          <p
            className="
              text-xs
              text-slate-400
            "
          >
            Streak
          </p>
        </div>

        <div>
          <h3
            className="
              text-sm
              font-bold
            "
          >
            78kg
          </h3>

          <p
            className="
              text-xs
              text-slate-400
            "
          >
            Weight
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;