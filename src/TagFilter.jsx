import { TAGS } from "./tags";

const TagFilter = ({ selectedTag, onTagChange }) => {
    return (
        <div>
            <button onClick={() => onTagChange("전체")}>전체</button>
            {TAGS.map((tag) => (
                <button key={tag.name} onClick={() => onTagChange(tag.name)}>{tag.name}</button>
            ))}
            <p>선택: {selectedTag}</p>
        </div>
    );
};

export default TagFilter;