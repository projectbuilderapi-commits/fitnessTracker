import {
  House,
  Dumbbell,
  ChartColumn,
  Apple,
  User,
} from "lucide-react";

import {
  Link,
  useLocation,
} from "react-router-dom";

const BottomNavigation = () => {
  const location = useLocation();

  const menus = [
    {
      name: "Home",
      path: "/",
      icon: House,
    },
    {
      name: "Workout",
      path: "/workouts",
      icon: Dumbbell,
    },
    {
      name: "Progress",
      path: "/progress",
      icon: ChartColumn,
    },
    {
      name: "Nutrition",
      path: "/nutrition",
      icon: Apple,
    },
    {
      name: "Profile",
      path: "/profile",
      icon: User,
    },
  ];

  return (
    <div
      className="
        fixed
        bottom-3
        left-0
        right-0
        max-w-md
        mx-auto
        px-4
        z-50
      "
    >
      <div
        className="
          flex
          justify-around
          items-center
          rounded-2xl
          py-3
          px-2
          shadow-lg
          backdrop-blur-lg
        "
        style={{
          backgroundColor: "var(--card)",
          border:
            "1px solid rgba(255,255,255,0.08)",
        }}
      >
        {menus.map((menu) => {
          const Icon = menu.icon;

          const active =
            location.pathname ===
            menu.path;

          return (
            <Link
              key={menu.name}
              to={menu.path}
              className="
                flex
                flex-col
                items-center
                gap-1
                transition-all
                duration-200
              "
              style={{
                color: active
                  ? "var(--primary)"
                  : "var(--muted)",
              }}
            >
              <div
                className={`
                  p-2
                  rounded-xl
                  transition-all
                  duration-200
                  ${
                    active
                      ? "scale-110"
                      : ""
                  }
                `}
                style={{
                  backgroundColor:
                    active
                      ? "rgba(59,130,246,0.12)"
                      : "transparent",
                }}
              >
                <Icon size={18} />
              </div>

              <span
                className="
                  text-[10px]
                  font-medium
                "
              >
                {menu.name}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default BottomNavigation;