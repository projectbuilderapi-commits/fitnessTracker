import ProfileCard from "../components/profile/ProfileCard";
import BMIcard from "../components/profile/BMIcard";
import BottomNavigation from "../layout/BottomNavigation";
import { Link } from "react-router-dom";

const Profile = () => {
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
          Profile
        </h1>

        <p
          className="
            text-sm
            text-slate-400
            mt-1
          "
        >
          Manage your fitness profile and preferences.
        </p>

      </div>

      {/* Profile Card */}

      <ProfileCard />

      {/* BMI */}

      <div className="mt-4">
        <BMIcard />
      </div>

      {/* Quick Settings */}

      <div className="mt-5">

        <h2
          className="
            text-lg
            font-semibold
            mb-3
          "
        >
          Quick Access
        </h2>

        <div className="space-y-3">

          <Link
            to="/settings"
            className="
              block
              rounded-2xl
              p-4
              text-sm
              font-medium
            "
            style={{
              backgroundColor: "var(--card)",
              color: "var(--text)",
            }}
          >
            🎨 Theme Settings
          </Link>

          <Link
            to="/notifications"
            className="
              block
              rounded-2xl
              p-4
              text-sm
              font-medium
            "
            style={{
              backgroundColor: "var(--card)",
              color: "var(--text)",
            }}
          >
            🔔 Notifications
          </Link>

          <Link
            to="/achievements"
            className="
              block
              rounded-2xl
              p-4
              text-sm
              font-medium
            "
            style={{
              backgroundColor: "var(--card)",
              color: "var(--text)",
            }}
          >
            🏆 Achievements
          </Link>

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
              🎯 Current Goal
            </h3>

            <p
              className="
                text-xs
                text-slate-400
                mt-2
              "
            >
              Lose 8kg in 3 months
            </p>

          </div>

        </div>

      </div>

      <BottomNavigation />
    </div>
  );
};

export default Profile;