import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Events() {
  const navigate = useNavigate();
  const [userType, setUserType] = useState(null);
  const [events, setEvents] = useState(
    JSON.parse(localStorage.getItem("events")) || []
  );

  // Temporary states for new event creation (for Admin)
  const [newEvent, setNewEvent] = useState({
    title: "",
    date: "",
    description: "",
  });

  // Detect who logged in
  useEffect(() => {
    const storedUser = localStorage.getItem("userType");
    setUserType(storedUser);
  }, []);

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("userType");
    navigate("/");
  };

  // Handle new event creation (Admin only)
  const handleAddEvent = (e) => {
    e.preventDefault();
    if (!newEvent.title || !newEvent.date || !newEvent.description) {
      alert("Please fill out all fields!");
      return;
    }
    const updatedEvents = [...events, newEvent];
    setEvents(updatedEvents);
    localStorage.setItem("events", JSON.stringify(updatedEvents));
    setNewEvent({ title: "", date: "", description: "" });
    alert("✅ Event added successfully!");
  };

  // Delete event (Admin only)
  const handleDeleteEvent = (index) => {
    const updatedEvents = events.filter((_, i) => i !== index);
    setEvents(updatedEvents);
    localStorage.setItem("events", JSON.stringify(updatedEvents));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-blue-300 p-10">
      <div className="max-w-4xl mx-auto bg-white shadow-2xl rounded-2xl p-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-blue-700">Event Dashboard</h1>
          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
          >
            Logout
          </button>
        </div>

        {/* Admin-only controls */}
        {userType === "admin" && (
          <div className="mb-8 border-b pb-4">
            <h2 className="text-xl font-semibold mb-3 text-gray-700">
              Add New Event
            </h2>
            <form onSubmit={handleAddEvent} className="flex flex-col gap-3">
              <input
                type="text"
                placeholder="Event Title"
                value={newEvent.title}
                onChange={(e) =>
                  setNewEvent({ ...newEvent, title: e.target.value })
                }
                className="border rounded-lg px-4 py-2"
              />
              <input
                type="date"
                value={newEvent.date}
                onChange={(e) =>
                  setNewEvent({ ...newEvent, date: e.target.value })
                }
                className="border rounded-lg px-4 py-2"
              />
              <textarea
                placeholder="Description"
                value={newEvent.description}
                onChange={(e) =>
                  setNewEvent({ ...newEvent, description: e.target.value })
                }
                className="border rounded-lg px-4 py-2"
              />
              <button
                type="submit"
                className="bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
              >
                Add Event
              </button>
            </form>
          </div>
        )}

        {/* Events list */}
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Upcoming Events</h2>
        {events.length === 0 ? (
          <p className="text-gray-500">No events available yet.</p>
        ) : (
          <ul className="space-y-4">
            {events.map((event, index) => (
              <li
                key={index}
                className="bg-gray-50 border p-4 rounded-lg shadow-sm flex justify-between items-center"
              >
                <div>
                  <h3 className="text-lg font-bold text-blue-700">
                    {event.title}
                  </h3>
                  <p className="text-sm text-gray-600">
                    📅 {event.date} <br />
                    {event.description}
                  </p>
                </div>

                {userType === "admin" && (
                  <button
                    onClick={() => handleDeleteEvent(index)}
                    className="bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600"
                  >
                    Delete
                  </button>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
