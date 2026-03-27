'use client';

import { useState } from 'react';

interface Props {
  onTaskAdded: () => void; // Hàm callback để báo cho trang chính biết cần tải lại danh sách
}

export default function AddTaskForm({ onTaskAdded }: Props) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); // Ngăn trang web tải lại (mặc định của HTML Form)
    setIsSubmitting(true);

    try {
      const response = await fetch('http://127.0.0.1:8000/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: Math.floor(Math.random() * 10000), // Tạo ID tạm thời
          title,
          description,
          is_completed: false,
        }),
      });

      if (response.ok) {
        setTitle('');
        setDescription('');
        onTaskAdded(); // Gọi hàm tải lại danh sách
      }
    } catch (error) {
      console.error("Lỗi khi thêm task:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-sm border mb-8">
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700">Tiêu đề</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          className="mt-1 block w-full border border-gray-300 rounded-md text-gray-600 p-2 shadow-sm focus:ring-blue-500 focus:border-blue-500"
          placeholder="Nhập tiêu đề (vd: Học Next.js cùng Antigravity)..."
        />
      </div>
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700">Mô tả (Không bắt buộc)</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="mt-1 block w-full border border-gray-300 rounded-md text-gray-600 p-2 shadow-sm focus:ring-blue-500 focus:border-blue-500"
          rows={2}
          placeholder="Nhập mô tả (vd: Các kiến thức về React và Next.js)..."
        />
      </div>
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 disabled:bg-blue-300 transition-colors"
      >
        {isSubmitting ? 'Đang lưu...' : 'Thêm công việc'}
      </button>
    </form>
  );
}