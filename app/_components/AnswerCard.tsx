"use client";

type AnswerCardProps = {
    text: string;
    id: number;
};

export default function AnswerCard({ text, id }: AnswerCardProps) {

    return (
        <div
            key={id}
            className="absolute w-max-content h-20 bg-green-800 flex items-center justify-center p-4 opacity-10"
        >
            <p>{text}</p>
        </div>
    );
}
