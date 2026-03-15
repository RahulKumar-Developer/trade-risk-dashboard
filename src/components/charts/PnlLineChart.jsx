import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const PnlLineChart = ({ data }) => {
  return (
    <ResponsiveContainer>
      <LineChart width="100%" height={300} data={data}>
        <XAxis dataKey="date" />
        <YAxis />
        <Tooltip />
        <Line dataKey="pnl" />
      </LineChart>
    </ResponsiveContainer>
  );
};

export default PnlLineChart;
