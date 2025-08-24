"use client";

import { useState } from "react";
import { create, all } from "mathjs";
import { BlockMath } from "react-katex";

const math = create(all);

export default function Home() {
  const [input, setInput] = useState("");
  const [variable, setVariable] = useState("x");
  const [latex, setLatex] = useState("");

  const handleDerive = () => {
    try {
      const expr = math.parse(input);
      const derivative = math.derivative(expr, variable);
      setLatex(derivative.toTex({ parenthesis: "keep", implicit: "show" }));
    } catch {
      setLatex("Error: Invalid Expression");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#667eea] to-[#764ba2] p-4">
      <div className="bg-white/20 backdrop-blur-[30px] rounded-3xl p-8 shadow-2xl w-full max-w-md flex flex-col gap-4">
        <h1 className="text-3xl font-extrabold mb-6 text-white text-center drop-shadow-lg">
          Equation Deriver & LaTeX Generator
        </h1>

        <input
          type="text"
          placeholder="Enter function, e.g., sin(x)^2 + x^3"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="p-4 rounded-xl border border-white/30 bg-white/10 placeholder-white text-white focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
        />

        <input
          type="text"
          placeholder="Variable (default x)"
          value={variable}
          onChange={(e) => setVariable(e.target.value)}
          className="p-3 rounded-xl border border-white/30 bg-white/10 placeholder-white text-white focus:outline-none focus:ring-2 focus:ring-purple-400 transition w-32"
        />

        <button
          onClick={handleDerive}
          className="bg-purple-600 hover:bg-purple-700 transition text-white font-semibold py-3 rounded-xl shadow-lg active:scale-95"
        >
          Derive
        </button>

        <div className="bg-white/20 backdrop-blur-[20px] p-4 rounded-2xl mt-4 min-h-[80px] flex items-center justify-center">
          {latex ? (
            <BlockMath math={latex} />
          ) : (
            <p className="text-white/80 text-center">Your derivative will appear here</p>
          )}
        </div>
      </div>
    </div>
  );
}
