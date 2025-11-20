import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Button } from '../../src/components/ui/Button';
import { Card } from '../../src/components/ui/Card';
import { ScreenLayout } from '../../src/components/ui/ScreenLayout';
import { COLORS, FONT_SIZE, SPACING } from '../../src/constants/theme';
import { useHabits } from '../../src/hooks/useHabits';

export default function HabitDetail() {
    const { id } = useLocalSearchParams();
    const router = useRouter();
    const { getHabitById, deleteHabit } = useHabits();

    const habit = getHabitById(id as string);

    if (!habit) {
        return (
            <ScreenLayout>
                <Text>Habit not found</Text>
                <Button title="Go Back" onPress={() => router.back()} />
            </ScreenLayout>
        );
    }

    const handleDelete = () => {
        Alert.alert(
            "Delete Habit",
            "Are you sure you want to delete this habit?",
            [
                { text: "Cancel", style: "cancel" },
                {
                    text: "Delete",
                    style: "destructive",
                    onPress: () => {
                        deleteHabit(habit.id);
                        router.back();
                    }
                }
            ]
        );
    };

    return (
        <ScreenLayout>
            <View style={styles.header}>
                <Button
                    title="Back"
                    variant="ghost"
                    onPress={() => router.back()}
                    style={{ paddingHorizontal: 0 }}
                />
                <Button
                    title="Edit"
                    variant="ghost"
                    onPress={() => { }}
                />
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
                <View style={styles.titleContainer}>
                    <View style={[styles.iconContainer, { backgroundColor: habit.color + '20' }]}>
                        <Text style={styles.emoji}>{habit.emoji}</Text>
                    </View>
                    <Text style={styles.title}>{habit.title}</Text>
                </View>

                <View style={styles.statsRow}>
                    <Card style={styles.statCard}>
                        <Text style={styles.statValue}>{habit.streak}</Text>
                        <Text style={styles.statLabel}>Current Streak</Text>
                    </Card>
                    <Card style={styles.statCard}>
                        <Text style={styles.statValue}>{habit.completedDates.length}</Text>
                        <Text style={styles.statLabel}>Total Days</Text>
                    </Card>
                </View>

                <Text style={styles.sectionTitle}>Calendar</Text>
                <Card style={styles.calendarPlaceholder}>
                    <Text style={{ color: COLORS.textSecondary, textAlign: 'center' }}>
                        [Calendar Component Placeholder]
                        {'\n'}
                        Completed on: {habit.completedDates.slice(-5).join(', ')}...
                    </Text>
                </Card>

                <Button
                    title="Delete Habit"
                    variant="outline"
                    style={styles.deleteButton}
                    textStyle={{ color: COLORS.error }}
                    onPress={handleDelete}
                />
            </ScrollView>
        </ScreenLayout>
    );
}

const styles = StyleSheet.create({
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: SPACING.m,
    },
    titleContainer: {
        alignItems: 'center',
        marginBottom: SPACING.xl,
    },
    iconContainer: {
        width: 80,
        height: 80,
        borderRadius: 40,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: SPACING.m,
    },
    emoji: {
        fontSize: 40,
    },
    title: {
        fontSize: FONT_SIZE.xl,
        fontWeight: 'bold',
        color: COLORS.text,
    },
    statsRow: {
        flexDirection: 'row',
        gap: SPACING.m,
        marginBottom: SPACING.l,
    },
    statCard: {
        flex: 1,
        alignItems: 'center',
        padding: SPACING.l,
    },
    statValue: {
        fontSize: FONT_SIZE.xl,
        fontWeight: 'bold',
        color: COLORS.primary,
        marginBottom: 4,
    },
    statLabel: {
        fontSize: FONT_SIZE.s,
        color: COLORS.textSecondary,
    },
    sectionTitle: {
        fontSize: FONT_SIZE.l,
        fontWeight: 'bold',
        marginBottom: SPACING.m,
        color: COLORS.text,
    },
    calendarPlaceholder: {
        height: 200,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: SPACING.xl,
    },
    deleteButton: {
        borderColor: COLORS.error,
        marginBottom: SPACING.xl,
    },
});
