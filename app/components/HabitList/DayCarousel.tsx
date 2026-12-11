import { shiftDate } from "@/app/lib/dates";
import { useState } from "react";

export default function DayCarousel({ date }: { date: string }) {
  const [selectedDate, setSelectedDate] = useState(date);
  const offsets = [-3, -2, -1, 0, 1, 2, 3];
  const dates = offsets.map((offset) => shiftDate(date, offset));

  const weekdayFormatter = new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    timeZone: "UTC",
  });

  return (
    <nav>
      <ul className="flex justify-between gap-2">
        {dates.map((day) => {
          const isSelected = day === selectedDate;

          return (
            <li key={day}>
              <button
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedDate(day)}
                className={`cursor-pointer rounded-lg px-3 py-1 text-center text-xs/4 font-bold ${
                  isSelected ? "bg-action text-action-text" : "bg-summary"
                }`}
              >
                <time dateTime={day}>
                  <span className="block">
                    {weekdayFormatter.format(new Date(`${day}T00:00:00Z`))}
                  </span>
                  <span className="block">{Number(day.slice(-2))}</span>
                </time>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
