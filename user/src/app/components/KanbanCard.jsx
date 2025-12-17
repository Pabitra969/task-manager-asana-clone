import { useDraggable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";

const KanbanCard = ({ task }) => {
  const { attributes, listeners, setNodeRef, transform } =
    useDraggable({
      id: `task-${task.task_id}`,
    });

  const style = {
    transform: CSS.Translate.toString(transform),
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className="
        bg-[#1c1c1c]
        border border-[#565656]
        rounded-lg p-3
        text-sm
        hover:bg-black/50
        cursor-grab
        active:cursor-grabbing
      "
    >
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
