import React, { createContext, useContext, useState } from 'react';

export type HabitType = 'simple' | 'counter';
export type HabitFrequency = 'daily' | 'weekly' | 'monthly';

export interface Habit {
    id: string;
    title: string;
    description?: string;
    emoji: string;
    color: string;
    type: HabitType;
    frequency: HabitFrequency;
    targetCount?: number; // For counter type
    completedDates: string[]; // ISO Date strings YYYY-MM-DD
    streak: number;
    createdAt: string;
}

interface HabitContextType {
    habits: Habit[];
    addHabit: (habit: Omit<Habit, 'id' | 'createdAt' | 'completedDates' | 'streak'>) => void;
    toggleHabitCompletion: (id: string, date: string) => void;
    deleteHabit: (id: string) => void;
    getHabitById: (id: string) => Habit | undefined;
}

const HabitContext = createContext<HabitContextType | undefined>(undefined);

export const useHabitContext = () => {
    const context = useContext(HabitContext);
    if (!context) {
        throw new Error('useHabitContext must be used within a HabitProvider');
    }
    return context;
};

// Mock Data
const MOCK_HABITS: Habit[] = [
    {
        id: '1',
        title: 'Drink Water',
        emoji: '💧',
        color: '#0984E3',
        type: 'counter',
        targetCount: 8,
        frequency: 'daily',
        completedDates: [],
        streak: 3,
        createdAt: new Date().toISOString(),
    },
    {
        id: '2',
        title: 'Morning Meditation',
        emoji: '🧘',
        color: '#6C63FF',
        type: 'simple',
        frequency: 'daily',
        completedDates: [],
        streak: 12,
        createdAt: new Date().toISOString(),
    },
    {
        id: '3',
        title: 'Read 30 mins',
        emoji: '📚',
        color: '#FF6584',
        type: 'simple',
        frequency: 'daily',
        completedDates: [],
        streak: 5,
        createdAt: new Date().toISOString(),
    },
];

export const HabitProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [habits, setHabits] = useState<Habit[]>(MOCK_HABITS);

    const addHabit = (newHabitData: Omit<Habit, 'id' | 'createdAt' | 'completedDates' | 'streak'>) => {
        const newHabit: Habit = {
            ...newHabitData,
            id: Math.random().toString(36).substr(2, 9),
            createdAt: new Date().toISOString(),
            completedDates: [],
            streak: 0,
        };
        setHabits((prev) => [...prev, newHabit]);
    };

    const toggleHabitCompletion = (id: string, date: string) => {
        setHabits((prev) =>
            prev.map((habit) => {
                if (habit.id !== id) return habit;

                const isCompleted = habit.completedDates.includes(date);
                let newCompletedDates = isCompleted
                    ? habit.completedDates.filter((d) => d !== date)
                    : [...habit.completedDates, date];

                // Simple streak calculation logic (placeholder)
                const newStreak = isCompleted ? Math.max(0, habit.streak - 1) : habit.streak + 1;

                return {
                    ...habit,
                    completedDates: newCompletedDates,
                    streak: newStreak,
                };
            })
        );
    };

    const deleteHabit = (id: string) => {
        setHabits((prev) => prev.filter((h) => h.id !== id));
    };

    const getHabitById = (id: string) => {
        return habits.find((h) => h.id === id);
    };

    return (
        <HabitContext.Provider value={{ habits, addHabit, toggleHabitCompletion, deleteHabit, getHabitById }}>
            {children}
        </HabitContext.Provider>
    );
};
