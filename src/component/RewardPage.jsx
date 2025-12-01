import checkMarkIcon from "../image/checkMarkIcon.svg";
import { useEffect, useState } from "react";
import AddNewReward from "./AddNewReward";
import trashIcon from "../image/trashBin-icon.svg";

function RewardPage() {
  // localStorage.removeItem("rewardData");

  const [progress, setProgress] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [rewardData, setRewardData] = useState(
    JSON.parse(localStorage.getItem("rewardData")) || []
  );
  const mData = JSON.parse(localStorage.getItem("missionData"));

  useEffect(() => {
    let n = 0;
    mData.map((item) => (n += item.prog));
    setProgress(n);
  }, []);

  useEffect(() => {
    localStorage.setItem("rewardData", JSON.stringify(rewardData));
  }, [rewardData]);

  console.log(progress);

  const renderList = rewardData.map((item) => (
    <div
      className={`flex flex-row text-lg font-bold justify-between `}
      key={item.id}
    >
      <div className="flex items-center">
        <div className="w-7 h-7 p-1 border mb-3 border-black flex mr-3 mt-3 ">
          <img
            src={checkMarkIcon}
            className={`w-4 h-4 mt-0.5 ml-0.5 ${
              item.target <= progress ? "" : "hidden"
            }`}
          />
        </div>
        <span className="mr-2">{item.target} jam</span> -{" "}
        <span className="ml-2 ">{item.reward}</span>
      </div>
      <button
        onClick={() => {
          setRewardData((prev) => prev.filter((i) => i.id !== item.id));
        }}
      >
        <img
          src={trashIcon}
          className="w-5 h-5 rounded-2xl p-1 bg-black active:scale-80 cursor-pointer"
        />
      </button>
    </div>
  ));

  // const format = [
  //   { id: 1, reward: "warnet 2 jam", target: 4, done: false },
  //   { id: 2, reward: "warnet 2 jam", target: 8, done: false },
  //   { id: 3, reward: "warnet 2 jam", target: 12, done: false },
  // ];

  return (
    <>
      <div className={`w-full h-screen bg-white p-5`}>
        {/* <div className="flex flex-row text-lg font-bold">
          <div className="w-7 h-7 p-1 border border-black flex mr-3 justify-center items-center">
            <img src={checkMarkIcon} className="w-7 h-7 hidden" />
          </div>
          <span className="mr-2">4 jam</span> -{" "}
          <span className="ml-2 ">Warnet 2 jam</span>
        </div> */}

        {renderList}

        <button
          className="absolute w-8 h-8 bg-black text-white text-md rounded-2xl right-5 bottom-25 cursor-pointer active:scale-80"
          onClick={() => {
            setIsActive(true);
          }}
        >
          +
        </button>

        <AddNewReward
          isActive={isActive}
          setIsActive={setIsActive}
          rewardData={rewardData}
          setRewardData={setRewardData}
        />
      </div>
    </>
  );
}

export default RewardPage;
