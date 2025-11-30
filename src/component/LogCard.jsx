import { useState } from "react";
import trashBinIcon from "../image/trashBin-icon.svg";

function LogCard({
  date,
  dateLog,
  selectedDate,
  setSelectedDate,
  logData,
  setLogData,
}) {
  const l = dateLog.map((item) => (
    <div className=" z-1  flex items-center " key={item.id}>
      <img
        src={trashBinIcon}
        className="w-5 h-5 p-1 bg-black inline-block mr-1.5 rounded-2xl transition-all duration-75 hover:opacity-75"
        onClick={() => {
          setLogData({
            ...logData,
            [date]: logData[date].filter((i) => i.id !== item.id),
          });
        }}
      />

      <span className="text-sm  text-black mr-1">{item.time1}</span>
      <span className="text-black text-sm font-bold mr-1">-</span>
      <span className="text-sm  text-black mr-1">{item.time2}</span>
      <span className="mr-1">:</span>
      <span className="text-sm  text-black">{item.option}</span>
    </div>
  ));

  return (
    <>
      <div
        className={` ${
          selectedDate === date ? "border-red-900" : "border-black"
        } w-full h-auto border-2 hover mb-10  border-black hover:border-red-900 cursor-pointer p-2 flex flex-col`}
      >
        <div className="flex flex-row justify-between">
          <span className="text-lg text-black font-bold ">{date}</span>
          <div className="flex items-center">
            <button
              className="bg-black text-white text-lg w-7 h-7 rounded-2xl cursor-pointer active:scale-80 "
              onClick={() => {
                selectedDate === date;
                setSelectedDate(date);
              }}
            >
              +
            </button>
            <button className="ml-2">
              <img
                src={trashBinIcon}
                className="bg-black w-7 h-7 rounded-2xl p-1.5 hover:scale-80 cursor-pointer transition-all duration-300"
                onClick={() => {
                  const newObj = { ...logData };
                  delete newObj[date];
                  setLogData(newObj);
                }}
              />
            </button>
          </div>
        </div>

        {l}
      </div>
    </>
  );
}

export default LogCard;
