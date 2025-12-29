import type { EventModelConfig } from "@bryntum/scheduler";

export const resources = [
  { id: "r1", name: "Mike" },
  { id: "r2", name: "Linda", eventColor: "deep-orange" },
  { id: "r3", name: "Don" },
  { id: "r4", name: "Karen", eventColor: "purple" },
  { id: "r5", name: "Doug" },
  { id: "r6", name: "Amit" },
  { id: "r7", name: "Celia" },
];
export const events: EventModelConfig[] = [
  {
    resourceId: "r1",
    startDate: new Date(2025, 0, 1, 10),
    endDate: new Date(2025, 0, 1, 12),
    name: "Meeting",
  },
  {
    resourceId: "r2",
    startDate: new Date(2025, 0, 1, 12),
    endDate: new Date(2025, 0, 1, 14),
    name: "Conference call",
  },
  {
    resourceId: "r3",
    startDate: new Date(2025, 0, 1, 14),
    endDate: new Date(2025, 0, 1, 16),
    name: "Afternoon meeting",
  },
  {
    resourceId: "r4",
    startDate: new Date(2025, 0, 1, 8),
    endDate: new Date(2025, 0, 1, 11),
    name: "Planning",
  },
  {
    resourceId: "r5",
    startDate: new Date(2025, 0, 1, 15),
    endDate: new Date(2025, 0, 1, 17),
    name: "Meeting",
  },
  {
    resourceId: "r6",
    startDate: new Date(2025, 0, 1, 16),
    endDate: new Date(2025, 0, 1, 18),
    name: "Important meeting",
  },
  {
    resourceId: "r6",
    startDate: new Date(2025, 0, 1, 6),
    endDate: new Date(2025, 0, 1, 8),
    name: "Client call",
    eventColor: "green",
  },
];
