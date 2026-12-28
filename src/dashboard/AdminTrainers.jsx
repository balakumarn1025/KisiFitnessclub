import { useState } from "react";
import { Plus, Loader2 } from "lucide-react";
import { Button } from "@/components/shared/Button";
import { TrainersTable } from "@/components/dashboard/TrainersTable";
import { TrainerFormModal } from "@/components/dashboard/TrainerFormModal";
import { useTrainers } from "@/hooks/useTrainers";
import { deleteTrainer } from "@/service/trainerService";

export default function AdminTrainers() {
  const { trainers, loading } = useTrainers();
  const [addOpen, setAddOpen] = useState(false);
  const [editTrainer, setEditTrainer] = useState(null);

  const handleDelete = async (row) => {
    if (!window.confirm(`Delete ${row.name}? This hides them from the public site.`)) return;
    try {
      await deleteTrainer(row.id);
    } catch (err) {
      alert(err.message || "Could not delete trainer.");
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl tracking-wide">Trainers</h2>
          <p className="text-sm text-muted">{trainers.length} active trainers</p>
        </div>
        <Button size="sm" onClick={() => setAddOpen(true)}>
          <Plus className="size-4" /> Add Trainer
        </Button>
      </div>

      {loading ? (
        <div className="flex items-center gap-3 rounded-xl border border-border bg-surface p-12 text-muted">
          <Loader2 className="size-5 animate-spin text-brand" /> Loading trainers…
        </div>
      ) : (
        <TrainersTable rows={trainers} onEdit={setEditTrainer} onDelete={handleDelete} />
      )}

      <TrainerFormModal
        open={addOpen}
        onClose={() => setAddOpen(false)}
        trainer={null}
      />
      <TrainerFormModal
        open={Boolean(editTrainer)}
        onClose={() => setEditTrainer(null)}
        trainer={editTrainer}
      />
    </div>
  );
}