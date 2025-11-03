import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface Employee {
  id: string;
  name: string;
  position: string;
  createdAt: string;
}

export interface AttendanceRecord {
  id: string;
  employeeId: string;
  date: string;
  status: "present" | "absent" | "leave";
  hoursWorked: number;
  createdAt: string;
}

interface AttendanceStore {
  employees: Employee[];
  attendanceRecords: AttendanceRecord[];
  addEmployee: (name: string, position: string) => void;
  markAttendance: (
    employeeId: string,
    date: string,
    status: "present" | "absent" | "leave",
    hoursWorked: number
  ) => void;
  getTodayStats: () => {
    present: number;
    absent: number;
    leave: number;
    avgHours: number;
  };
  clearAllData: () => void;
}

export const useAttendanceStore = create<AttendanceStore>()(
  persist(
    (set, get) => ({
      employees: [],
      attendanceRecords: [],

      addEmployee: (name, position) => {
        const newEmployee: Employee = {
          id: crypto.randomUUID(),
          name,
          position,
          createdAt: new Date().toISOString(),
        };
        set((state) => ({
          employees: [...state.employees, newEmployee],
        }));
      },

      markAttendance: (employeeId, date, status, hoursWorked) => {
        set((state) => {
          // Remove existing record for this employee on this date
          const filteredRecords = state.attendanceRecords.filter(
            (record) => !(record.employeeId === employeeId && record.date === date)
          );

          const newRecord: AttendanceRecord = {
            id: crypto.randomUUID(),
            employeeId,
            date,
            status,
            hoursWorked,
            createdAt: new Date().toISOString(),
          };

          return {
            attendanceRecords: [...filteredRecords, newRecord],
          };
        });
      },

      getTodayStats: () => {
        const today = new Date().toISOString().split("T")[0];
        const todayRecords = get().attendanceRecords.filter((record) => record.date === today);

        const present = todayRecords.filter((r) => r.status === "present").length;
        const absent = todayRecords.filter((r) => r.status === "absent").length;
        const leave = todayRecords.filter((r) => r.status === "leave").length;
        const totalHours = todayRecords.reduce((sum, r) => sum + r.hoursWorked, 0);
        const avgHours = present > 0 ? totalHours / present : 0;

        return { present, absent, leave, avgHours };
      },

      clearAllData: () => {
        set({
          employees: [],
          attendanceRecords: [],
        });
      },
    }),
    {
      name: "workpulse-storage",
    }
  )
);
