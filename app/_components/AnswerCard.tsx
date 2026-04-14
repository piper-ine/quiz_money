"use client";

type AnswerCardProps = {
    text: string;
    id: number;
};

export default function AnswerCard({ text, id }: AnswerCardProps) {
    return (
        <div
            key={id}
            className="
                group
                relative
                p-5
                rounded-2xl
                backdrop-blur-md
                bg-white/10
                border border-white/20
                shadow-lg
                transition-all duration-300
                hover:bg-white/20
                hover:scale-[1.02]
                hover:shadow-xl
                cursor-pointer
            "
        >
            {/* subtle glow */}
            <div className="
                absolute inset-0 rounded-2xl
                opacity-0 group-hover:opacity-100
                transition duration-300
                bg-gradient-to-br from-white/20 to-transparent
                pointer-events-none
            "/>

            <p className="text-white/90 text-sm leading-relaxed">
                {text}
            </p>
        </div>
    );
}