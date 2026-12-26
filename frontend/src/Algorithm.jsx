
import { useEffect, useState } from "react";

function generateSteps(input, algorithm, target) {
  let arr = [...input];

  let steps = [{
    arr: [...arr],
    comparing: [],
    sorted: [],
    found: [],
    message: "Starting algorithm..."
  }];

  let sorted = [];

  // BUBBLE SORT
  if (algorithm === "Bubble Sort") {
    for (let i = 0; i < arr.length - 1; i++) {
      for (let j = 0; j < arr.length - i - 1; j++) {
        steps.push({
          arr: [...arr],
          comparing: [j, j + 1],
          sorted: [...sorted],
          found: [],
          message: `Comparing ${arr[j]} and ${arr[j + 1]}`
        });

        if (arr[j] > arr[j + 1]) {
          [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];

          steps.push({
            arr: [...arr],
            comparing: [j, j + 1],
            sorted: [...sorted],
            found: [],
            message: "Elements swapped!"
          });
        }
      }

      sorted.push(arr.length - i - 1);
    }
  }

  // SELECTION SORT
  else if (algorithm === "Selection Sort") {
    for (let i = 0; i < arr.length - 1; i++) {
      let min = i;

      for (let j = i + 1; j < arr.length; j++) {
        steps.push({
          arr: [...arr],
          comparing: [min, j],
          sorted: [...sorted],
          found: [],
          message: `Comparing ${arr[min]} and ${arr[j]}`
        });

        if (arr[j] < arr[min]) {
          min = j;
        }
      }

      if (min !== i) {
        [arr[i], arr[min]] = [arr[min], arr[i]];
      }

      sorted.push(i);

      steps.push({
        arr: [...arr],
        comparing: [],
        sorted: [...sorted],
        found: [],
        message: "Minimum element placed in its correct position."
      });
    }
  }

  // INSERTION SORT
  else if (algorithm === "Insertion Sort") {
    for (let i = 1; i < arr.length; i++) {
      let key = arr[i];
      let j = i - 1;

      steps.push({
        arr: [...arr],
        comparing: [i],
        sorted: Array.from({ length: i }, (_, k) => k),
        found: [],
        message: `Selecting ${key} as the key element.`
      });

      while (j >= 0 && arr[j] > key) {
        steps.push({
          arr: [...arr],
          comparing: [j, i],
          sorted: Array.from({ length: i }, (_, k) => k),
          found: [],
          message: `Comparing ${arr[j]} with key ${key}.`
        });

        arr[j + 1] = arr[j];

        steps.push({
          arr: [...arr],
          comparing: [j, j + 1],
          sorted: Array.from({ length: i }, (_, k) => k),
          found: [],
          message: `Shifting ${arr[j]} one position to the right.`
        });

        j--;
      }

      arr[j + 1] = key;

      steps.push({
        arr: [...arr],
        comparing: [],
        sorted: Array.from({ length: i + 1 }, (_, k) => k),
        found: [],
        message: `Placed ${key} at index ${j + 1}. The sorted portion is now expanded.`
      });
    }
  }

  // LINEAR SEARCH
  else if (algorithm === "Linear Search") {
    let found = false;

    for (let i = 0; i < arr.length; i++) {
      steps.push({
        arr: [...arr],
        comparing: [i],
        sorted: [],
        found: [],
        message: `Checking index ${i}: ${arr[i]}`
      });

      if (arr[i] === target) {
        found = true;

        steps.push({
          arr: [...arr],
          comparing: [],
          sorted: [],
          found: [i],
          message: `Target ${target} found at index ${i}!`
        });

        break;
      }
    }

    if (!found) {
      steps.push({
        arr: [...arr],
        comparing: [],
        sorted: [],
        found: [],
        message: `Target ${target} not found in the array.`
      });
    }
  }

  // BINARY SEARCH
  else if (algorithm === "Binary Search") {
    let low = 0;
    let high = arr.length - 1;
    let found = false;

    while (low <= high) {
      let mid = Math.floor((low + high) / 2);

      steps.push({
        arr: [...arr],
        comparing: [mid],
        sorted: [],
        found: [],
        message: `Checking middle index ${mid}: ${arr[mid]}`
      });

      if (arr[mid] === target) {
        found = true;

        steps.push({
          arr: [...arr],
          comparing: [],
          sorted: [],
          found: [mid],
          message: `Target ${target} found at index ${mid}!`
        });

        break;
      }

      if (arr[mid] < target) {
        low = mid + 1;

        steps.push({
          arr: [...arr],
          comparing: [],
          sorted: [],
          found: [],
          message: "Target is larger. Searching the right half."
        });
      } else {
        high = mid - 1;

        steps.push({
          arr: [...arr],
          comparing: [],
          sorted: [],
          found: [],
          message: "Target is smaller. Searching the left half."
        });
      }
    }

    if (!found) {
      steps.push({
        arr: [...arr],
        comparing: [],
        sorted: [],
        found: [],
        message: `Target ${target} not found in the array.`
      });
    }
  }

  // Final sorting step
  if (
  algorithm === "Bubble Sort" ||
  algorithm === "Selection Sort" ||
  algorithm === "Insertion Sort"
)  {
    steps.push({
      arr: [...arr],
      comparing: [],
      sorted: arr.map((_, index) => index),
      found: [],
      message: "Sorting completed successfully!"
    });
  }

  return steps;
}

