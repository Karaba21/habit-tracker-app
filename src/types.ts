export interface Habit {
    id: string;
    title: string;
    description?: string;
    color: string;
    createdAt: number;
    completedDates: string[]; // ISO date strings YYYY-MM-DD
}
