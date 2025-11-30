import { useState, useEffect } from "react";
import "./App.css";
import LogPage from "./component/LogPage";
import RewardPage from "./component/RewardPage";
import MissionPage from "./component/MissionPage";
import hamburgerMenuSvg from "./image/hamburgerMenu1.svg";
import HamburgerMenu from "./component/HamburgerMenu";
import AddNewList from "./component/AddNewList";

function App() {
  const [count, setCount] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [currentPage, setCurrentPage] = useState("Reward Page");
  const [page, setPage] = useState(<MissionPage />);

  if (localStorage.getItem("logData") === null) {
    localStorage.setItem("logData", JSON.stringify({}));
  }

  useEffect(() => {
    currentPage === "Log Page" && setPage(<LogPage />);
    currentPage === "Mission Page" && setPage(<MissionPage />);
    currentPage === "Reward Page" && setPage(<RewardPage />);
  }, [currentPage]);

  return (
    <>
      <div className="w-full h-screen bg-gray-500 flex justify-center items-center ">
        {/* border hp */}
        <div className="border-2 rounded-lg w-full h-screen border-white bg-black overflow-hidden relative">
          <HamburgerMenu
            isActive={isActive}
            setIsActive={setIsActive}
            setCurrentPage={setCurrentPage}
          />

          {/* upper section */}

          <div className="flex flex-row border border-red-900 w-full h-10 items-center">
            <img
              src={hamburgerMenuSvg}
              className="w-8 h-8 ml-2 hover:opacity-50 cursor-pointer"
              onClick={() => {
                isActive ? setIsActive(false) : setIsActive(true);
              }}
            />
            <span className="text-white ml-2 text-lg cursor-pointer font-bold">
              {currentPage}
            </span>
          </div>

          {page}
        </div>
      </div>
    </>
  );
}

export default App;
