"use client";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchDashboardData } from "../store/dataSlice";

export default function StaticTables() {
  const dispatch = useDispatch();
  const { todos, loading, error } = useSelector((state) => state.data);

  useEffect(() => {
    dispatch(fetchDashboardData());
  }, [dispatch]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p className="text-red-500">Error: {error}</p>;

  return (
    <div className="bg-black p-6 rounded-xl shadow-md">
      <h1 className="text-xl font-bold mb-4">Static Tables</h1>
      <table className="table-auto w-full border-collapse border border-gray-300">
        <thead>
          <tr className="bg-emerald-300">
            <th className="border p-2">ID</th>
            <th className="border p-2">Task</th>
            <th className="border p-2">Status</th>
          </tr>
        </thead>
        <tbody>
          {todos.map((t) => (
            <tr key={t.id} className="text-center">
              <td className="border p-2">{t.id}</td>
              <td className="border p-2">{t.title}</td>
              <td className="border p-2">{t.completed ? "✅" : "❌"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
