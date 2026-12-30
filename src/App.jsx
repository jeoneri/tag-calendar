import { useState } from "react";
import Calendar from "./Calendar";
import EventForm from "./EventForm";

const App = () => {
  const [events, setEvents] = useState([
    { id: 1, title: "회의", date: "2026-12-09", tag: "업무", memo: "" },    
  ]);
  const [editing, setEditing] = useState(null);
  const [selectedTag, setSelectedTag] = useState("전체");
  const [keyword, setKeyword] = useState("");

  const visibleEvents = events.filter(() => {
    const tagMatches = selectedTag === "전체" || events.tag === selectedTag;
    // const keywordMatches = 
  });
  
  const handleAdd = (newEvent) => {
    setEvents(
      [...events,
        { ...newEvent, id: Date.now(), memo: ""}
      ]
    );
    setEditing(null);
  };

  const handleUpdate= (updated) => {
    setEvents(
        events.map((event) => (event.id === updated.id ? updated : event))
    );
    setEditing(null);
  };

  const handleDelete = (eventId) => {
    if (editing?.id === eventId) setEditing(null);
    setEvents(
      events.filter((item) => item.id !== eventId)
    );
  };

  return (
    <div>
      <EventForm 
        key={editing ? editing.id : "new"}
        editing={editing}
        onAdd={handleAdd}
        onUpdate={handleUpdate} />
      <Calendar events={events} onDelete={handleDelete} onEdit={setEditing} />
    </div>
  );
};

export default App;