// One entry per mock exam, newest last. A new mock is a new file plus one line here.
// Never rename or remove an id: saved attempts and scores are keyed by it.
export const EXAMS = [
  { id: "mock-01", title: "Mock Exam 1", date: "2026-11-25", load: () => import("./mock-01.js?v=1648992") },
  { id: "mock-02", title: "Mock Exam 2", date: "2026-11-26", load: () => import("./mock-02.js?v=1648992") },
  { id: "mock-03", title: "Mock Exam 3", date: "2026-11-27", load: () => import("./mock-03.js?v=1648992") },
  { id: "mock-04", title: "Mock Exam 4", date: "2026-11-28", load: () => import("./mock-04.js?v=1648992") },
  { id: "mock-05", title: "Mock Exam 5", date: "2026-11-29", load: () => import("./mock-05.js?v=1648992") },
];
