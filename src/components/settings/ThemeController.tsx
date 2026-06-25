import { useTheme }
  from "../../contexts/ThemeContext";

const themes = [
  {
    name: "dark",
    color: "#0f172a",
  },
  {
    name: "purple",
    color: "#8b5cf6",
  },
  {
    name: "blue",
    color: "#3b82f6",
  },
  {
    name: "green",
    color: "#22c55e",
  },
  {
    name: "light",
    color: "#e2e8f0",
  },
] as const;

const ThemeController = () => {
  const {
    theme,
    setTheme,
  } = useTheme();

  return (
    <div className="space-y-2">

      {themes.map((item) => {

        const isActive =
          theme === item.name;

        return (
          <button
            key={item.name}
            onClick={() =>
              setTheme(item.name)
            }
            className="
              w-full
              rounded-2xl
              p-3
              transition-all
              duration-200
              border
            "
            style={{
              backgroundColor: isActive
                ? "var(--primary)"
                : "var(--card)",
              color: isActive
                ? "#ffffff"
                : "var(--text)",
              borderColor: isActive
                ? "var(--primary)"
                : "rgba(255,255,255,0.08)",
            }}
          >
            <div className="flex items-center justify-between">

              <div className="flex items-center gap-3">

                <div
                  className="
                    w-4
                    h-4
                    rounded-full
                  "
                  style={{
                    backgroundColor:
                      item.color,
                  }}
                />

                <span
                  className="
                    text-sm
                    font-medium
                    capitalize
                  "
                >
                  {item.name}
                </span>

              </div>

              {isActive && (
                <span
                  className="
                    text-xs
                    font-semibold
                  "
                >
                  Active
                </span>
              )}

            </div>
          </button>
        );
      })}

    </div>
  );
};

export default ThemeController;