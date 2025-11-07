import { Chart } from "react-google-charts";

export default function ChartCard({ title, chartType, data, options }) {
  return (
    <div className="chart-card">
      <h2>{title}</h2>
      <Chart chartType={chartType} width="100%" height="500px" data={data} options={options} />
    </div>
  );
}
