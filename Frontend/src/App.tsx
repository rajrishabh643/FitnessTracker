import { Route, Routes } from "react-router-dom";
import Layout from "./Pages/Layout";
import DashBoard from "./Pages/DashBoard";
import FoodLog from "./Pages/FoodLog";
import ActivityLog from "./Pages/ActivityLog";
import Profile from "./Pages/Profile";
import { useAppContext } from "./context/AppContext";
import Login from "./Pages/Login";
import Loading from "./Components/Loading";
import OnBoarding from "./Pages/OnBoarding";
import { Toaster } from "react-hot-toast";

const App = () => {
  const { user, isUserFetched, onBoardingCompleted } = useAppContext();

  if (!user) {
    return isUserFetched ? <Login /> : <Loading />;
  }
  if (!onBoardingCompleted) {
    return <OnBoarding />;
  }
  return (
    <>
      <Toaster />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<DashBoard />} />
          <Route path="food" element={<FoodLog />} />
          <Route path="activity" element={<ActivityLog />} />
          <Route path="profile" element={<Profile />} />
        </Route>
      </Routes>
    </>
  );
};

export default App;
