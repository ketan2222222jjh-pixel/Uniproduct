import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { UserCheck, UserX, Clock, TrendingUp, Download, CalendarDays, Users } from "lucide-react";
import { useAttendanceStore } from "@/store/attendanceStore";
import { format } from "date-fns";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const { employees, attendanceRecords, getTodayStats } = useAttendanceStore();
  const stats = getTodayStats();
  const today = format(new Date(), "EEEE, MMMM d, yyyy");

  return (
    <div className="mx-auto max-w-7xl space-y-6 p-4 md:pl-56 lg:pl-64 animate-fade-in">
      {/* Alert Banner */}
      {employees.length === 0 && (
        <Card className="border-accent/20 bg-gradient-accent p-4 shadow-card hover:shadow-elevated transition-all duration-300 animate-slide-up">
          <div className="flex items-start gap-3">
            <span className="text-2xl">💡</span>
            <div className="flex-1">
              <p className="font-semibold text-accent-foreground">
                Get started by adding employees to your team!
              </p>
              <p className="mt-1 text-sm text-accent-foreground/90">
                Add team members to start tracking attendance and working hours.
              </p>
              <Link to="/employees">
                <Button className="mt-3 bg-background/90 hover:bg-background text-accent" size="sm">
                  Add Employees
                </Button>
              </Link>
            </div>
          </div>
        </Card>
      )}

      {/* Date Header */}
      <div className="flex items-center gap-2 text-muted-foreground">
        <CalendarDays className="h-4 w-4" />
        <p className="text-sm font-medium">{today}</p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Card className="group relative overflow-hidden gradient-card p-5 shadow-card transition-all duration-300 hover:shadow-elevated hover:shadow-glow hover:-translate-y-1">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="relative flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Total Employees</p>
              <p className="mt-2 text-4xl font-bold text-foreground">{employees.length}</p>
            </div>
            <div className="rounded-2xl bg-primary/10 p-4 shadow-lg ring-1 ring-primary/20 group-hover:scale-110 transition-transform">
              <Users className="h-7 w-7 text-primary" />
            </div>
          </div>
        </Card>

        <Card className="group relative overflow-hidden gradient-card p-5 shadow-card transition-all duration-300 hover:shadow-elevated hover:shadow-glow hover:-translate-y-1">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="relative flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Present Today</p>
              <p className="mt-2 text-4xl font-bold text-primary">{stats.present}</p>
            </div>
            <div className="rounded-2xl bg-primary/10 p-4 shadow-lg ring-1 ring-primary/20 group-hover:scale-110 transition-transform">
              <UserCheck className="h-7 w-7 text-primary" />
            </div>
          </div>
        </Card>

        <Card className="group relative overflow-hidden gradient-card p-5 shadow-card transition-all duration-300 hover:shadow-elevated hover:shadow-glow hover:-translate-y-1">
          <div className="absolute inset-0 bg-gradient-to-br from-destructive/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="relative flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Absent Today</p>
              <p className="mt-2 text-4xl font-bold text-destructive">{stats.absent}</p>
            </div>
            <div className="rounded-2xl bg-destructive/10 p-4 shadow-lg ring-1 ring-destructive/20 group-hover:scale-110 transition-transform">
              <UserX className="h-7 w-7 text-destructive" />
            </div>
          </div>
        </Card>

        <Card className="group relative overflow-hidden gradient-card p-5 shadow-card transition-all duration-300 hover:shadow-elevated hover:shadow-glow hover:-translate-y-1">
          <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="relative flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Avg. Hours</p>
              <p className="mt-2 text-4xl font-bold text-foreground">
                {stats.avgHours.toFixed(1)}h
              </p>
            </div>
            <div className="rounded-2xl bg-accent/10 p-4 shadow-lg ring-1 ring-accent/20 group-hover:scale-110 transition-transform">
              <Clock className="h-7 w-7 text-accent" />
            </div>
          </div>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-2">
        <Link to="/employees" className="group">
          <Card className="relative overflow-hidden gradient-card p-6 shadow-card transition-all duration-300 hover:shadow-elevated hover:shadow-glow hover:-translate-y-1">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative flex items-center gap-4">
              <div className="rounded-2xl bg-primary/10 p-4 shadow-lg ring-1 ring-primary/20 group-hover:scale-110 transition-transform">
                <UserCheck className="h-7 w-7 text-primary" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-foreground">Mark Attendance</h3>
                <p className="text-sm text-muted-foreground">Track employee presence</p>
              </div>
            </div>
          </Card>
        </Link>

        <Link to="/reports" className="group">
          <Card className="relative overflow-hidden gradient-card p-6 shadow-card transition-all duration-300 hover:shadow-elevated hover:shadow-glow hover:-translate-y-1">
            <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative flex items-center gap-4">
              <div className="rounded-2xl bg-accent/10 p-4 shadow-lg ring-1 ring-accent/20 group-hover:scale-110 transition-transform">
                <Download className="h-7 w-7 text-accent" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-foreground">Download Reports</h3>
                <p className="text-sm text-muted-foreground">Export attendance data</p>
              </div>
            </div>
          </Card>
        </Link>
      </div>

      {/* Recent Activity */}
      {attendanceRecords.length > 0 && (
        <Card className="gradient-card p-6 shadow-card">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-xl font-semibold text-foreground">
              <TrendingUp className="h-6 w-6 text-primary" />
              Recent Activity
            </h2>
          </div>
          <div className="space-y-3">
            {attendanceRecords.slice(-5).reverse().map((record) => {
              const employee = employees.find((e) => e.id === record.employeeId);
              return (
                <div
                  key={record.id}
                  className="group flex items-center justify-between rounded-xl border border-border/50 bg-secondary/50 p-4 transition-all hover:bg-secondary/70 hover:shadow-md"
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`h-3 w-3 rounded-full shadow-lg ${
                        record.status === "present"
                          ? "bg-primary shadow-primary/50"
                          : record.status === "absent"
                          ? "bg-destructive shadow-destructive/50"
                          : "bg-accent shadow-accent/50"
                      }`}
                    />
                    <div>
                      <p className="font-semibold text-foreground group-hover:text-primary transition-colors">
                        {employee?.name}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {format(new Date(record.date), "MMM d, yyyy")}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold capitalize text-foreground">
                      {record.status}
                    </p>
                    {record.hoursWorked > 0 && (
                      <p className="text-xs text-muted-foreground">{record.hoursWorked}h worked</p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      )}
    </div>
  );
}
