import { useState } from "react";
import { TAGS } from "./tags";

const EventForm = ({ editing, onAdd, onUpdate }) => {
    const [title, setTitle] = useState(editing ? editing.title : "");
    const [date, setDate] = useState(editing ? editing.date : "");
    const [tag, setTag] = useState(editing ? editing.tag : "업무");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (title === "" || date === "") return;

        if (editing) {
            onUpdate({ ...editing, title, date, tag });
        } else 
            onAdd({ title, date, tag });
        setTitle("");
    };

    return (
        <form onSubmit={handleSubmit}>
            <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} />
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
            <select value={tag} onChange={(e) => setTag(e.target.value)}>
                {TAGS.map((item) => (
                    <option key={item.name} value={item.name}>{item.name}</option>
                ))}
            </select>
            <button type="submit">{editing ? "변경" : "추가"}</button>
        </form>
    );
};

export default EventForm;