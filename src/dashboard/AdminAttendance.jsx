import { useMemo, useState } from "react";
import { Loader2 } from "lucide-react";
import { AttendanceTable } from "@/components/dashboard/AttendanceTable";
import { useAttendanceForDate } from "@/hooks/useAttendance";
import { useMembersWithDetails } from "@/hooks/useMembers";
import { Input } from "@/components/shared/Input";

export default function AdminAttendance() {
  const todayKey = new Date().toISOString().slice(0, 10);
  const [dateKey, setDateKey] = useState(todayKey);

  const { records, loading } = useAttendanceForDate(dateKey);
  const { rows: members } = useMembersWithDetails();

  const rows = useMemo(() => {
    const memberMap = {};
    members.forEach((m) => { memberMap[m.uid] = m; });
    return records
      .map((r) => {
        const m = memberMap[r.memberId] || {};
        const dt = r.checkInAt?.toDate?.() || null;
        return {
          id: r.id,
          memberName: m.name || "Unknown",
          memberEmail: m.email || "",
          timeLabel: dt ? dt.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" }) : "—",
          markedByName: m.name || "",
        };
      })
      .sort((a, b) => (a.timeLabel < b.timeLabel ? 1 : -1));
  }, [records, members]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl tracking-wide">Attendance</h2>
          <p className="text-sm text-muted">{rows.length} check-ins on {dateKey}</p>
        </div>
        <Input
          type="date"
          id="att-date"
          value={dateKey}
          onChange={(e) => setDateKey(e.target.value)}
          className="w-40"
        />
      </div>

      {loading ? (
        <div className="flex items-center gap-3 rounded-xl border border-border bg-surface p-12 text-muted">
          <Loader2 className="size-5 animate-spin text-brand" /> Loading…
        </div>
      ) : (
        <AttendanceTable rows={rows} />
      )}
    </div>
  );
}