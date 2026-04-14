"use client";

import { useEffect, useState } from "react";
import Form from "./_components/Form";
import RandomCards from "./_components/RandomCards";

type Item = { id: number; text: string };

export default function Page() {
  const [data, setData] = useState<Item[]>([]);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/quiz`)
      .then(res => res.json())
      .then(setData);
  }, []);

  const addNewItem = (newItem: Item) => {
    setData(prev => [...prev, newItem]);
  };

  return (
    <div className="relative w-screen h-screen overflow-hidden">
      <RandomCards data={data} />

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
        <Form onNewItem={addNewItem} />
      </div>
    </div>
  );
}