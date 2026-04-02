export type ReminderNotification = {
  id: string;
  title: string;
  message: string;
  status: "upcoming" | "due-now" | "missed" | "logged";
  dayLabel: "Today" | "Yesterday" | "Earlier";
  timeLabel: string;
  read: boolean;
};

export const reminderNotifications: ReminderNotification[] = [
  {
    id: "notif-1",
    title: "Afternoon dosage reminder",
    message: "It's time to take your afternoon dosage of 500mg Metformin.",
    status: "due-now",
    dayLabel: "Today",
    timeLabel: "1:00 PM",
    read: false,
  },
  {
    id: "notif-2",
    title: "Follow-up reminder",
    message: "Metformin 500mg is still pending. Please confirm when taken.",
    status: "upcoming",
    dayLabel: "Today",
    timeLabel: "1:20 PM",
    read: false,
  },
  {
    id: "notif-3",
    title: "Dose logged",
    message: "Great job. Morning Lisinopril 10mg was logged on time.",
    status: "logged",
    dayLabel: "Today",
    timeLabel: "8:02 AM",
    read: true,
  },
  {
    id: "notif-4",
    title: "Missed dose alert",
    message: "You missed Vitamin D at 9:30 AM. Review your notes when ready.",
    status: "missed",
    dayLabel: "Yesterday",
    timeLabel: "10:05 AM",
    read: false,
  },
  {
    id: "notif-5",
    title: "Afternoon dosage reminder",
    message: "It's time to take your afternoon dosage of 500mg Metformin.",
    status: "logged",
    dayLabel: "Yesterday",
    timeLabel: "1:00 PM",
    read: true,
  },
  {
    id: "notif-6",
    title: "Afternoon dosage reminder",
    message: "It's time to take your afternoon dosage of 500mg Metformin.",
    status: "logged",
    dayLabel: "Earlier",
    timeLabel: "Tue, 1:00 PM",
    read: true,
  },
  {
    id: "notif-7",
    title: "Afternoon dosage reminder",
    message: "It's time to take your afternoon dosage of 500mg Metformin.",
    status: "missed",
    dayLabel: "Earlier",
    timeLabel: "Mon, 1:00 PM",
    read: false,
  },
];

export function countUnreadNotifications(
  notifications: ReminderNotification[] = reminderNotifications,
) {
  return notifications.filter((notification) => !notification.read).length;
}
