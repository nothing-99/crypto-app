import { useQuery } from "@tanstack/react-query";
import { useLocation } from "react-router-dom";
import ReactApexChart from "react-apexcharts";
import { ApexOptions } from "apexcharts";

import { fetchOhlcv } from "../../../utils/api";

const ChartPage = () => {
  const { state } = useLocation();
  const { coinId, coinName } = state;
  const { data: ohlcv } = useQuery({
    queryKey: ["ohlcv", coinId],
    queryFn: () => fetchOhlcv(coinId),
  });

  console.log(ohlcv);

  const options: ApexOptions = {
    chart: {
      type: "candlestick",
      height: 350,
    },
    title: {
      text: `${coinName} chart`,
      align: "left",
      style: {
        color: "orange",
      },
    },
    xaxis: {
      type: "datetime",
      labels: {
        style: {
          colors: "orange",
        },
      },
    },
    yaxis: {
      tooltip: {
        enabled: true,
      },
      labels: {
        style: {
          colors: "orange",
        },
      },
    },
  };

  const series = [
    {
      data:
        ohlcv?.map((e) => ({
          x: new Date(e.time_open).getTime(), // ← timestamp로 변환
          y: [
            parseFloat(e.open), // ← string을 number로 변환
            parseFloat(e.high),
            parseFloat(e.low),
            parseFloat(e.close),
          ],
        })) ?? [], // ← undefined 방지
    },
  ];

  return (
    <>
      <ReactApexChart
        options={options}
        series={series}
        type="candlestick" // ← 필수 prop 추가
        height={350} // ← 높이 추가 (선택)
      />
    </>
  );
};

export default ChartPage;
