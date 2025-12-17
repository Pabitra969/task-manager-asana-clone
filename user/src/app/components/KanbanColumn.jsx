import KanbanCard from "./KanbanCard";
import { useDroppable } from "@dnd-kit/core";


const KanbanColumn = ({ status, tasks }) => {
  const { setNodeRef } = useDroppable({
    id: `status-${status.status_id}`,
  });

  return (
    <div
      ref={setNodeRef}
      className="w-full bg-black/30 rounded-xl p-4"
    >
      {/* Header */}
      <div className="flex items-center gap-2 mb-4">
        <div
          className="h-3 w-3 rounded-full"
          style={{ backgroundColor: status.status_color }}
        />
        <h3 className="text-sm font-semibold">
          {status.status_name} ({tasks.length})
        </h3>
      </div>

      {/* Tasks */}
      <div className="flex flex-col gap-3">
        {tasks.map((task) => (
          <KanbanCard key={task.task_id} task={task} />
        ))}
      </div>
    </div>
  );
};

export default KanbanColumn;
