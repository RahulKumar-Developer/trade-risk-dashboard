import { PieChart, Pie, Tooltip, Cell, ResponsiveContainer } from "recharts";

const RiskPieChart = ({ data }) => {
  const COLORS = ["#ef4444", "#f59e0b", "#22c55e"];
  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie
          data={data}
          dataKey="occurences"
          nameKey="riskLevel"
          outerRadius="90%"
        >
          {data.map((_, index) => (
            <Cell key={index} fill={COLORS[index]} />
          ))}
        </Pie>

        <Tooltip />
      </PieChart>
    </ResponsiveContainer>
  );
};

export default RiskPieChart;
