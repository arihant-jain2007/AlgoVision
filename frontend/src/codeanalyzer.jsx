
import { useState } from "react";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar
} from "recharts";

function CodeAnalyzer() {
  const [code, setCode] = useState("");
  const [result, setResult] = useState(null);
const complexityData = [
  { n: 10, constant: 1, logarithmic: 3, linear: 10, linearithmic: 33, quadratic: 100 },
  { n: 20, constant: 1, logarithmic: 4, linear: 20, linearithmic: 86, quadratic: 400 },
  { n: 30, constant: 1, logarithmic: 5, linear: 30, linearithmic: 147, quadratic: 900 },
  { n: 40, constant: 1, logarithmic: 5, linear: 40, linearithmic: 213, quadratic: 1600 },
  { n: 50, constant: 1, logarithmic: 6, linear: 50, linearithmic: 282, quadratic: 2500 }
];
const inputSizes = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];

const detectedComplexity = result?.timeComplexity || "";

const growthData = inputSizes.map((n) => {
  let operations = 0;

  if (detectedComplexity.includes("O(n²)")) {
    operations = n * n;
  } 
  else if (detectedComplexity.includes("O(n log n)")) {
    operations = n * Math.log2(n);
  } 
  else if (detectedComplexity.includes("O(log n)")) {
    operations = Math.log2(n);
  } 
  else if (detectedComplexity.includes("O(n)")) {
    operations = n;
  } 
  else if (detectedComplexity.includes("O(1)")) {
    operations = 1;
  }

  return {
    inputSize: n,
    operations: Number(operations.toFixed(2))
  };
});
<div className="analyzer-graph">
  <h3>Your Code: Complexity Growth</h3>

  <p>
    Estimated operations based on the complexity detected in your code.
  </p>

  <ResponsiveContainer width="100%" height={300}>
    <LineChart data={growthData}>
      <CartesianGrid strokeDasharray="3 3" />

      <XAxis
        dataKey="inputSize"
        label={{
          value: "Input Size (n)",
          position: "insideBottom",
          offset: -5
        }}
      />

      <YAxis
        label={{
          value: "Estimated Operations",
          angle: -90,
          position: "insideLeft"
        }}
      />

      <Tooltip />
      <Legend />

      <Line
        type="monotone"
        dataKey="operations"
        name="Estimated Operations"
        stroke="#6366f1"
        strokeWidth={3}
        dot={{ r: 4 }}
      />
    </LineChart>
  </ResponsiveContainer>

  <p className="analyzer-note">
    These are illustrative operation estimates, not actual execution measurements.
  </p>
