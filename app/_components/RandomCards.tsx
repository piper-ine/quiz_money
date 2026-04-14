"use client";
import { useMemo } from "react";
import AnswerCard from "./AnswerCard";

type Item = { id: number; text: string };
export default function RandomCards({ data = [] }: { data?: Item[] }) {

    const positions = useMemo(() => {
        return data.map(() => {
            let top = 0;
            let left = 0;
            let rotation = 0;

            const min = 10;
            const max = 90;
            const forbiddenMin = 35;
            const forbiddenMax = 65;

            do {
                top = min + Math.random() * (max - min);
                left = min + Math.random() * (max - min);
            } while (
                left > forbiddenMin &&
                left < forbiddenMax &&
                top > forbiddenMin &&
                top < forbiddenMax
            );

            rotation = -15 + Math.random() * 30; // -15 to 15 degrees

            return { top, left, rotation };
        });
    }, [data]);
    return (
        <>
            {data.map((item, i) => (
                <div
                    key={item.id}
                    className="absolute"
                    style={{
                        top: `${positions[i]?.top ?? 50}%`,
                        left: `${positions[i]?.left ?? 50}%`,
                        transform: `translate(-50%, -50%) rotate(${positions[i]?.rotation ?? 0}deg)`,
                    }}
                >
                    <AnswerCard id={item.id} text={item.text} />
                </div>
            ))}
        </>
    );
}