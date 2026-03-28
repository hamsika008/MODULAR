import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer
} from "recharts";

function ChartDemo() {
  const data = [
    { name: "John", marks: 85 },
    { name: "Emma", marks: 92 },
    { name: "Alex", marks: 76 },
    { name: "Sophia", marks: 89 }
  ];

  return (
    <div className="card">
      <h2 className="card-title">Marks Analytics</h2>

      <ResponsiveContainer width="100%" height={350}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="4 4" stroke="#e2e8f0" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="marks" fill="#4f46e5" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default ChartDemo;