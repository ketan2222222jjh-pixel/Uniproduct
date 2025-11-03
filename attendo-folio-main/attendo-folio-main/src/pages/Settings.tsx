import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Settings as SettingsIcon, Trash2, Info } from "lucide-react";
import { useAttendanceStore } from "@/store/attendanceStore";
import { toast } from "sonner";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

export default function Settings() {
  const { employees, attendanceRecords, clearAllData } = useAttendanceStore();

  const handleClearData = () => {
    clearAllData();
    toast.success("All data cleared successfully");
  };

  return (
    <div className="mx-auto max-w-7xl space-y-6 p-4 md:pl-56 lg:pl-64 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-foreground md:text-3xl">Settings</h1>
        <p className="text-sm text-muted-foreground">Manage your Uniproduct attendance preferences</p>
      </div>

      {/* App Info */}
      <Card className="gradient-card p-6 shadow-card">
        <div className="flex items-center gap-3 text-primary">
          <div className="rounded-lg bg-primary/10 p-2">
            <Info className="h-6 w-6" />
          </div>
          <h2 className="text-xl font-semibold">App Information</h2>
        </div>
        <div className="mt-4 space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Version</span>
            <span className="font-medium text-foreground">1.0.0</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Total Employees</span>
            <span className="font-medium text-foreground">{employees.length}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Total Records</span>
            <span className="font-medium text-foreground">{attendanceRecords.length}</span>
          </div>
        </div>
      </Card>

      {/* Data Management */}
      <Card className="gradient-card p-6 shadow-card">
        <div className="flex items-center gap-3 text-primary">
          <div className="rounded-lg bg-primary/10 p-2">
            <SettingsIcon className="h-6 w-6" />
          </div>
          <h2 className="text-xl font-semibold">Data Management</h2>
        </div>
        <div className="mt-4 space-y-4">
          <div className="rounded-lg border border-border bg-secondary/50 p-4">
            <h3 className="font-medium text-foreground">Clear All Data</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              This will permanently delete all employees and attendance records. This action cannot
              be undone.
            </p>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="destructive" className="mt-3 gap-2">
                  <Trash2 className="h-4 w-4" />
                  Clear All Data
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent className="bg-card">
                <AlertDialogHeader>
                  <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This action cannot be undone. This will permanently delete all employees,
                    attendance records, and related data from your device.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={handleClearData} className="bg-destructive">
                    Yes, clear all data
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </div>
      </Card>

      {/* About */}
      <Card className="gradient-card p-6 shadow-card">
        <h2 className="text-xl font-semibold text-foreground">About Uniproduct Attendance</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Uniproduct Attendance is a modern attendance management system designed to help teams track employee
          presence, working hours, and generate comprehensive reports. Built with simplicity and
          efficiency in mind.
        </p>
      </Card>
    </div>
  );
}
