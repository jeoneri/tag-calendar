import { useState } from "react";

const TAGS = ["업무", "개인", "약속"];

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
                {TAGS.map((name) => (
                    <option key={name} value={name}>{name}</option>
                ))}
            </select>
            <button type="submit">{editing ? "변경" : "추가"}</button>
        </form>
    );
};

export default EventForm;