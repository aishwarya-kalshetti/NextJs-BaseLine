import { topics } from "@/data/topics";
import CodeBlock from "@/components/CodeBlock";

type Props = { params: { topic: string; subtopic: string } };

export default async function SubTopicPage({ params }: Props) {
  const topic = topics.find((t) => t.id === params.topic);
  const sub = topic?.subTopics.find((s) => s.id === params.subtopic);

  if (!sub) {
    return (
      <div className="max-w-3xl mx-auto p-6">
        <h2 className="text-red-600">❌ Subtopic not found</h2>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">{sub.title}</h1>

      <section className="mb-6">
        <h2 className="text-lg font-semibold mb-2">📖 Theory</h2>
        <div className="bg-gray-50 p-3 rounded">{sub.theory}</div>
      </section>

      <section className="mb-6">
        <h2 className="text-lg font-semibold mb-2">💻 Code</h2>
        <CodeBlock code={sub.code} />
      </section>

      <section>
        <h2 className="text-lg font-semibold mb-2">⚡ Result</h2>
        <div className="p-3 border bg-white rounded">{sub.result}</div>
      </section>
    </div>
  );
}
