import { useEffect, useState } from "react";
import trashIcon from "../image/trashBin-icon.svg";
import AddNewMission from "./AddNewMission";

function MissionPage() {
  // const missionList = [
  //   { id: 1, mission: "mengerjakan tugas", estimasi: 20, prog: 0 },
  //   {
  //     id: 2,
  //     mission: "tawuran lawan tk sebelah",
  //     estimasi: 10,
  //     prog: 0,
  //   },
  //   {
  //     id: 3,
  //     mission: "menceritakan kisah nabi",
  //     estimasi: 100,
  //     prog: 0,
  //   },
  //   {
  //     id: 4,
  //     mission: "belajar bahasa inggris",
  //     estimasi: 67,
  //     prog: 0,
  //   },
  // ];

  // const progress = {
  //   "membelah laut": 30,
  //   mancing: 17,
  //   nisekoi: 19,
  // };

  const [active, setActive] = useState(false);
  const [missionData, setMissionData] = useState(
    JSON.parse(localStorage.getItem("missionData")) || []
  );
  const [total, setTotal] = useState(0);
  const [prog, setProg] = useState(0);
  const [progressList, setProgressList] = useState(
    JSON.parse(localStorage.getItem("progressList")) || {}
  );

  useEffect(() => {
    let xTot = 0;
    let yProg = 0;
    missionData.map((item) => {
      xTot += Number(item.estimasi);
      yProg += Number(item.prog);
    });
    setTotal(xTot);
    setProg(yProg);
    localStorage.setItem("missionData", JSON.stringify(missionData));

    let p = {};
    missionData.map((item) => (p[item.mission] = item.prog));
    localStorage.setItem("progressList", JSON.stringify(p));

    missionData.map((item) => {
      item.prog = progressList[item.mission];
    });
  }, [missionData]);

  const list = missionData.map((item) => (
    <div
      key={item.id}
      className="flex flex-row text-black text-md justify-between mt-2"
    >
      <div className="">
        <span className="mr-1">{item.mission}</span>

        {"("}
        <span>{item["estimasi"] || 0}</span>
        {" / "}
        <span className="mr-1">{item["prog"] || 0}</span>
        {"jam)"}
      </div>
      <button
        className="mr-3 "
        onClick={() => {
          setMissionData((prev) => prev.filter((i) => i.id !== item.id));
        }}
      >
        <img
          src={trashIcon}
          className="w-5 h-5 bg-black p-1 rounded-2xl active:scale-80 cursor-pointer"
        />
      </button>
    </div>
  ));

  return (
    <>
      <div className={`w-full pt-5 h-screen bg-white flex flex-col pl-5`}>
        <AddNewMission
          active={active}
          setActive={setActive}
          missionData={missionData}
          setMissionData={setMissionData}
        />
        <button
          className="w-8 h-8 rounded-2xl bg-black text-white absolute bottom-25 right-5 text-lg pb-0.5 transition-all duration-75 active:scale-80 cursor-pointer"
          onClick={() => {
            active ? setActive(false) : setActive(true);
          }}
        >
          +
        </button>

        <div className="border-2 border-red-900 mt-3 w-50 flex flex-col">
          <span className="text-black font-bold text-lg ">
            Total : {total || 0}{" "}
          </span>
          <span className="text-black font-bold text-lg">
            Progress : {prog || 0}
          </span>
        </div>
        <div className="flex flex-col  h-100">{list}</div>
      </div>
    </>
  );
}

export default MissionPage;
