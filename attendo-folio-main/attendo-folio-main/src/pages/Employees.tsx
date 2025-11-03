import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { UserPlus, CheckCircle2, XCircle, Clock } from "lucide-react";
import { useAttendanceStore } from "@/store/attendanceStore";
import { format } from "date-fns";
import { toast } from "sonner";

export default function Employees() {
  const { employees, addEmployee, markAttendance } = useAttendanceStore();
  const [open, setOpen] = useState(false);
  const [newEmployee, setNewEmployee] = useState({ name: "", position: "" });
  const [selectedDate, setSelectedDate] = useState(format(new Date(), "yyyy-MM-dd"));

  const handleAddEmployee = () => {
    if (newEmployee.name.trim()) {
      addEmployee(newEmployee.name, newEmployee.position);
      setNewEmployee({ name: "", position: "" });
      setOpen(false);
      toast.success("Employee added successfully!");
    }
  };

  const handleMarkAttendance = (
    employeeId: string,
    status: "present" | "absent" | "leave",
    hours: number = 0
  ) => {
    markAttendance(employeeId, selectedDate, status, hours);
    toast.success(`Attendance marked as ${status}`);
  };

  return (
    <div className="mx-auto max-w-7xl space-y-6 p-4 md:pl-56 lg:pl-64 animate-fade-in">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground md:text-3xl">Employees</h1>
          <p className="text-sm text-muted-foreground">Manage your team and mark attendance</p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <UserPlus className="h-4 w-4" />
              Add Employee
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-card">
            <DialogHeader>
              <DialogTitle>Add New Employee</DialogTitle>
              <DialogDescription>Enter employee details to add them to your team.</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  value={newEmployee.name}
                  onChange={(e) => setNewEmployee({ ...newEmployee, name: e.target.value })}
                  placeholder="John Doe"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="position">Position</Label>
                <Input
                  id="position"
                  value={newEmployee.position}
                  onChange={(e) => setNewEmployee({ ...newEmployee, position: e.target.value })}
                  placeholder="Software Engineer"
                />
              </div>
              <Button onClick={handleAddEmployee} className="w-full">
                Add Employee
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Date Selector */}
      <Card className="gradient-card p-5 shadow-card">
        <Label htmlFor="date" className="mb-3 block text-sm font-medium">
          Select Date
        </Label>
        <Input
          id="date"
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          className="max-w-xs border-border/50"
        />
      </Card>

      {/* Employee List */}
      <div className="grid gap-4">
        {employees.length === 0 ? (
          <Card className="gradient-card p-10 text-center shadow-card animate-slide-up">
            <UserPlus className="mx-auto h-16 w-16 text-primary/50" />
            <h3 className="mt-4 text-lg font-semibold text-foreground">No employees yet</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Add your first employee to start tracking attendance
            </p>
          </Card>
        ) : (
          employees.map((employee, index) => (
            <div key={employee.id} style={{ animationDelay: `${index * 50}ms` }} className="animate-slide-up">
              <EmployeeCard
                employee={employee}
                selectedDate={selectedDate}
                onMarkAttendance={handleMarkAttendance}
              />
            </div>
          ))
        )}
      </div>
    </div>
  );
}

interface EmployeeCardProps {
  employee: any;
  selectedDate: string;
  onMarkAttendance: (id: string, status: "present" | "absent" | "leave", hours: number) => void;
}

function EmployeeCard({ employee, selectedDate, onMarkAttendance }: EmployeeCardProps) {
  const [hours, setHours] = useState(8);
  const [status, setStatus] = useState<"present" | "absent" | "leave">("present");

  const handleSubmit = () => {
    onMarkAttendance(employee.id, status, status === "present" ? hours : 0);
  };

  return (
    <Card className="group gradient-card p-5 shadow-card transition-all duration-300 hover:shadow-elevated hover:-translate-y-0.5">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-foreground text-lg truncate">{employee.name}</h3>
          <p className="text-sm text-muted-foreground">{employee.position || "No position set"}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Select value={status} onValueChange={(v: any) => setStatus(v)}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="present">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary" />
                  Present
                </div>
              </SelectItem>
              <SelectItem value="absent">
                <div className="flex items-center gap-2">
                  <XCircle className="h-4 w-4 text-destructive" />
                  Absent
                </div>
              </SelectItem>
              <SelectItem value="leave">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-accent" />
                  Leave
                </div>
              </SelectItem>
            </SelectContent>
          </Select>

          {status === "present" && (
            <div className="flex items-center gap-2">
              <Label htmlFor={`hours-${employee.id}`} className="text-sm">
                Hours:
              </Label>
              <Input
                id={`hours-${employee.id}`}
                type="number"
                min="0"
                max="24"
                step="0.5"
                value={hours}
                onChange={(e) => setHours(parseFloat(e.target.value))}
                className="w-20"
              />
            </div>
          )}

          <Button onClick={handleSubmit} size="sm">
            Mark
          </Button>
        </div>
      </div>
    </Card>
  );
}
