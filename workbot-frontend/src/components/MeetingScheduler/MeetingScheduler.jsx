import { useState } from "react";
import "./MeetingScheduler.css";

function MeetingScheduler() {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [hour, setHour] = useState("");
  const [minute, setMinute] = useState("");
  const [ampm, setAmPm] = useState("AM");
  const [mode, setMode] = useState("Online");
  const [meetings, setMeetings] = useState([]);

  // ✅ FORMAT DATE → 6th January
  const formatDate = (dateStr) => {
    const d = new Date(dateStr);
    const day = d.getDate();
    const month = d.toLocaleString("en-US", { month: "long" });

    const suffix =
      day > 3 && day < 21
        ? "th"
        : day % 10 === 1
        ? "st"
        : day % 10 === 2
        ? "nd"
        : day % 10 === 3
        ? "rd"
        : "th";

    return `${day}${suffix} ${month}`;
  };

  const scheduleMeeting = () => {
    if (!title || !date || !hour || !minute) {
      alert("Please fill all fields");
      return;
    }

    const time = `${hour}:${minute} ${ampm}`;

    const newMeeting = {
      title,
      date: formatDate(date),
      time,
      mode,
    };

    setMeetings([...meetings, newMeeting]);

    // reset fields
    setTitle("");
    setDate("");
    setHour("");
    setMinute("");
    setAmPm("AM");
    setMode("Online");
  };

  return (
    <div className="page-wrapper">
      <div className="meeting-container">
        <h2>📅 Meeting Scheduler</h2>
        <p className="subtitle">Schedule your meetings</p>

        <div className="card">
          <input
            type="text"
            placeholder="Meeting title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />

          <div className="time-row">
            <select value={hour} onChange={(e) => setHour(e.target.value)}>
              <option value="">HH</option>
              {[...Array(12)].map((_, i) => (
                <option key={i} value={i + 1}>
                  {i + 1}
                </option>
              ))}
            </select>

            <span className="colon">:</span>

            <select value={minute} onChange={(e) => setMinute(e.target.value)}>
              <option value="">MM</option>
              {["00","05","10","15","20","25","30","35","40","45","50","55"].map(
                (m) => (
                  <option key={m} value={m}>{m}</option>
                )
              )}
            </select>

            <select value={ampm} onChange={(e) => setAmPm(e.target.value)}>
              <option value="AM">AM</option>
              <option value="PM">PM</option>
            </select>
          </div>

          <select value={mode} onChange={(e) => setMode(e.target.value)}>
            <option>Online</option>
            <option>Offline</option>
          </select>

          <button onClick={scheduleMeeting}>Schedule</button>
        </div>

        <div className="upcoming">
          <h4>Upcoming Meetings</h4>

          {meetings.length === 0 ? (
            <p>No meetings scheduled</p>
          ) : (
            <ul>
              {meetings.map((m, index) => (
                <li key={index}>
                  <strong>{m.title}</strong> – {m.date} at {m.time} ({m.mode})
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

export default MeetingScheduler;
