import React from "react";

type Props = {
  code: string;
};

export default function CodeBlock({ code }: Props) {
  return (
    <pre className="bg-black text-green-300 p-4 rounded overflow-x-auto whitespace-pre-wrap">
      <code>{code}</code>
    </pre>
  );
}
