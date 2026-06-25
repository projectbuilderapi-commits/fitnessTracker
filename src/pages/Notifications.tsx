import BottomNavigation from "../layout/BottomNavigation";

const notifications = [
  {
    title: "Workout Completed",
    time: "10 min ago",
    icon: "💪",
  },
  {
    title: "Reached 10K Steps",
    time: "1 hour ago",
    icon: "🚶",
  },
  {
    title: "Drink Water Reminder",
    time: "2 hours ago",
    icon: "💧",
  },
];

const Notifications = () => {
  return (
    <div
      className="
        min-h-screen
        max-w-md
        mx-auto
        px-4
        pt-4
        pb-28
      "
      style={{
        backgroundColor: "var(--bg)",
        color: "var(--text)",
      }}
    >
      {/* Header */}

      <div className="mb-5">

        <h1
          className="
            text-2xl
            font-bold
          "
        >
          Notifications
        </h1>

        <p
          className="
            text-sm
            text-slate-400
            mt-1
          "
        >
          Stay updated with your fitness activities.
        </p>

      </div>

      {/* Notification Cards */}

      <div className="space-y-3">

        {notifications.map(
          (notification, index) => (
            <div
              key={index}
              className="
                rounded-2xl
                p-4
                flex
                items-center
                gap-3
              "
              style={{
                backgroundColor: "var(--card)",
                color: "var(--text)",
              }}
            >
              {/* Icon */}

              <div className="text-2xl">
                {notification.icon}
              </div>

              {/* Content */}

              <div className="flex-1">

                <h3
                  className="
                    text-sm
                    font-semibold
                  "
                >
                  {notification.title}
                </h3>

                <p
                  className="
                    text-xs
                    text-slate-400
                    mt-1
                  "
                >
                  {notification.time}
                </p>

              </div>

            </div>
          )
        )}

      </div>

      <BottomNavigation />
    </div>
  );
};

export default Notifications;