import { useState } from "react";

function AddNewDate({ setLogData, logData, addDateActive, setAddDateActive }) {
  const [date, setDate] = useState("");

  return (
    <>
      <div
        className={`absolute p-7 right-0 left-0 h-20 top-30 bg-black ${
          addDateActive ? "" : "hidden"
        } `}
      >
        <input
          type="date"
          value={date}
          onChange={(e) => {
            setDate(e.target.value);
          }}
          onKeyDown={(e) => {
            e.key === "Enter" ? setLogData({ ...logData, [date]: [] }) : "";
            setDate("");
          }}
          className="text-white mr-4 border border-white"
        />

        <button
          className="bg-white text-black rounded-lg w-7 h-7 text-lg pb-1 cursor-pointer active:scale-80 transition-all duration-100"
          onClick={() => {
            setLogData({ ...logData, [date]: [] });
            setDate("");
          }}
        >
          +
        </button>
        <span
          className=" text-black flex  bg-white w-5 h-5 active:scale-80 cursor-pointer text-sm absolute top-1 left-1 rounded-md  justify-center items-center "
          onClick={() => {
            setAddDateActive(false);
          }}
        >
          x
        </span>
      </div>
    </>
  );
}

export default AddNewDate;
