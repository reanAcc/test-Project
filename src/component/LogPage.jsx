import { useEffect, useState } from "react";
import AddNewList from "./AddNewList";
import LogCard from "./LogCard";
import AddNewDate from "./AddNewDate";

function sum(t1, t2) {
  // Pisahkan jam & menit
  const [h1, m1] = t1.split(":").map(Number);
  const [h2, m2] = t2.split(":").map(Number);

  // Konversi ke menit total
  const total1 = h1 * 60 + m1;
  const total2 = h2 * 60 + m2;

  // Selisih menit
  const diffMinutes = total2 - total1;

  // Kembalikan dalam bentuk jam desimal
  return diffMinutes / 60;
}

function LogPage() {
  // if (localStorage.getItem("logData") === null) {
  //   localStorage.setItem("logData", JSON.stringify({}));
  // }

  const [timeList, setTimeList] = useState([]);
  const [addDateActive, setAddDateActive] = useState(false);
  const [addListActive, setAddListActive] = useState(false);
  const [selectedDate, setSelectedDate] = useState("");
  const [logData, setLogData] = useState(
    JSON.parse(localStorage.getItem("logData")) || {}
  );
  const [missionData, setMissionData] = useState(
    JSON.parse(localStorage.getItem("missionData")) || []
  );
  // const [prog, setProg] = useState({});

  useEffect(() => {
    localStorage.setItem("logData", JSON.stringify(logData));

    // Object.entries(logData).map(([date, list]) => {
    //   list.map((item) => {
    //     console.log(item.duration || "");
    //   });
    // });

    let x = {};

    Object.entries(logData).map(([date, list]) => {
      list.map((item) => {
        const current = x[item.option] || 0;
        x[item.option] = current + item.duration;
      });
    });

    localStorage.setItem("progressList", JSON.stringify(x));

    const n = JSON.parse(localStorage.getItem("progressList"));

    Object.entries(n).forEach(([key, value]) => {
      console.log(key, value);
    });
  }, [logData]);

  // console.log(logData["2025-11-13"][0].duration);

  return (
    <>
      {/* <AddNewList timeList={timeList} setTimeList={setTimeList} /> */}

      <div
        className={`w-full h-screen bg-white px-2 overflow-x-scroll `}
        onClick={() => {
          // setAddDateActive(false);
          // setAddListActive(false);
        }}
      >
        <div className="absolute w-full h-screen bg-green-900 -z-10"></div>

        <button
          className="absolute w-8 h-8 rounded-2xl bg-black text-white font-bold text-lg bottom-25 right-5 pb-0.5 hover:scale-120 cursor-pointer transition-all duration-75"
          onClick={() => {
            addDateActive ? setAddDateActive(false) : setAddDateActive(true);
          }}
        >
          +
        </button>
        <AddNewDate
          logData={logData}
          setLogData={setLogData}
          addDateActive={addDateActive}
          setAddDateActive={setAddDateActive}
        />
        <AddNewList
          selectedDate={selectedDate}
          logData={logData}
          setLogData={setLogData}
          addListActive={addListActive}
          setAddListActive={setAddListActive}
          setSelectedDate={setSelectedDate}
          missionData={missionData}
          setMissionData={setMissionData}
        />
        {/* upper section */}
        <br />

        {/* ------------------------------------------------- */}
        {/* <LogCard date={testD} dateLog={dateLog} /> */}
        {Object.entries(logData).map(([date, logList]) => (
          <LogCard
            key={date}
            date={date}
            dateLog={logList}
            selectedDate={selectedDate}
            setSelectedDate={setSelectedDate}
            logData={logData}
            setLogData={setLogData}
          />
        ))}
        {/* ------------------------------------------------- */}
      </div>
    </>
  );
}

export default LogPage;
