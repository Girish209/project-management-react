import {
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

const data = [
  {
    name: "Todo",
    value: 12,
  },
  {
    name: "In Progress",
    value: 18,
  },
  {
    name: "Review",
    value: 7,
  },
  {
    name: "Done",
    value: 45,
  },
];

const COLORS = ["#868e96", "#228be6", "#fab005", "#40c057"];

export default function TaskStatusChart() {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <PieChart>
        <Pie data={data} dataKey="value" nameKey="name" outerRadius={90} label>
          {data.map((_, index) => (
            <Cell key={index} fill={COLORS[index]} />
          ))}
        </Pie>

        <Tooltip />

        <Legend />
      </PieChart>
    </ResponsiveContainer>
  );
}
