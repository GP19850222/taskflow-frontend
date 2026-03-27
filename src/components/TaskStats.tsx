'use client';
import ReactECharts from 'echarts-for-react';
import { useEffect, useState } from 'react';

export default function TaskStats() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch('http://127.0.0.1:8000/stats')
      .then(res => res.json())
      .then(stats => {
        // Chuyển đổi dữ liệu sang định dạng ECharts yêu cầu
        const chartData = stats.map((item: any) => ({
          name: item.status,
          value: item.count
        }));
        setData(chartData);
      });
  }, []);

  const option = {
    title: {
      text: 'Thống kê công việc',
      left: 'center',
      textStyle: { color: '#374151' }
    },
    tooltip: { trigger: 'item' },
    legend: { bottom: '0%' },
    series: [
      {
        name: 'Trạng thái',
        type: 'pie',
        radius: ['40%', '70%'], // Biểu đồ dạng Donut cho hiện đại
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 10,
          borderColor: '#fff',
          borderWidth: 2
        },
        label: { show: false },
        emphasis: {
          label: { show: true, fontSize: '16', fontWeight: 'bold' }
        },
        data: data,
        // Màu sắc theo Tailwind palette
        color: ['#3b82f6', '#10b981'] 
      }
    ]
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border mb-8 h-[350px]">
      <ReactECharts option={option} style={{ height: '100%' }} />
    </div>
  );
}