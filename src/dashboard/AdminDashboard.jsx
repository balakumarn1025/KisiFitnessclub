import { useMemo } from "react";
import { Users, UserCheck, UserX, Dumbbell } from "lucide-react";
import { StatCard } from "@/components/dashboard/StatCard";
import { AttendanceChart } from "@/components/dashboard/AttendanceChart";
import { ExpiringList } from "@/components/dashboard/ExpiringList";
import { useMembersWithDetails } from "@/hooks/useMembers";
import { useAttendanceLastNDays } from "@/hooks/useAttendance";
import { useTrainers } from "@/hooks/useTrainers";
import { getMembershipStatus, daysUntil } from "@/lib/utils";

export default function AdminDashboard() {
  const { rows: members, loading: membersLoading } = useMembersWithDetails();
  const { trainers } = useTrainers();
  const { data: attendance } = useAttendanceLastNDays(7);

  const stats = useMemo(() => {
    const active = members.filter((m) => getMembershipStatus(m.expiryDate) !== "expired").length;
    const expired = members.filter((m) => getMembershipStatus(m.expiryDate) === "expired").length;
    const expiringSoon = members
      .filter((m) => {
        const days = daysUntil(m.expiryDate);
        return days >= 0 && days <= 7;
      })
      .map((m) => ({ id: m.id, memberName: m.name, expiryDate: m.expiryDate }))
      .slice(0, 6);
    return { total: members.length, active, expired, expiringSoon };
  }, [members]);

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total Members" value={membersLoading ? "—" : stats.total} icon={Users} />
        <StatCard label="Active" value={membersLoading ? "—" : stats.active} tone="success" icon={UserCheck} />
        <StatCard label="Expired" value={membersLoading ? "—" : stats.expired} tone="warning" icon={UserX} />
        <StatCard label="Trainers" value={trainers.length} icon={Dumbbell} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <AttendanceChart data={attendance} />
        <ExpiringList items={stats.expiringSoon} />
      </div>
    </div>
  );
}