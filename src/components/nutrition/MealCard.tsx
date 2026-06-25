type Props = {
  meal: string;
  calories: number;
};

const MealCard = ({
  meal,
  calories,
}: Props) => {

  const getMealIcon = () => {
    switch (meal.toLowerCase()) {
      case "breakfast":
        return "🍳";

      case "lunch":
        return "🥗";

      case "dinner":
        return "🍽️";

      default:
        return "🍎";
    }
  };

  return (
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
      <div className="flex items-center justify-between">

        <div className="flex items-center gap-3">

          <span className="text-xl">
            {getMealIcon()}
          </span>

          <div>

            <h3
              className="
                text-sm
                font-semibold
              "
            >
              {meal}
            </h3>

            <p
              className="
                text-xs
                text-slate-400
                mt-1
              "
            >
              Meal Tracking
            </p>

          </div>

        </div>

        <span
          className="
            text-xs
            px-3
            py-1
            rounded-full
            bg-green-500/20
            text-green-400
          "
        >
          {calories} kcal
        </span>

      </div>
    </div>
  );
};

export default MealCard;