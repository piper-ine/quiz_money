import Form from "./_components/Form";
import AnswerCard from "./_components/AnswerCard";
export default async function page() {
  const response = await fetch(process.env.NEXT_PUBLIC_API_URL + "/quiz", {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });
  const data = await response.json();
  console.log("Fetched data:", data);
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <Form />
    </div>
  )
}
