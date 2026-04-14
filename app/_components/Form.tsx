import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Form({ onNewItem }: { onNewItem: (item: { id: number; text: string }) => void }) {
  const [value, setValue] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isPending, setIsPending] = useState(false);
  const router = useRouter();

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    const text = value.trim();
    if (!text) {
      setError("Пожалуйста, введите текст.");
      return;
    }

    setIsPending(true);
    const response = await fetch("/api/quiz", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    });

    if (!response.ok) {
      const payload = await response.json();
      setError(payload?.error || "Ошибка при добавлении данных.");
      setIsPending(false);
      return;
    }

    const newItem = await response.json();
    onNewItem(newItem);
    setValue("");
    setIsPending(false);
  };

  return (
    <div className="flex items-center justify-center px-4 py-10 w-full">
      <form
        onSubmit={handleSubmit}
        className="
          w-full max-w-lg
          p-6 sm:p-8
          rounded-2xl
          bg-white/10
          backdrop-blur-xl
          border border-white/10
          shadow-xl
          transition-all duration-500
          hover:scale-[1.01]
        "
      >
        <h1 className="text-lg sm:text-xl font-semibold text-center mb-5 leading-snug">
          Что бы вы сделали,
          <br />
          если бы у вас был
          <span className="block mt-1 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
            100 000 000 ₸ ?
          </span>
        </h1>

        <textarea
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Напиши честно..."
          rows={6}
          className="
            w-full
            p-3
            rounded-xl
            bg-black/40
            border border-white/10
            text-white
            placeholder-white/40
            outline-none

            transition-all duration-300
            focus:border-purple-400
            focus:ring-2 focus:ring-purple-500/30
            focus:scale-[1.01]
          "
        />

        <div className="h-6 mt-3">
          {error && <p className="text-sm text-red-300">{error}</p>}
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="
            mt-4
            w-full
            py-3
            rounded-xl
            font-medium

            bg-gradient-to-r from-purple-500 to-pink-500
            text-white

            transition-all duration-300
            hover:scale-[1.02]
            hover:shadow-lg hover:shadow-purple-500/20
            active:scale-[0.98]
            disabled:cursor-not-allowed disabled:opacity-60
          "
        >
          {isPending ? "Сохраняем..." : "Отправить"}
        </button>
      </form>
    </div>
  );
}
