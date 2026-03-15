import { getExposureData } from "../../utils/chartData";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

const ExposureBarChart = ({ data }) => {
  return (
    <ResponsiveContainer>
      <BarChart width="100%" height={300} data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="assetClass" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="exposure" fill="#475569" />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default ExposureBarChart;
