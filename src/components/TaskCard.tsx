'use client';
import { Task } from '@/types/task';

interface Props {
  task: Task;
  onRefresh: () => void;
}

export default function TaskCard({ task, onRefresh }: Props) {
  
  // Logic tính số ngày thực hiện
  const calculateDays = (createdAt: string) => {
    const createdDate = new Date(createdAt);
    const currentDate = new Date();
    
    // Tính khoảng cách thời gian theo miliseconds
    const diffInMs = currentDate.getTime() - createdDate.getTime();
    
    // Chuyển sang ngày và làm tròn lên
    const days = Math.ceil(diffInMs / (1000 * 60 * 60 * 24));
    return days === 0 ? 1 : days; // Nếu mới tạo thì tính là 1 ngày
  };

  const handleToggle = async () => {
    await fetch(`http://127.0.0.1:8000/tasks/${task.id}`, { method: 'PATCH' });
    onRefresh();
  };

  const handleDelete = async () => {
    if(confirm("Bạn có chắc muốn xóa?")) {
      await fetch(`http://127.0.0.1:8000/tasks/${task.id}`, { method: 'DELETE' });
      onRefresh();
    }
  };

  return (
    <div className="p-4 mb-4 bg-white border rounded-lg shadow-sm text-blue-500 flex items-center justify-between">
      <div className="flex-1">
        <div className="flex items-center gap-2">
          <input 
            type="checkbox" 
            checked={task.is_completed} 
            onChange={handleToggle}
            className="w-5 h-5 cursor-pointer"
          />
          <h3 className={`text-lg ${task.is_completed ? 'line-through text-gray-400' : ''}`}>
            {task.title}
          </h3>
          {/* Badge hiển thị số ngày */}
          <span className="text-[10px] bg-blue-50 text-blue-600 px-2 py-0.5 rounded-full border border-blue-200">
            ⏳ {calculateDays(task.created_at)} ngày
          </span>
        </div>
        <p className="text-sm text-gray-500 ml-7">{task.description}</p>
      </div>
      
      <button 
        onClick={handleDelete}
        className="text-red-500 hover:bg-red-50 p-2 rounded-full transition-colors"
      >
        🗑️
      </button>
    </div>
  );
}