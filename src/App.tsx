import { Route, Routes } from "react-router-dom"
import Dashboard from "./pages/Dashboard"
import Workouts from "./pages/Workouts"
import Progress from "./pages/Progress"
import Nutrition from "./pages/Nutrition"
import Profile from "./pages/Profile"
import Settings from "./pages/Settings"
import WorkoutDetails from "./pages/WorkoutDetails"
import Achievements from "./pages/Achievements"
import Onboarding from "./pages/Onboarding"
import Notifications from "./pages/Notifications"


function App() {

  return (
    <>
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/workouts" element={<Workouts />}/>
      <Route path="/progress" element={<Progress />}/>
      <Route path="/nutrition" element={<Nutrition />}/>
      <Route path="/profile" element={<Profile />}/>
      <Route path="/settings" element={<Settings />}/>
      <Route path="/workout-details" element={<WorkoutDetails />}/>
      <Route path="/achievements" element={<Achievements />}/>
      <Route path="/onboarding" element={<Onboarding />}/>
      <Route path="/notifications" element={<Notifications />}/>
    </Routes>
    </>
  )
}

export default App
