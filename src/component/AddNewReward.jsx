import { useEffect, useState } from "react";

function AddNewReward({
  isActive,
  setIsActive,
  rewardData,
  setRewardData,
  currentTarget,
}) {
  const [reward, setReward] = useState("");
  const [target, setTarget] = useState(0);

  return (
    <>
      <div
        className={`absolute bg-black h-20 left-0 right-0 pt-6 pl-15 mt-20 flex items-top ${
          isActive ? "" : "hidden"
        }`}
      >
        <button
          className="bg-white text-black rounded-md text-sm cursor-pointer active:scale-80 absolute top-3 left-3 w-5 h-5 mr-3"
          onClick={() => {
            setIsActive(false);
          }}
        >
          x
        </button>
        <input
          type="text"
          value={reward}
          className="border border-white text-white mr-3 px-1 h-7 text-sm"
          onChange={(e) => {
            setReward(e.target.value);
          }}
        />
        <input
          type="number"
          value={target}
          className="border border-white pl-1 pr-1 text-white h-7 w-15 mr-3"
          onChange={(e) => {
            setTarget(e.target.value);
          }}
        />
        <button
          className="w-7 h-7 rounded-2xl text-sm bg-white text-black cursor-pointer active:scale-80"
          onClick={() => {
            setRewardData((prev) => [
              ...prev,
              { id: Date.now(), reward: reward, target: target, done: false },
            ]);
            setReward("");
            setTarget("");
          }}
        >
          +
        </button>
      </div>
    </>
  );
}

export default AddNewReward;
