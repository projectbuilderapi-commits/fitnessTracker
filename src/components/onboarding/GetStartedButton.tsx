import { Link } from "react-router-dom";

const GetStartedButton = () => {
  return (
    <Link
      to="/"
      className="
        block
        w-full
        text-center
        py-3
        rounded-2xl
        text-sm
        font-semibold
        transition-all
        duration-200
        active:scale-95
      "
      style={{
        backgroundColor: "var(--primary)",
        color: "#ffffff",
      }}
    >
      🚀 Get Started
    </Link>
  );
};

export default GetStartedButton;