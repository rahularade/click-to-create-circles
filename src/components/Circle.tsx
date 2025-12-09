interface Circle {
    x: number;
    y: number;
    i: number;
    color: string;
}

function Circle({ x, y, i, color }: Circle) {
    return (
        <div
            style={{
                width: "20vh",
                height: "20vh",
                backgroundColor: color,
                position: "absolute",
                top: y + "px",
                left: x + "px",
                borderRadius: "50%",
                zIndex: i,
                transform: "translate(-50%, -50%)",
            }}
        ></div>
    );
}

export default Circle;
