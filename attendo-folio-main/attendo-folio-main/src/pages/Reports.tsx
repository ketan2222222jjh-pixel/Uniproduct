import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Download, FileText, Calendar } from "lucide-react";
import { useAttendanceStore } from "@/store/attendanceStore";
import { format, parseISO } from "date-fns";
import { toast } from "sonner";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export default function Reports() {
  const { employees, attendanceRecords } = useAttendanceStore();
  const [startDate, setStartDate] = useState(
    format(new Date(new Date().setDate(1)), "yyyy-MM-dd")
  );
  const [endDate, setEndDate] = useState(format(new Date(), "yyyy-MM-dd"));

  const generatePDF = () => {
    if (employees.length === 0) {
      toast.error("No employees to generate report");
      return;
    }

    const doc = new jsPDF();
    
    // Header
    doc.setFontSize(20);
    doc.setTextColor(6, 182, 212); // Primary color
    doc.text("WorkPulse", 14, 20);
    
    doc.setFontSize(12);
    doc.setTextColor(100);
    doc.text("Attendance Report", 14, 28);
    
    doc.setFontSize(10);
    doc.text(`Period: ${format(parseISO(startDate), "MMM d, yyyy")} - ${format(parseISO(endDate), "MMM d, yyyy")}`, 14, 35);
    doc.text(`Generated: ${format(new Date(), "MMM d, yyyy h:mm a")}`, 14, 41);

    // Filter records by date range
    const filteredRecords = attendanceRecords.filter((record) => {
      return record.date >= startDate && record.date <= endDate;
    });

    // Prepare table data
    const tableData = employees.map((employee) => {
      const employeeRecords = filteredRecords.filter((r) => r.employeeId === employee.id);
      const presentDays = employeeRecords.filter((r) => r.status === "present").length;
      const absentDays = employeeRecords.filter((r) => r.status === "absent").length;
      const leaveDays = employeeRecords.filter((r) => r.status === "leave").length;
      const totalHours = employeeRecords.reduce((sum, r) => sum + r.hoursWorked, 0);

      return [
        employee.name,
        employee.position || "-",
        presentDays,
        absentDays,
        leaveDays,
        totalHours.toFixed(1),
      ];
    });

    // Generate table
    autoTable(doc, {
      startY: 50,
      head: [["Employee", "Position", "Present", "Absent", "Leave", "Total Hours"]],
      body: tableData,
      theme: "grid",
      headStyles: {
        fillColor: [6, 182, 212],
        textColor: [255, 255, 255],
        fontStyle: "bold",
      },
      alternateRowStyles: {
        fillColor: [240, 248, 255],
      },
      margin: { top: 50 },
    });

    // Summary section
    const finalY = (doc as any).lastAutoTable.finalY || 50;
    doc.setFontSize(12);
    doc.setTextColor(0);
    doc.text("Summary", 14, finalY + 15);
    
    doc.setFontSize(10);
    doc.text(`Total Employees: ${employees.length}`, 14, finalY + 23);
    doc.text(`Total Records: ${filteredRecords.length}`, 14, finalY + 30);
    doc.text(
      `Total Hours Logged: ${filteredRecords.reduce((sum, r) => sum + r.hoursWorked, 0).toFixed(1)}h`,
      14,
      finalY + 37
    );

    // Save PDF
    const fileName = `WorkPulse_Attendance_${format(new Date(), "yyyy-MM-dd")}.pdf`;
    doc.save(fileName);
    toast.success("Report downloaded successfully!");
  };

  return (
    <div className="mx-auto max-w-7xl space-y-6 p-4 md:pl-56 lg:pl-64 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-foreground md:text-3xl">Reports</h1>
        <p className="text-sm text-muted-foreground">Generate and download attendance reports</p>
      </div>

      <Card className="gradient-card p-6 shadow-card">
        <div className="space-y-6">
          <div className="flex items-center gap-3 text-primary">
            <div className="rounded-lg bg-primary/10 p-2">
              <Calendar className="h-6 w-6" />
            </div>
            <h2 className="text-xl font-semibold">Select Date Range</h2>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="start-date">Start Date</Label>
              <Input
                id="start-date"
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="end-date">End Date</Label>
              <Input
                id="end-date"
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
              />
            </div>
          </div>

          <Button onClick={generatePDF} className="w-full gap-2 sm:w-auto">
            <Download className="h-4 w-4" />
            Download PDF Report
          </Button>
        </div>
      </Card>

      {/* Preview Section */}
      <Card className="gradient-card p-6 shadow-card">
        <div className="flex items-center gap-3 text-primary">
          <div className="rounded-lg bg-primary/10 p-2">
            <FileText className="h-6 w-6" />
          </div>
          <h2 className="text-xl font-semibold">Report Preview</h2>
        </div>

        <div className="mt-5 space-y-3">
          {employees.length === 0 ? (
            <p className="text-center text-muted-foreground">No employees to display</p>
          ) : (
            employees.map((employee) => {
              const employeeRecords = attendanceRecords.filter(
                (r) => r.employeeId === employee.id && r.date >= startDate && r.date <= endDate
              );
              const presentDays = employeeRecords.filter((r) => r.status === "present").length;
              const totalHours = employeeRecords.reduce((sum, r) => sum + r.hoursWorked, 0);

              return (
                <div
                  key={employee.id}
                  className="group flex items-center justify-between rounded-xl border border-border/50 bg-secondary/50 p-4 transition-all hover:bg-secondary/70 hover:shadow-md"
                >
                  <div>
                    <p className="font-medium text-foreground">{employee.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {employee.position || "No position"}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-primary">{presentDays} days present</p>
                    <p className="text-xs text-muted-foreground">{totalHours.toFixed(1)}h total</p>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </Card>
    </div>
  );
}
