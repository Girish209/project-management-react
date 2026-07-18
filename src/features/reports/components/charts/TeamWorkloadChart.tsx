import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const data = [
  {
    team: "Backend",
    tasks: 42,
  },
  {
    team: "Frontend",
    tasks: 35,
  },
  {
    team: "QA",
    tasks: 26,
  },
  {
    team: "DevOps",
    tasks: 18,
  },
];

export default function TeamWorkloadChart() {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <BarChart
        data={data}
        layout="vertical"
        margin={{
          top: 5,
          right: 20,
          left: 20,
          bottom: 5,
        }}
      >
        <CartesianGrid strokeDasharray="3 3" />

        <XAxis type="number" />

        <YAxis dataKey="team" type="category" />

        <Tooltip />

        <Bar dataKey="tasks" radius={[0, 6, 6, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
