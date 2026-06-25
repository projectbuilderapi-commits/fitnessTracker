import ThemeController
  from "../components/settings/ThemeController";

import BottomNavigation
  from "../layout/BottomNavigation";

const Settings = () => {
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
          Settings
        </h1>

        <p
          className="
            text-sm
            text-slate-400
            mt-1
          "
        >
          Customize your fitness app experience.
        </p>

      </div>

      {/* Theme Section */}

      <div
        className="
          rounded-2xl
          p-4
          mb-4
        "
        style={{
          backgroundColor: "var(--card)",
        }}
      >
        <h2
          className="
            text-sm
            font-semibold
            mb-3
          "
          style={{
            color: "var(--text)",
          }}
        >
          🎨 App Theme
        </h2>

        <ThemeController />
      </div>

      {/* Preferences Card */}

      <div
        className="
          rounded-2xl
          p-4
          mb-4
        "
        style={{
          backgroundColor: "var(--card)",
          color: "var(--text)",
        }}
      >
        <h3
          className="
            text-sm
            font-semibold
          "
        >
          ⚙ Preferences
        </h3>

        <p
          className="
            text-xs
            text-slate-400
            mt-2
          "
        >
          Manage notifications, goals and account settings.
        </p>
      </div>

      {/* Version Card */}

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
        <h3
          className="
            text-sm
            font-semibold
          "
        >
          📱 App Version
        </h3>

        <p
          className="
            text-xs
            text-slate-400
            mt-2
          "
        >
          FitTrack v1.0.0
        </p>
      </div>

      <BottomNavigation />
    </div>
  );
};

export default Settings;