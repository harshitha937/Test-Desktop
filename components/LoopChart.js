"use client";
import { useSearchParams, useParams } from "next/navigation";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";

export default function LoopChart() {
  const params = useParams();
  const search = useSearchParams();
  const id = params.id;
  const type = search.get("type");

  const data = [
    { name: "Step 1", value: Math.floor(Math.random() * 100) },
    { name: "Step 2", value: Math.floor(Math.random() * 100) },
    { name: "Step 3", value: Math.floor(Math.random() * 100) },
  ];

  if (type === "table") {
    return (
      <div className="bg-black p-6 rounded-xl shadow-md">
        <h1 className="text-xl font-bold mb-4 ">Loop {id} - Table</h1>
        <table className="table-auto w-full border-collapse border border-gray-300">
          <thead>
            <tr className="bg-gray-100 text-black">
              <th className="border p-2">Step</th>
              <th className="border p-2">Value</th>
            </tr>
          </thead>
          <tbody>
            {data.map((d, idx) => (
              <tr key={idx}>
                <td className="border p-2">{d.name}</td>
                <td className="border p-2">{d.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  return (
    <div className="bg-black p-6 rounded-xl shadow-md">
      <h1 className="text-xl font-bold mb-4">Loop {id} - Chart</h1>
      <BarChart width={500} height={300} data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="value" fill="#3b82f6" />
      </BarChart>
    </div>
  );
}
