import { useState, type MouseEvent } from "react";
import "./App.css";
import Circle from "./components/Circle";

interface CircleState {
    x: number;
    y: number;
    color: string;
}

function App() {
    const colors = [
        "#cdb4db",
        "#e9edc9",
        "#ffc8dd",
        "#fefae0",
        "#bde0fe",
        "#ffafcc",
        "#a2d2ff",
        "#ccd5ae",
        "#faedcd",
        "#d4a373",
    ];
    const [circles, setCircles] = useState<CircleState[]>([]);
    const handleClick = (e: MouseEvent<HTMLDivElement>) => {
        setCircles((c) => [
            ...c,
            {
                x: e.clientX,
                y: e.clientY,
                color: colors[Math.floor(Math.random() * 10)],
            },
        ]);
    };

    return (
        <div
            style={{
                width: "100dvw",
                height: "100dvh",
                overflow: "hidden",
                margin: 0,
                padding: 0,
                position: "relative",
            }}
            onClick={handleClick}
        >
            {circles.map((c, i) => (
                <Circle x={c.x} y={c.y} i={i} color={c.color} />
            ))}
        </div>
    );
}

export default App;
