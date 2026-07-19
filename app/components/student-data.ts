export type Student = {
  name: string;
  initials: string;
  date: string;
  gpa: string;
  progress: number;
  attendance: number;
  assignment: string;
  due: string;
  clubs: string;
  classes: [time: string, period: string, subject: string, location: string][];
};

export const students: Student[] = [
  {
    name: "Arjun", initials: "AS", date: "MONDAY, 19 JULY", gpa: "3.8", progress: 78, attendance: 92,
    assignment: "Submit marketing brief", due: "Due tomorrow, 11:59 PM", clubs: "4 new events",
    classes: [["09:30", "AM", "Business Analytics", "Dr. Mehra · Room 204"], ["12:00", "PM", "Consumer Behaviour", "Prof. Kapoor · Hall B"], ["03:15", "PM", "Design Thinking", "Studio 3 · Workshop"]],
  },
  {
    name: "Meera", initials: "MK", date: "TUESDAY, 20 JULY", gpa: "3.9", progress: 84, attendance: 96,
    assignment: "Upload research proposal", due: "Due Friday, 6:00 PM", clubs: "2 new events",
    classes: [["10:00", "AM", "Financial Strategy", "Dr. Khanna · Room 108"], ["01:30", "PM", "Digital Marketing", "Prof. Roy · Media Lab"], ["04:00", "PM", "Research Methods", "Library · Seminar 2"]],
  },
  {
    name: "Kabir", initials: "KR", date: "WEDNESDAY, 21 JULY", gpa: "3.7", progress: 72, attendance: 89,
    assignment: "Complete analytics quiz", due: "Due today, 8:00 PM", clubs: "5 new events",
    classes: [["08:45", "AM", "Data Visualisation", "Prof. Iyer · Lab 4"], ["11:30", "AM", "Brand Management", "Dr. Sethi · Hall A"], ["02:45", "PM", "Entrepreneurship", "Innovation Hub"]],
  },
];
