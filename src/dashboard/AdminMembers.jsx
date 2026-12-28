import { useMemo, useState } from "react";
import { Plus, Loader2 } from "lucide-react";
import { Button } from "@/components/shared/Button";
import { MembersTable } from "@/components/dashboard/MembersTable";
import { MemberFormModal } from "@/components/dashboard/MemberFormModal";
import { RenewMembershipModal } from "@/components/dashboard/RenewMembershipModal";
import { useMembersWithDetails } from "@/hooks/useMembers";
import { useTrainers } from "@/hooks/useTrainers";
import { useAuth } from "@/context/useAuth";
import { deactivateMember } from "@/service/memberService";

export default function AdminMembers() {
  const { user } = useAuth();
  const { rows, loading } = useMembersWithDetails();
  const { trainers } = useTrainers();

  const [editMember, setEditMember] = useState(null);
  const [renewMember, setRenewMember] = useState(null);
  const [addOpen, setAddOpen] = useState(false);
  const active = useMemo(() => rows.filter((r) => r.status !== "inactive"), [rows]);

  const handleDeactivate = async (row) => {
    if (!window.confirm(`Deactivate ${row.name}? They will lose access.`)) return;
    try {
      await deactivateMember(row.id);
    } catch (err) {
      alert(err.message || "Could not deactivate member.");
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl tracking-wide">Members</h2>
          <p className="text-sm text-muted">{active.length} active members</p>
        </div>
        <Button size="sm" onClick={() => setAddOpen(true)}>
          <Plus className="size-4" /> Add Member
        </Button>
      </div>

      {loading ? (
        <div className="flex items-center gap-3 rounded-xl border border-border bg-surface p-12 text-muted">
          <Loader2 className="size-5 animate-spin text-brand" /> Loading members…
        </div>
      ) : (
        <MembersTable
          rows={active}
          onEdit={setEditMember}
          onRenew={setRenewMember}
          onDeactivate={handleDeactivate}
        />
      )}

      <MemberFormModal
        open={addOpen}
        onClose={() => setAddOpen(false)}
        member={null}
        trainers={trainers}
        adminUid={user?.uid}
      />

      <MemberFormModal
        open={Boolean(editMember)}
        onClose={() => setEditMember(null)}
        member={editMember}
        trainers={trainers}
        adminUid={user?.uid}
      />

      <RenewMembershipModal
        open={Boolean(renewMember)}
        onClose={() => setRenewMember(null)}
        member={renewMember}
        adminUid={user?.uid}
      />
    </div>
  );
}