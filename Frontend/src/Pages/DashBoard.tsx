import { useEffect, useState } from "react";
import { getMotivationalMessage } from "../assets/assets";
import { useAppContext } from "../context/AppContext";
import type { ActivityEntry, FoodEntry } from "../types";
import Card from "../Components/Card";
import ProgressBar from "../Components/ProgressBar";
import { Activity, FlameIcon, HamburgerIcon, ScaleIcon, TrendingUpIcon, ZapIcon } from "lucide-react";

const DashBoard = () => {
  const { user, allActivityLogs, allFoodLogs } = useAppContext();
  const [todayfood, setTodayFood] = useState<FoodEntry[]>([]);
  const [todayActivities, setTodayActivities] = useState<ActivityEntry[]>([]);

  const DAILY_CALORIE_LIMIT: number = user?.dailyCalorieIntake || 2000;

  const loadUserData = () => {
    const today = new Date().toISOString().split("T")[0];
    const foodData = allFoodLogs.filter(
      (f: FoodEntry) => f.createdAt?.split("T")[0] === today
    );
    setTodayFood(foodData);
    const activityData = allActivityLogs.filter(
      (a: ActivityEntry) => a.createdAt?.split("T")[0] === today
    );
    setTodayActivities(activityData);
  };
  useEffect(() => {
    (() => {
      loadUserData();
    })();
  }, [allFoodLogs, allActivityLogs]);

  const totalCalories: number = todayfood.reduce(
    (sum, item) => sum + item.calories,
    0
  );

  const remainingCalories: number = DAILY_CALORIE_LIMIT - totalCalories;
  const totalActivityMinutes: number = todayActivities.reduce(
    (sum, item) => sum + item.duration,
    0
  );
  const motivation = getMotivationalMessage(
    totalCalories,
    DAILY_CALORIE_LIMIT,
    totalActivityMinutes
  );
  const totalBurned: number = todayActivities.reduce(
    (sum, item) => sum + (item.calories || 0),
    0
  );

  return (
    <div className="page-container">
      {/* {header} */}
      <div className="dashboard-header ">
        <p className="text-emerald-100 text-sm font-medium">Welcome Back</p>
        <h1 className="text-2xl font-bold mt-1">{`Hii there!🫡 ${user?.username}`}</h1>

        {/* {motivational cards} */}
        <div className="mt-6 bg-white/20  backdrop:blur-sm  rounded-2xl p-4">
          <div className="flex items-center gap-3">
            <span className="text-3xl">{motivation.emoji}</span>
            <p className="text-white font-medium">{motivation.text}</p>
          </div>
        </div>
      </div>

      {/* {Main content} */}
      <div className="dashboard-grid">
        <Card className="shadow-lg col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                <HamburgerIcon className="w-6 h-6 text-orange-500" />
              </div>
              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Calories Consumed
                </p>
                <p className="text-2xl font-bold text-slate-800 dark:text-white">
                  {totalCalories}
                </p>
              </div>
            </div>
            <div className="text-right">
              <p>Limit</p>
              <p>{DAILY_CALORIE_LIMIT}</p>
            </div>
          </div>
          <ProgressBar value={totalCalories} max={DAILY_CALORIE_LIMIT} />
          <div className="mt-4 flex justify-between items-center">
            <div
              className={`px-3 py-1.5 rounded-lg  ${
                remainingCalories >= 0
                  ? "bg-emerald-50 dark:bg-emerald-900/10 text-emerald-700  dark:text-emerald-400"
                  : "bg-red-50 dark:bg-red-900/10 text-red-700 dark:text-red-400"
              }`}
            >
              <span className="font-medium  text-sm">
                {remainingCalories >= 0
                  ? `${remainingCalories}kcal remaining`
                  : `${Math.abs(remainingCalories)}kcal over`}
              </span>
            </div>
            <span className="text-sm text-slate-400">
              {Math.round((totalCalories / DAILY_CALORIE_LIMIT) * 100)}%
            </span>
          </div>
          <div className="border-t border-slate-100 dark:border-slate-800 my-4"></div>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                <FlameIcon className="w-6 h-6 text-orange-500" />
              </div>
              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Calories Burned
                </p>
                <p className="text-2xl font-bold text-slate-800 dark:text-white">
                  {totalBurned}
                </p>
              </div>
            </div>
            <div className="text-right ">
              <p className="text-sm  text-slate-500 dark:text-slate-400">
                Goal
              </p>
              <p className="text-2xl font-bold text-slate-800 dark:text-white">
                {user?.dailyCalorieBurn || 400}
              </p>
            </div>
          </div>
          <ProgressBar
            value={totalBurned}
            max={user?.dailyCalorieBurn || 400}
          />
        </Card>

        {/* {stats row} */}

        <div className="dashboard-card-grid">
          {/* { Active minute} */}
          <Card>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-blue-100 flex  items-center justify-center">
                <Activity className="w-5 h-5 text-blue-500" />
              </div>
              <p className="text-sm text-slate-500 dark:text-slate-400">Active</p>
            </div>
            <p className="text-2xl font-bold text-slate-800 dark:text-white">{totalActivityMinutes}</p>
            <p className="text-sm text-slate-500 dark:text-slate-400">minutes today</p>
          </Card>

           {/* { Active count} */}
           <Card>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-blue-100 flex  items-center justify-center">
                <ZapIcon className="w-5 h-5 text-purple-500" />
              </div>
              <p className="text-sm text-slate-500 dark:text-slate-400">Workouts</p>
            </div>
            <p className="text-2xl font-bold text-slate-800 dark:text-white">{todayActivities.length}</p>
            <p className="text-sm text-slate-500 dark:text-slate-400">Activities Logged</p>
          </Card>
        </div>
        {/* {Goal Card} */}
        {user&&(
          <Card className="bg-linear-to-r from-slate-800 to-slate-700 text-white shadow-lg">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center">
                <TrendingUpIcon className="w-6 h-6 text-emerald-400"/>
              </div>
              <div>
                <p className="text-slate-400 text-sm">Your Goal</p>
                <p className="text-white font-semibold capitalize">
                  {user.goal === 'lose' && '🔥Lose Weight'}</p>
                {user.goal === 'maintain' && ' 𐄷 Maintain Weight'}
                {user.goal === 'gain' && '🔥Gain Muscle'}
              </div>
            </div>
          </Card>
        )}
        {/* body metric card */}
        {user && (
          <Card>
            <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center">
                <ScaleIcon className="w-6 h-6 text-indigo-500"/>
              </div>
                    <div>
                      <h3 className="font-semibold text-slate-800 dark:text-white">Body Metrics</h3>
                      <p className="text-slate-500 text-sm dark:text-slate-400">Your stats</p>
                    </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-1.5 rounded-lg  bg-slate-100 dark:bg-slate-800">
                    <ScaleIcon className="w-6 h-6 text-slate-500"/>
                  </div>
                      <span className="text-sm  text-slate-500 dark:text-slate-400">Weight</span>
                </div>
                <span className="font-semibold  text-slate-700  dark:text-slate-200">{user.weight} kg</span>
              </div>
              {user.height && (
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-1.5 rounded-lg  bg-slate-100 dark:bg-slate-800">
                      <ScaleIcon className="w-6 h-6 text-slate-500"/>
                    </div>
                    <span className="text-sm  text-slate-500 dark:text-slate-400">Height</span>
                  </div>
                  <span className="font-semibold  text-slate-700  dark:text-slate-200">{user.height} cm</span>
                </div>
              )}
              {user.height&& (
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-1.5 rounded-lg  bg-slate-100 dark:bg-slate-800">
                      <ScaleIcon className="w-6 h-6 text-slate-500"/>
                    </div>
                    <span className="text-sm  text-slate-500 dark:text-slate-400">BMI</span>
                    {(()=> {
                       const bmi =(user.weight / ((user.height / 100) ** 2)).toFixed(1);
                       const getStatus = (bmi:number)=>{
                         if(bmi < 18.5) return 'Underweight';
                         if(bmi < 25) return 'Normal weight';
                         if(bmi < 30) return 'Overweight';
                         return 'Obesity';
                       }
                       const status = getStatus(Number(bmi));
                       return <span className={`text-lg font-bold ${status}`}>{bmi}</span>
                    })()}
                  </div>
                </div>
              )}
            </div>
          </Card>
        )}
      </div>
    </div>
  );
};

export default DashBoard;
