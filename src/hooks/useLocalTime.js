import { useEffect, useState } from "react";

// Current time in a given IANA time zone, e.g. "14:05". Empty until mounted so
// prerendered markup never disagrees with the client.
export function useLocalTime(timeZone) {
  const [time, setTime] = useState("");

  useEffect(() => {
    const format = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone,
    });
    const tick = () => setTime(format.format(new Date()));
    tick();
    const timer = setInterval(tick, 15_000);
    return () => clearInterval(timer);
  }, [timeZone]);

  return time;
}
