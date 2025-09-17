import { useState } from "react";
import leftarrow from "../assets/left.png";
import rightarrow from "../assets/right.png";
const dayofweek = ["sun", "mon", "tue", "wed", "thur", "Fri", "sat"];
const months = ["Jan", "feb", "mar", "apr", "may", "jun", "july", "aug", "sep", "oct", "nov", "dec"];


const Calender = () => {
  const [selectdate, setSelectdata] = useState(new Date());
  //  console.log({selectdate});
  const month = () => {
    const daysarr = [];
    const firstday = new Date(selectdate.getFullYear(), selectdate.getMonth(), 1);
    const lastday = new Date(selectdate.getFullYear(), selectdate.getMonth() + 1, 0);
    // console.log(firstday);
    // console.log(lastday);
    for (let i = 0; i < firstday.getDay(); i++) {
      daysarr.push(null);
    }
    for (let i = 1; i <= lastday.getDate(); i++) {
      daysarr.push(new Date(selectdate.getFullYear(), selectdate.getMonth(), i));
    }
    return daysarr;

  };
  const isSameday = (date1, date2) =>{
    return date1.getDate() === date2.getDate() && date1.getFullYear() === date2.getFullYear() && date1.getMonth()   === date2.getMonth();
  }

  month();
  return (
    <div className="w-[400px] mx-auto p-3 shadow-2xl bg-white mt-12">
      <div className="flex justify-between items-center bg-sky-400 text-white">
        <button className="bg-none" onClick={() =>{
          setSelectdata(new Date(selectdate.getFullYear(), selectdate.getMonth()-1,1))
        }}>
          <img src={leftarrow} className="size-7" alt="left arrow" />
        </button>
        <select onChange={(e) => {
          const newmonth = parseInt(e.target.value, 10);
          setSelectdata(new Date(selectdate.getFullYear(), newmonth, 1));
        }} value={selectdate.getMonth()} className="text-lg border-2  p-2 bg-white text-black rounded m-4 "> {months.map((months, index) => (
          <option key={index} value={index} >{months}</option>
        ))}</select>
        <select onChange={(e) => {
            const year = parseInt(e.target.value, 10);
            setSelectdata(new Date(year, selectdate.getMonth(), 1));
          }}
 className="text-lg border-2  p-2 bg-white text-black rounded m-4 " value={selectdate.getFullYear()}>
          {Array.from({ length: 10 }, (_, i) => selectdate.getFullYear() - 5 + i).map((year) => (<option key={year}>{year}</option>))}
        </select>
        <button onClick={() =>{
          setSelectdata(new Date(selectdate.getFullYear(), selectdate.getMonth()+1,1))
        }} className="bg-none cursor-pointer"><img src={rightarrow} className="size-7 " alt="right arrow" />
        </button>
      </div>
      <div className="grid grid-cols-7 text-center font-bold p-5 bg-sky-300">
        {dayofweek.map((day) => (
          <div key={day}>{day}</div>
        ))}
      </div>
    <div className="grid grid-cols-7 gap-2">
  {month().map((day, index) => (
    <div
      key={index}
      className={
        day
          ? isSameday(day, new Date())
            ? "p-2 cursor-pointer mx-auto text-center bg-orange-500 text-white rounded-full"
            : "p-2 cursor-pointer mx-auto text-center border m-2 size-8 hover:bg-blue-400 hover:text-white rounded-full"
          : "p-2 mx-auto text-center"
      }
    >
      {day ? day.getDate() : " "}
    </div>
  ))}
</div>

    </div >
  )
}
export default Calender
