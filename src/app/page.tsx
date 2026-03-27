'use client';

import { useState, useEffect } from 'react';
import { Task } from '@/types/task';
import TaskCard from '@/components/TaskCard';
import AddTaskForm from '@/components/AddTaskForm';
import TaskStats from '@/components/TaskStats';

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchTasks = async () => {
    setIsLoading(true);
    try {
      const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000'; // Không trỏ cứng vào localhost, sử dụng biến môi trường để linh hoạt hơn giúp deploy lên web server khác dễ dàng hơn
      const response = await fetch(`${API_URL}/tasks`);
      const data = await response.json();
      setTasks(data);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Cột trái: Thống kê và Form */}
        <div className="md:col-span-1">
          <TaskStats key={tasks.length} /> {/* Key giúp chart render lại khi tasks thay đổi */}
          <AddTaskForm onTaskAdded={fetchTasks} />
        </div>
        {/* Cột phải: Danh sách công việc */}
        <div className="md:col-span-2">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">Danh sách công việc 🚀</h1>
          {isLoading ? (
            <p className="text-center text-gray-500">Đang tải dữ liệu...</p>
        ) : tasks.length === 0 ? (
          <div className="text-center p-10 bg-white rounded-lg border-2 border-dashed border-gray-300">
             <p className="text-gray-500">Chưa có công việc nào. Hãy thêm công việc mới!</p>
          </div>
        ) : (
          <div>
            {tasks.map((task) => (
              <TaskCard key={task.id} task={task} onRefresh={fetchTasks}/>
            ))}
          </div>
        )}
        </div>
      </div>
    </main>
  );
}