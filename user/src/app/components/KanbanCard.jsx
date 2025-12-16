const KanbanCard = ({ task }) => {
  return (
    <div className="
      bg-[#1c1c1c]
      border border-[#565656]
      rounded-lg p-3
      text-sm
      hover:bg-black/50
      cursor-pointer
    ">
      <p className="font-medium text-white">{task.title}</p>

      {task.description && (
        <p className="text-xs text-[#ADB0B8] mt-1 line-clamp-2">
          {task.description}
        </p>
      )}
    </div>
  );
};

export default KanbanCard;