function Algorithm() {
  const [algorithm, setAlgorithm] = useState("Bubble Sort");
  const [input, setInput] = useState("45, 20, 60, 10, 35, 80");
  const [target, setTarget] = useState("35");
  const [steps, setSteps] = useState([]);
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(700);

  const isSearching =
    algorithm === "Linear Search" ||
    algorithm === "Binary Search";

  const createVisualization = () => {
    let numbers = input.split(",").map(Number);

    if (
      numbers.length < 2 ||
      numbers.length > 20 ||
      numbers.some(n => !Number.isFinite(n) || !Number.isInteger(n) || n < 1 || n > 100)
    ) {
      alert("Enter 2–20 whole numbers between 1 and 100.");
      return;
    }

    let searchTarget = Number(target);

    if (isSearching && (!target.trim() || !Number.isFinite(searchTarget))) {
      alert("Enter a valid target number.");
      return;
    }

    if (
      algorithm === "Binary Search" &&
      numbers.some((n, i) => i > 0 && n < numbers[i - 1])
    ) {
      alert("Binary Search requires an ascending sorted array.");
      return;
    }

    setPlaying(false);
    setSteps(generateSteps(numbers, algorithm, searchTarget));
    setCurrent(0);
  };

  useEffect(() => {
    if (!playing || steps.length === 0) return;

    const timer = setInterval(() => {
      setCurrent(previous => {
        if (previous >= steps.length - 1) {
          setPlaying(false);
          return previous;
        }

        return previous + 1;
      });
    }, speed);

    return () => clearInterval(timer);
  }, [playing, speed, steps]);

  const reset = () => {
    setPlaying(false);
    setCurrent(0);
  };

  const step = steps[current];

  let timeComplexity = "O(n²)";
  let spaceComplexity = "O(1)";

  if (algorithm === "Linear Search") {
    timeComplexity = "O(n)";
  } else if (algorithm === "Binary Search") {
    timeComplexity = "O(log n)";
  }

  return (
    <div className="algorithm-page">

      <div className="algorithm-heading">
        <h2>Algorithm Visualizer</h2>
        <p>Watch algorithms execute step by step.</p>
      </div>

      <div className="algorithm-controls">

        <div>
          <label>Select Algorithm</label>
          <select
            value={algorithm}
            onChange={e => {
              setAlgorithm(e.target.value);
              setPlaying(false);
              setSteps([]);
              setCurrent(0);
            }}
          >
            <optgroup label="Sorting">
  <option>Bubble Sort</option>
  <option>Selection Sort</option>
  <option>Insertion Sort</option>
</optgroup>

            <optgroup label="Searching">
              <option>Linear Search</option>
              <option>Binary Search</option>
            </optgroup>
          </select>
        </div>

        <div>
          <label>Enter Array</label>
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder="10, 20, 30, 40"
          />
        </div>

        {isSearching && (
          <div>
            <label>Target Value</label>
            <input
              type="number"
              value={target}
              onChange={e => setTarget(e.target.value)}
              placeholder="Enter target"
            />
          </div>
        )}

        <button className="generate-btn" onClick={createVisualization}>
          Generate Visualization
        </button>

      </div>

      <div className="visualization-box">

        <div className="visualization-title">
          <h3>{algorithm}</h3>
          <span>LIVE VISUALIZATION</span>
        </div>

        <div className="bars-container">

          {step?.arr.map((value, index) => {
            let barClass = "bar";

            if (step.found.includes(index)) {
              barClass += " found";
            } else if (step.sorted.includes(index)) {
              barClass += " sorted";
            } else if (step.comparing.includes(index)) {
              barClass += " comparing";
            }

            return (
              <div className="bar-wrapper" key={index}>
                <span className="bar-value">{value}</span>

                <div
                  className={barClass}
                  style={{ height: `${value * 3}px` }}
                />

                <span className="bar-index">{index}</span>
              </div>
            );
          })}

        </div>

        <div className="step-message">
          {step?.message || "Generate an array to begin visualization."}
        </div>

        <div className="visualization-buttons">

          <button
            onClick={() => setPlaying(!playing)}
            disabled={
              steps.length === 0 ||
              current === steps.length - 1
            }
          >
            {playing ? "Pause" : "Play"}
          </button>

          <button
            onClick={() => {
              setPlaying(false);
              setCurrent(previous =>
                Math.min(previous + 1, steps.length - 1)
              );
            }}
            disabled={
              steps.length === 0 ||
              current === steps.length - 1
            }
          >
            Next Step →
          </button>

          <button onClick={reset} disabled={steps.length === 0}>
            Reset
          </button>

          <div className="speed-control">
            <label>Speed</label>
            <select
              value={speed}
              onChange={e => setSpeed(Number(e.target.value))}
            >
              <option value={1200}>Slow</option>
              <option value={700}>Normal</option>
              <option value={250}>Fast</option>
            </select>
          </div>

        </div>
      </div>

      <div className="complexity-grid">

        <div>
          <h4>Time Complexity</h4>
          <p>{timeComplexity}</p>
        </div>

        <div>
          <h4>Auxiliary Space</h4>
          <p>{spaceComplexity}</p>
        </div>

        <div>
          <h4>Current Step</h4>
          <p>
            {steps.length
              ? `${current + 1} / ${steps.length}`
              : "Not started"}
          </p>
        </div>

      </div>

      <div className="legend">
        <span><i className="legend-blue"></i> Comparing</span>
        <span><i className="legend-green"></i> Sorted</span>
        <span><i className="legend-purple"></i> Unprocessed</span>
        <span><i className="legend-found"></i> Target Found</span>
      </div>

    </div>
  );
}

export default Algorithm;
