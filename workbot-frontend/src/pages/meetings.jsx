import React, { useEffect, useState } from "react";
import "./meetings.css";

function MeetingScheduler() {
  const [meetings, setMeetings] = useState([]);
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  // Fetch meetings
  const fetchMeetings = async () => {
    try {
      const res = await fetch("http://127.0.0.1:5000/get-meetings");
      const data = await res.json();
      if (data.status === "success") {
        setMeetings(data.meetings);
      }
    } catch (err) {
      console.error("Error fetching meetings:", err);
    }
  };

  useEffect(() => {
    fetchMeetings();
  }, []);

  // Add meeting
  const addMeeting = async (e) => {
    e.preventDefault();
    if (!title || !date || !time) return;

    try {
      await fetch("http://127.0.0.1:5000/add-meeting", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, date, time }),
      });
      setTitle("");
      setDate("");
      setTime("");
      fetchMeetings();
    } catch (err) {
      console.error("Error adding meeting:", err);
    }
  };

  // Delete meeting
  const deleteMeeting = async (id) => {
    if (!window.confirm("Are you sure you want to delete this meeting?")) return;

    try {
      await fetch(`http://127.0.0.1:5000/delete-meeting/${id}`, {
        method: "DELETE",
      });
      fetchMeetings();
    } catch (err) {
      console.error("Error deleting meeting:", err);
    }
  };

  return (
    <div className="page-wrapper">
      <div className="meeting-grid">
        {/* Left */}
        <div className="schedule-box">
          <h2>📅 Schedule</h2>
          <div className="card schedule-card">
            <input
              type="text"
              placeholder="Meeting Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
            <input
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
            />
            <button onClick={addMeeting}>Schedule</button>
          </div>
        </div>

        {/* Right */}
        <div className="upcoming-box">
          <h2>📌 Upcoming Meetings</h2>
          <table className="meetings-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Date</th>
                <th>Time</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {meetings.length === 0 ? (
                <tr>
                  <td colSpan="4" style={{ textAlign: "center" }}>
                    No meetings scheduled
                  </td>
                </tr>
              ) : (
                meetings.map((m) => (
                  <tr key={m.id}>
                    <td>{m.title}</td>
                    <td>{m.date}</td>
                    <td>{m.time}</td> {/* ✅ FIXED */}
                    <td className="delete-cell">
                      <button
                        className="delete-btn"
                        onClick={() => deleteMeeting(m.id)}
                        title="Delete Meeting"
                      >
                        🗑️
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default MeetingScheduler;
