import { useState } from "react";

function AddNewMission({ active, setActive, missionData, setMissionData }) {
  const [mission, setMission] = useState("");
  const [estimasi, setEstimasi] = useState(0);

  return (
    <>
      <div
        className={`right-0 left-0 h-20 p-5  top-50 bg-black ${
          active ? "" : "hidden"
        } absolute `}
      >
        <button
          className="absolute cursor-pointer active:scale-80 bg-white text-black w-5 h-5 top-3 left-3 text-md pl-1.5 items-center flex  rounded-md "
          onClick={() => {
            {
              setActive(false);
            }
          }}
        >
          x
        </button>
        <input
          type="text"
          onChange={(e) => {
            setMission(e.target.value);
          }}
          className="mr-3 border boder-white text-white text-sm h-8 ml-10 w-40  rounded-lg px-2"
        />
        <input
          type="number"
          onChange={(e) => {
            setEstimasi(e.target.value);
          }}
          className="mr-3 border boder-white text-white w-20 pr-2 h-8 rounded-lg pl-2"
        />

        <button
          className="bg-white text-black rounded-2xl w-8 h-8 cursor-pointer active:scale-80 text-lg"
          onClick={() => {
            setMissionData((prev) => [
              ...prev,
              { id: Date.now(), mission: mission, estimasi: estimasi, prog: 0 },
            ]);
          }}
        >
          +
        </button>
      </div>
    </>
  );
}

export default AddNewMission;
