import { useEffect, useState } from "react"


export const DigitalClock = () => {
    const [currenttime, setCurrenttime] = useState(new Date())
    useEffect(
        () => {
            const timer = setInterval(() => {
                setCurrenttime(new Date());
            }, 1000);
            return () => clearInterval(timer);
        }, []);
    const formateHour = (hour) => {
        return hour === 0 ? 12 : hour > 12 ? hour - 12 : hour;
    }
    const leadingzero = (num) => {
        return num < 10 ? `0${num}` : num;
    }
    const formatdate = (date) => {
        const Options = { weekday: "long", year: "numeric", month: "long" };
        return date.toLocaleDateString(undefined, Options);

    }

    return (
        <>
            <div className="w-[400px] bg-white p-10 border-4 border-black rounded-2xl shadow-2xl text-center">
                <div>
                    <h1 className="text-4xl tracking-wider mb-4 text-orange-400 font-bold">DigitalClock</h1>
                </div>
                <div className="text-2xl font-extrabold mb-4">{leadingzero(formateHour(currenttime.getHours()))} :{leadingzero(formateHour(currenttime.getMinutes()))} : {leadingzero(formateHour(currenttime.getSeconds()))} {currenttime.getHours() >= 12 ? "PM" : "AM"}</div>
                <div className="text-xl font-semibold font-serif text-gray-600 ">{formatdate(currenttime)}</div>
            </div>
        </>
    )
}
