import moment from "moment/moment";
import { useEffect, useState } from "react";

const useTimer = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 60 * 1000);
    return () => {
      clearInterval(timer);
    };
  }, []);

  const dateString = moment(time).format("ddd, D MMM YY");
  const timeString = moment(time).format("hh:mm A");

  return {
    time,
    dateString,
    timeString,
  };
};

export default useTimer;