</div>
  function analyzeCode() {
    if (code.trim() === "") {
      setResult({ error: "Please paste your C++ code first." });
      return;
    }

    const cleanCode = code.replace(/\/\/.*|\/\*[\s\S]*?\*\//g, "");

    const loopMatches = cleanCode.match(/\b(for|while)\s*\(/g) || [];
    const loopCount = loopMatches.length;

    const hasNestedLoops =
      loopCount >= 2 &&
      /for\s*\([^)]*\)[\s\S]*for\s*\(/.test(cleanCode);

    const hasSort = /\.sort\s*\(|\bsort\s*\(/.test(cleanCode);
    const hasBinarySearch = /binary_search|lower_bound|upper_bound/.test(cleanCode);
    const hasRecursion = /return\s+\w+\s*\(/.test(cleanCode);
    const hasBreak = /\bbreak\b/.test(cleanCode);

    let timeComplexity = "O(1)";
    let explanation = "No recognizable loops were found.";

    if (hasBinarySearch) {
      timeComplexity = "O(log n)";
      explanation = "Binary search-related functions were detected.";
    } else if (hasSort) {
      timeComplexity = "O(n log n)";
      explanation = "A sorting function was detected.";
    } else if (hasNestedLoops) {
      timeComplexity = "O(n²) (estimated)";
      explanation = "Multiple loops appear to be nested.";
    } else if (loopCount > 0) {
      timeComplexity = "O(n) (estimated)";
      explanation = "A loop was detected.";
    }

    if (hasRecursion && !hasNestedLoops && !hasBinarySearch) {
      timeComplexity = "Depends on recursion";
      explanation += " Recursive calls were also detected.";
    }

    const hasDynamicStructure =
      /\b(vector|array|string|map|unordered_map|set|unordered_set|stack|queue|deque|list)\s*</.test(cleanCode) ||
      /\b(string)\s+\w+/.test(cleanCode);

    const hasArray = /\b(int|long|char|double|float)\s+\w+\s*\[/.test(cleanCode);

    let spaceComplexity = "O(1)";
    let spaceExplanation = "No recognizable additional data structures were found.";

    if (hasDynamicStructure || hasArray) {
      spaceComplexity = "O(n) (estimated)";
      spaceExplanation = "An array, string, or dynamic data structure was detected.";
    }

    if (hasRecursion) {
      spaceComplexity = "At least O(1) per recursive call";
      spaceExplanation += " Recursive call-stack memory may also be required.";
    }

    const suggestions = [];

    if (hasNestedLoops) {
      suggestions.push("Check whether nested loops can be replaced with hashing, sorting, or two pointers.");
    }

    if (loopCount > 0) {
      suggestions.push("Check whether repeated calculations inside loops can be moved outside.");
    }

    if (hasSort) {
      suggestions.push("Check whether sorting is necessary or whether a linear-time approach is possible.");
    }

    if (hasRecursion) {
      suggestions.push("Check whether memoization or an iterative approach can reduce repeated work or stack usage.");
    }

    if (hasDynamicStructure) {
      suggestions.push("Avoid unnecessary copies of large vectors, strings, or containers.");
    }

    if (hasBreak) {
      suggestions.push("Check whether early termination with break is correctly used.");
    }

    if (suggestions.length === 0) {
      suggestions.push("Your code appears simple. Check input-dependent operations and function calls for hidden complexity.");
    }

    setResult({
      timeComplexity,
      explanation,
      spaceComplexity,
      spaceExplanation,
      suggestions,
      loopCount
    });
  }

  return (
    <div className="analyzer-page">
      <h1>Code Analyzer</h1>

      <p className="analyzer-subtitle">
        Analyze your code and discover possible improvements.
      </p>

      <div className="analyzer-editor">
        <div className="editor-heading">
          <h3>C++ Code Editor</h3>
          <span>Paste your code below</span>
        </div>

        <textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Paste your C++ code here..."
          spellCheck="false"
        />

        <button onClick={analyzeCode}>
          Analyze Code
        </button>
      </div>

      {result && (
        <div className="analyzer-results">
          {result.error ? (
            <p className="analyzer-error">{result.error}</p>
          ) : (
            <>
              <h2>Analysis Results</h2>

              <div className="complexity-cards">
                <div className="complexity-card">
                  <h3>Time Complexity</h3>
                  <strong>{result.timeComplexity}</strong>
                  <p>{result.explanation}</p>
                </div>

                <div className="complexity-card">
                  <h3>Space Complexity</h3>
                  <strong>{result.spaceComplexity}</strong>
                  <p>{result.spaceExplanation}</p>
                </div>

                <div className="complexity-card">
                  <h3>Loops Detected</h3>
                  <strong>{result.loopCount}</strong>
                  <p>Recognized for and while loops.</p>
                </div>
              </div>
            <div className="analyzer-graph">
  <h3>Time Complexity Growth Comparison</h3>

  <p>
    Compare how different algorithms grow as input size increases.
  </p>

  <ResponsiveContainer width="100%" height={350}>
    <LineChart data={complexityData}>
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="n" label={{ value: "Input Size (n)", position: "insideBottom", offset: -5 }} />
      <YAxis label={{ value: "Operations", angle: -90, position: "insideLeft" }} />
      <Tooltip />
      <Legend />

      <Line type="monotone" dataKey="constant" name="O(1)" stroke="#16a34a" strokeWidth={2} />
      <Line type="monotone" dataKey="logarithmic" name="O(log n)" stroke="#0ea5e9" strokeWidth={2} />
      <Line type="monotone" dataKey="linear" name="O(n)" stroke="#eab308" strokeWidth={2} />
      <Line type="monotone" dataKey="linearithmic" name="O(n log n)" stroke="#8b5cf6" strokeWidth={2} />
      <Line type="monotone" dataKey="quadratic" name="O(n²)" stroke="#ef4444" strokeWidth={2} />
    </LineChart>
  </ResponsiveContainer>
</div>
              <div className="optimization-panel">
                <h3>Optimization Suggestions</h3>

                <ul>
                  {result.suggestions.map((suggestion, index) => (
                    <li key={index}>{suggestion}</li>
                  ))}
                </ul>
              </div>

              <p className="analyzer-disclaimer">
                Note: This is a preliminary pattern-based estimate, not a
                complete compiler-level complexity analysis. Actual complexity
                depends on input size, loop conditions, function calls,
                recursion and data structures.
              </p>
            </>
          )}
        </div>
      )}
    </div>
  );
}

export default CodeAnalyzer;
