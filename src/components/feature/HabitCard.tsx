import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { BORDER_RADIUS, COLORS, FONT_SIZE, SPACING } from '../../constants/theme';
import { Habit } from '../../context/HabitContext';
import { Card } from '../ui/Card';

interface HabitCardProps {
    habit: Habit;
    onToggle: () => void;
    onPress: () => void;
}

export const HabitCard: React.FC<HabitCardProps> = ({ habit, onToggle, onPress }) => {
    const today = new Date().toISOString().split('T')[0];
    const isCompleted = habit.completedDates.includes(today);

    return (
        <TouchableOpacity onPress={onPress} activeOpacity={0.9}>
            <Card style={styles.card}>
                <View style={styles.content}>
                    <View style={[styles.iconContainer, { backgroundColor: habit.color + '20' }]}>
                        <Text style={styles.emoji}>{habit.emoji}</Text>
                    </View>

                    <View style={styles.textContainer}>
                        <Text style={styles.title}>{habit.title}</Text>
                        <Text style={styles.streak}>🔥 {habit.streak} day streak</Text>
                    </View>

                    <TouchableOpacity
                        style={[
                            styles.checkbox,
                            isCompleted && { backgroundColor: habit.color, borderColor: habit.color }
                        ]}
                        onPress={onToggle}
                    >
                        {isCompleted && <Text style={styles.check}>✓</Text>}
                    </TouchableOpacity>
                </View>
            </Card>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    card: {
        marginBottom: SPACING.m,
    },
    content: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    iconContainer: {
        width: 48,
        height: 48,
        borderRadius: BORDER_RADIUS.m,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: SPACING.m,
    },
    emoji: {
        fontSize: 24,
    },
    textContainer: {
        flex: 1,
    },
    title: {
        fontSize: FONT_SIZE.m,
        fontWeight: '600',
        color: COLORS.text,
        marginBottom: 4,
    },
    streak: {
        fontSize: FONT_SIZE.xs,
        color: COLORS.textSecondary,
    },
    checkbox: {
        width: 28,
        height: 28,
        borderRadius: BORDER_RADIUS.round,
        borderWidth: 2,
        borderColor: COLORS.border,
        alignItems: 'center',
        justifyContent: 'center',
    },
    check: {
        color: '#FFF',
        fontWeight: 'bold',
        fontSize: 14,
    },
});
