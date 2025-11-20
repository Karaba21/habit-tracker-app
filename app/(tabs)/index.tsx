import { useRouter } from 'expo-router';
import React from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { HabitCard } from '../../src/components/feature/HabitCard';
import { ScreenLayout } from '../../src/components/ui/ScreenLayout';
import { BORDER_RADIUS, COLORS, FONT_SIZE, SPACING } from '../../src/constants/theme';
import { useHabits } from '../../src/hooks/useHabits';

export default function Dashboard() {
    const router = useRouter();
    const { habits, toggleHabitCompletion } = useHabits();
    const today = new Date().toISOString().split('T')[0];

    const completedCount = habits.filter(h => h.completedDates.includes(today)).length;
    const progress = habits.length > 0 ? completedCount / habits.length : 0;

    return (
        <ScreenLayout>
            <View style={styles.header}>
                <View>
                    <Text style={styles.greeting}>Hello, User! 👋</Text>
                    <Text style={styles.date}>{new Date().toDateString()}</Text>
                </View>
                <View style={styles.progressContainer}>
                    <Text style={styles.progressText}>{Math.round(progress * 100)}%</Text>
                </View>
            </View>

            <View style={styles.quoteContainer}>
                <Text style={styles.quote}>"Small steps every day lead to big changes."</Text>
            </View>

            <View style={styles.listContainer}>
                <Text style={styles.sectionTitle}>Your Habits</Text>
                <FlatList
                    data={habits}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => (
                        <HabitCard
                            habit={item}
                            onToggle={() => toggleHabitCompletion(item.id, today)}
                            onPress={() => router.push(`/habit/${item.id}`)}
                        />
                    )}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{ paddingBottom: 100 }}
                />
            </View>

            <TouchableOpacity
                style={styles.fab}
                onPress={() => router.push('/habit/create')}
                activeOpacity={0.8}
            >
                <Text style={styles.fabIcon}>+</Text>
            </TouchableOpacity>
        </ScreenLayout>
    );
}

const styles = StyleSheet.create({
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: SPACING.m,
        marginBottom: SPACING.l,
    },
    greeting: {
        fontSize: FONT_SIZE.xl,
        fontWeight: 'bold',
        color: COLORS.text,
    },
    date: {
        fontSize: FONT_SIZE.s,
        color: COLORS.textSecondary,
    },
    progressContainer: {
        width: 50,
        height: 50,
        borderRadius: 25,
        borderWidth: 4,
        borderColor: COLORS.primary,
        alignItems: 'center',
        justifyContent: 'center',
    },
    progressText: {
        fontSize: FONT_SIZE.s,
        fontWeight: 'bold',
        color: COLORS.primary,
    },
    quoteContainer: {
        backgroundColor: COLORS.surface,
        padding: SPACING.m,
        borderRadius: BORDER_RADIUS.m,
        marginBottom: SPACING.l,
    },
    quote: {
        fontStyle: 'italic',
        color: COLORS.text,
        textAlign: 'center',
    },
    listContainer: {
        flex: 1,
    },
    sectionTitle: {
        fontSize: FONT_SIZE.l,
        fontWeight: 'bold',
        marginBottom: SPACING.m,
        color: COLORS.text,
    },
    fab: {
        position: 'absolute',
        bottom: SPACING.l,
        right: SPACING.l,
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: COLORS.primary,
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
    },
    fabIcon: {
        fontSize: 32,
        color: '#FFF',
        marginTop: -4,
    },
});
