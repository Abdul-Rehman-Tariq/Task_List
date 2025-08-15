import React, { useState } from 'react';

const TaskItem = ({ task, onComplete, onEdit, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedText, setEditedText] = useState(task.text);

  const handleEdit = () => {
    onEdit(task.id, editedText);
    setIsEditing(false);
  };

  return (
    <div className={`flex items-center justify-between p-3 mb-2 rounded ${
      task.completed ? 'bg-green-100' : 'bg-white'
    } shadow-md`}>
      {isEditing ? (
        <div className="flex gap-2">
          <input
            type="text"
            value={editedText}
            onChange={(e) => setEditedText(e.target.value)}
            className="flex-1 px-2 py-1 border rounded"
          />
          <button
            onClick={handleEdit}
            className="px-3 py-1 text-white bg-gradient-to-r from-blue-500 to-blue-700 rounded hover:from-blue-600 hover:to-blue-800 transition-all duration-200 shadow-md hover:shadow-lg"
          >
            Save
          </button>
          <button
            onClick={() => setIsEditing(false)}
            className="px-3 py-1 text-white bg-gradient-to-r from-gray-500 to-gray-700 rounded hover:from-gray-600 hover:to-gray-800 transition-all duration-200 shadow-md hover:shadow-lg"
          >
            Cancel
          </button>
        </div>
      ) : (
        <div className="flex items-center justify-between w-full">
          <span className={`flex-1 ${task.completed ? 'line-through text-gray-500' : ''}`}>
            {task.text}
          </span>
          <div className="flex gap-2">
            <button
              onClick={() => onComplete(task.id)}
              className={`px-3 py-1 text-white rounded shadow-md hover:shadow-lg transition-all duration-200 ${
                task.completed 
                ? 'bg-gradient-to-r from-gray-500 to-gray-700 hover:from-gray-600 hover:to-gray-800' 
                : 'bg-gradient-to-r from-green-500 to-green-700 hover:from-green-600 hover:to-green-800'
              }`}
            >
              {task.completed ? 'Undo' : 'Complete'}
            </button>
            <button
              onClick={() => setIsEditing(true)}
              className="px-3 py-1 text-white bg-gradient-to-r from-blue-500 to-blue-700 rounded hover:from-blue-600 hover:to-blue-800 transition-all duration-200 shadow-md hover:shadow-lg"
            >
              Edit
            </button>
            <button
              onClick={() => onDelete(task.id)}
              className="px-3 py-1 text-white bg-gradient-to-r from-red-500 to-red-700 rounded hover:from-red-600 hover:to-red-800 transition-all duration-200 shadow-md hover:shadow-lg"
            >
              Delete
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TaskItem;
