import BottomNavigation from "../layout/BottomNavigation";
import MacroProgress from "../components/nutrition/MacroProgress";
import MealCard from "../components/nutrition/MealCard";

const Nutrition = () => {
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
          Nutrition
        </h1>

        <p
          className="
            text-sm
            text-slate-400
            mt-1
          "
        >
          Track your daily macros and meals.
        </p>

      </div>

      {/* Macro Tracking */}

      <div className="space-y-3">

        <MacroProgress
          title="Protein"
          current={140}
          goal={180}
        />

        <MacroProgress
          title="Carbs"
          current={220}
          goal={250}
        />

        <MacroProgress
          title="Fat"
          current={55}
          goal={70}
        />

      </div>

      {/* Meals */}

      <div className="mt-6 mb-4">

        <h2
          className="
            text-lg
            font-semibold
          "
        >
          Today's Meals
        </h2>

        <p
          className="
            text-xs
            text-slate-400
            mt-1
          "
        >
          Calories consumed throughout the day.
        </p>

      </div>

      <div className="space-y-3">

        <MealCard
          meal="Breakfast"
          calories={650}
        />

        <MealCard
          meal="Lunch"
          calories={900}
        />

        <MealCard
          meal="Dinner"
          calories={750}
        />

      </div>

      <BottomNavigation />
    </div>
  );
};

export default Nutrition;