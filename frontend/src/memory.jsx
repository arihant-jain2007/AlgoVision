
import { useState } from "react";

function Memory() {
  const [structure, setStructure] = useState("Array");
  const [values, setValues] = useState([10, 20, 30, 40]);
  const [value, setValue] = useState("");
  const [index, setIndex] = useState("");
  const [message, setMessage] = useState("Select an operation to begin.");

  const operations = {
    Array: ["Insert", "Delete", "Update", "Access"],
    Stack: ["Push", "Pop", "Peek"],
    Queue: ["Enqueue", "Dequeue", "Front"],
    "Linked List": ["Append", "Insert", "Delete", "Search"]
  };

  const [operation, setOperation] = useState("Insert");

  function changeStructure(e) {
    const selected = e.target.value;
    setStructure(selected);
    setValues([10, 20, 30, 40]);
    setOperation(operations[selected][0]);
    setValue("");
    setIndex("");
    setMessage(`${selected} selected. Ready for operations.`);
  }

  function performOperation() {
    const updated = [...values];
    const num = Number(value);
    const idx = Number(index);

    if (["Insert", "Update", "Push", "Enqueue", "Append"].includes(operation)) {
      if (value.trim() === "" || !Number.isFinite(num)) {
        setMessage("Please enter a valid number.");
        return;
      }
    }

    if (operation === "Insert") {
      if (index.trim() === "" || !Number.isInteger(idx) || idx < 0 || idx > updated.length) {
        setMessage("Enter a valid index between 0 and " + updated.length + ".");
        return;
      }
      updated.splice(idx, 0, num);
      setValues(updated);
      setMessage(`${num} inserted at index ${idx}.`);
    }

    else if (operation === "Delete") {
      if (index.trim() === "" || !Number.isInteger(idx) || idx < 0 || idx >= updated.length) {
        setMessage("Enter a valid index to delete.");
        return;
      }
      const removed = updated.splice(idx, 1);
      setValues(updated);
      setMessage(`${removed[0]} deleted from index ${idx}.`);
    }

    else if (operation === "Update") {
      if (index.trim() === "" || !Number.isInteger(idx) || idx < 0 || idx >= updated.length) {
        setMessage("Enter a valid index to update.");
        return;
      }
      updated[idx] = num;
      setValues(updated);
      setMessage(`Index ${idx} updated with ${num}.`);
    }

    else if (operation === "Access") {
      if (index.trim() === "" || !Number.isInteger(idx) || idx < 0 || idx >= updated.length) {
        setMessage("Enter a valid index to access.");
        return;
      }
      setMessage(`Value at index ${idx} is ${updated[idx]}.`);
    }

    else if (operation === "Push" || operation === "Enqueue" || operation === "Append") {
      updated.push(num);
      setValues(updated);
      setMessage(`${num} added successfully.`);
    }

    else if (operation === "Pop") {
      if (updated.length === 0) {
        setMessage("Stack is empty. Cannot pop.");
        return;
      }
      const removed = updated.pop();
      setValues(updated);
      setMessage(`${removed} popped from the stack.`);
    }

    else if (operation === "Peek") {
      setMessage(updated.length === 0 ? "Stack is empty." : `Top element is ${updated[updated.length - 1]}.`);
    }

    else if (operation === "Dequeue") {
      if (updated.length === 0) {
        setMessage("Queue is empty. Cannot dequeue.");
        return;
      }
      const removed = updated.shift();
      setValues(updated);
      setMessage(`${removed} removed from the front of the queue.`);
    }

    else if (operation === "Front") {
      setMessage(updated.length === 0 ? "Queue is empty." : `Front element is ${updated[0]}.`);
    }

    else if (operation === "Search") {
      if (value.trim() === "" || !Number.isFinite(num)) {
        setMessage("Enter a valid number to search.");
        return;
      }
      const foundIndex = updated.indexOf(num);
      setMessage(foundIndex === -1 ? `${num} not found in the linked list.` : `${num} found at position ${foundIndex}.`);
    }
  }

  const needsValue = ["Insert", "Update", "Push", "Enqueue", "Append", "Search"].includes(operation);
  const needsIndex = ["Insert", "Delete", "Update", "Access"].includes(operation);

  return (
    <div className="memory-page">
      <h1>Memory Visualizer</h1>
      <p className="memory-subtitle">
        Understand how data structures store and manage data.
      </p>

      <div className="memory-controls">
        <label>
          Select Data Structure
          <select value={structure} onChange={changeStructure}>
            <option>Array</option>
            <option>Stack</option>
            <option>Queue</option>
            <option>Linked List</option>
          </select>
        </label>

        <label>
          Select Operation
          <select value={operation} onChange={(e) => setOperation(e.target.value)}>
            {operations[structure].map((op) => (
              <option key={op}>{op}</option>
            ))}
          </select>
        </label>

        {needsValue && (
          <label>
            Enter Value
            <input
              type="number"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="Enter value"
            />
          </label>
        )}

        {needsIndex && (
          <label>
            Enter Index
            <input
              type="number"
              min="0"
              value={index}
              onChange={(e) => setIndex(e.target.value)}
              placeholder="Enter index"
            />
          </label>
        )}

        <button onClick={performOperation}>Perform Operation</button>
      </div>

      <div className="memory-message">
        <strong>Operation Status:</strong> {message}
      </div>

      <div className="memory-visual">
        <h2>{structure} Visualization</h2>

        {values.length === 0 ? (
          <p className="memory-empty">No elements present.</p>
        ) : (
          <div className={`memory-items ${structure === "Stack" ? "stack-items" : ""}`}>
            {values.map((item, i) => (
              <div className="memory-element" key={i}>
                {structure === "Linked List" && (
  <div className="linked-node">
    <div className="linked-data">
      <small>DATA</small>
      <strong>{item}</strong>
    </div>

    <div className="linked-next">
      <small>NEXT</small>
      <strong>{i === values.length - 1 ? "NULL" : "→"}</strong>
    </div>
  </div>
)}

{structure !== "Linked List" && (
  <div className="memory-block">{item}</div>
)}

                {structure !== "Linked List" && (
                  <small>Index: {i}</small>
                )}

                <small>Address: 0x{(4096 + i * 4).toString(16).toUpperCase()}</small>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="memory-info">
        <h3>How it works</h3>
        {structure === "Array" && <p>Array elements are stored in consecutive memory locations. Each element can be accessed using its index.</p>}
        {structure === "Stack" && <p>Stack follows LIFO (Last In, First Out). The last inserted element is removed first.</p>}
        {structure === "Queue" && <p>Queue follows FIFO (First In, First Out). The first inserted element is removed first.</p>}
        {structure === "Linked List" && <p>Each linked-list node stores data and a link to the next node. Nodes do not need to occupy consecutive memory locations.</p>}
        <p className="memory-note">
          Note: The displayed memory addresses are illustrative, not actual RAM addresses.
        </p>
      </div>
    </div>
  );
}

export default Memory;
