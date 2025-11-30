import { useState } from "react";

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

function AddNewList({
  timeList,
  setTimeList,
  selectedDate,
  logData,
  setLogData,
  addListActive,
  setAddListActive,
  setSelectedDate,
  missionData,
  setMissionData,
}) {
  const mData = JSON.parse(localStorage.getItem("missionData"));

  const [select, setSelect] = useState(
    mData.length !== 0 ? mData[0].mission : ""
  );
  const [time1, setTime1] = useState("");
  const [time2, setTime2] = useState("");

  // const d = [
  //   "colay",
  //   "membuat kapal nabi musa",
  //   "mencari kitab suci",
  //   "maling ayam",
  // ];

  const list = missionData.map((item) => (
    <option value={item.mission} key={item.id}>
      {item.mission}
    </option>
  ));

  return (
    <>
      <div
        className={`absolute  h-20 bg-black left-0 right-0 mt-60 flex items-center justify-center z-10 ${
          selectedDate === "" ? "hidden" : ""
        }`}
      >
        <input
          type="time"
          className="mr-1 text-white text-sm border bodere-white w-18"
          value={time1}
          onChange={(e) => {
            setTime1(e.target.value);
          }}
        />
        <span className="text-red-900 font-bold text-lg">-</span>
        <input
          type="time"
          value={time2}
          className="ml-1 mr-2 text-white text-sm border border-white w-18"
          onChange={(e) => {
            setTime2(e.target.value);
          }}
        />
        <select
          className="text-white mr-3"
          onChange={(e) => {
            setSelect(e.target.value);
          }}
        >
          {/* <option value="kegiatan-1">kegiatan 1</option>
          <option value="kegiatan-2">kegiatan 2</option>
          <option value="kegiatan-3">kegiatan 3</option> */}
          {list}
        </select>

        <button
          className="w-7 h-7  bg-white text-black rounded-lg cursor-pointer active:scale-80"
          onClick={() => {
            setLogData({
              ...logData,
              [selectedDate]: [
                ...logData[selectedDate],
                {
                  id: Date.now(),
                  time1: time1,
                  time2: time2,
                  option: select,
                  duration: sum(time1, time2),
                },
              ],
            });
            setTime1("");
            setTime2("");
          }}
        >
          +
        </button>
        <span
          className=" text-black flex  bg-white w-5 h-5 active:scale-80 cursor-pointer text-sm absolute top-2 left-2 rounded-md  justify-center items-center "
          onClick={() => {
            setSelectedDate("");
          }}
        >
          x
        </span>
      </div>
    </>
  );
}

export default AddNewList;
