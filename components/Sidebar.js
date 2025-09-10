"use client";
import Link from "next/link";
import { useState } from "react";

export default function Sidebar() {
  const [loops, setLoops] = useState([]);
  const [isOpen, setIsOpen] = useState(true);

  const addLoop = () => {
    const name = prompt("Enter loop name:");
    if (!name) return;
    const type = prompt("Enter loop type (chart/table):");
    if (!["chart", "table"].includes(type)) return;
    setLoops([...loops, { id: Date.now(), name, type }]);
  };

  return (
    <div className="w-64 bg-gray-800 text-white flex flex-col p-4">
      <h2 className="text-2xl font-bold mb-6">My Dashboard</h2>
      <ul className="space-y-2">
        <li>
          <Link href="/" className="block hover:text-blue-300">
            Dashboard
          </Link>
        </li>
        <li>
          <Link href="/tables" className="block hover:text-blue-300">
            Static Tables
          </Link>
        </li>
        <li>
          <Link href="/todos" className="block hover:text-blue-300">
            Todo List
          </Link>
        </li>
        <li>
          <Link href="/counter" className="block hover:text-blue-300">
            Counter
          </Link>
        </li>

        <li>
          <button
            className="w-full text-left font-semibold hover:text-blue-300"
            onClick={() => setIsOpen(!isOpen)}
          >
            Loops {isOpen ? "▾" : "▸"}
          </button>
          {isOpen && (
            <ul className="ml-4 mt-2 space-y-1">
              {loops.map((loop) => (
                <li key={loop.id}>
                  <Link
                    href={`/loop/${loop.id}?type=${loop.type}`}
                    className="block hover:text-blue-300"
                  >
                    {loop.name} ({loop.type})
                  </Link>
                </li>
              ))}
              <li>
                <button
                  onClick={addLoop}
                  className="text-green-400 hover:text-green-300 font-medium"
                >
                  + Create Loop
                </button>
              </li>
            </ul>
          )}
        </li>
      </ul>
    </div>
  );
}
