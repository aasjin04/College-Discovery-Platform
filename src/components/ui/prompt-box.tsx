"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function PromptBox() {
  const [prompt, setPrompt] = useState("");
  const [result, setResult] = useState("");

  const handleGenerate = () => {
    const fakeResponse = `
{
  "name": "Student Quiz App",
  "pages": ["Home", "Quiz", "Result"],
  "theme": "blue"
}
    `;

    setResult(fakeResponse);
  };

  return (
    <div className="w-full max-w-3xl mx-auto mt-20 space-y-6">
      <div className="flex gap-3">
        <input
          type="text"
          placeholder="Describe your app..."
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          className="flex-1 border rounded-lg px-4 py-3 outline-none"
        />

        <Button onClick={handleGenerate}>
          Generate
        </Button>
      </div>

      {result && (
        <div className="border rounded-xl p-4 bg-black text-green-400">
          <pre>{result}</pre>
        </div>
      )}
    </div>
  );
}