import { useEffect, useState } from "react";
import { TAGS } from "./tags"

const DAYS = ["일", "월", "화", "수", "목", "금", "토"];

const Calendar = ({ events, onDelete, onEdit }) => {
    const today = new Date();
    const [year, setYear] = useState(today.getFullYear());
    const [month, setMonth] = useState(today.getMonth() + 1);
    const [holidays, setHolidays] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        let ignore = false;

        const load = async () => {
            setLoading(true);
            setError(null);
            try {
                const response = await fetch(
                    `https://date.nager.at/api/v3/PublicHolidays/${year}/KR`
                );
                if (!response.ok) throw new Error("응답 실패");
                const data = await response.json();
                if (!ignore) setHolidays(data);
            } catch {
                if (!ignore) setError("공휴일을 불러오지 못했어요.");
            } finally {
                if (!ignore) setLoading(false);
            }
        };
        load();

        return () => {
            ignore = true;
        };
    }, [year]);

    const firstDay = new Date(year, month - 1, 1).getDay(); // 1일의 요일 (일요일 0)
    const lastDate = new Date(year, month, 0).getDate();   // 이번 달 마지막 날

    // [null, null, 1, 2, 3, ..., 31]
    const cells = [
        ...Array(firstDay).fill(null),
        ...Array.from({ length: lastDate }, (_, i) => i + 1),
    ];

    const handlePrev = () => {
        if (month === 1) {
            setYear(year - 1);
            setMonth(12);
        }
        else 
            setMonth(month - 1);
    }

    const handleNext = () => {
        if (month === 12) {
            setYear(year + 1);
            setMonth(1);
        }
        else 
            setMonth(month + 1);
    }

    return (
        <div>
            <button onClick={handlePrev}>{`<`}</button>
            {year}년 {month}월
            <button onClick={handleNext}>{`>`}</button>
            {loading && <p>불러오는 중...</p>}
            {error && <p>{error}</p>}
            <div className="calendar">
                {DAYS.map((day) => (
                    <div key={day}>{day}</div>
                ))}
                {cells.map((cell, index) => {
                    // 9 -> "09"로 만들어 "2026-12-09" 모양으로 맞추기
                    const dateText = `${year}-${String(month).padStart(2, "0")}-${String(cell).padStart(2, "0")}`;
                    const holiday = holidays.find((item) => item.date === dateText);
                    const dayEvents = events.filter((item) => item.date === dateText);

                    return (
                        <div key={index} className="cell">
                            {cell}
                            {holiday && <p>{holiday.localName}</p>}
                            {dayEvents.map((item) => {
                                const tag = TAGS.find((tagItem) => tagItem.name === item.tag);

                                return (
                                    <div key={item.id}>
                                        <p style={{ backgroundColor: tag?.color }}>{item.title}</p>
                                        <button onClick={() => onDelete(item.id)}>삭제</button>
                                        <button onClick={() => onEdit(item)}>수정</button>
                                    </div>
                                );
                            })}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

export default Calendar;