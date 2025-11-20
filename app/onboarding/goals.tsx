import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Button } from '../../src/components/ui/Button';
import { Card } from '../../src/components/ui/Card';
import { ScreenLayout } from '../../src/components/ui/ScreenLayout';
import { COLORS, FONT_SIZE, SPACING } from '../../src/constants/theme';

const GOALS = [
    { id: '1', emoji: '💪', title: 'Health & Fitness' },
    { id: '2', emoji: '📚', title: 'Learning' },
    { id: '3', emoji: '🧘', title: 'Mindfulness' },
    { id: '4', emoji: '💼', title: 'Productivity' },
    { id: '5', emoji: '💰', title: 'Finance' },
];

export default function OnboardingGoals() {
    const router = useRouter();
    const [selected, setSelected] = useState<string[]>([]);

    const toggleGoal = (id: string) => {
        if (selected.includes(id)) {
            setSelected(selected.filter(s => s !== id));
        } else {
            setSelected([...selected, id]);
        }
    };

    return (
        <ScreenLayout>
            <View style={styles.header}>
                <Text style={styles.title}>What's your focus?</Text>
                <Text style={styles.subtitle}>Select the areas you want to improve.</Text>
            </View>

            <ScrollView contentContainerStyle={styles.grid}>
                {GOALS.map((goal) => {
                    const isSelected = selected.includes(goal.id);
                    return (
                        <Card
                            key={goal.id}
                            style={[
                                styles.card,
                                isSelected && styles.cardSelected
                            ]}
                        >
                            <Text style={styles.emoji} onPress={() => toggleGoal(goal.id)}>{goal.emoji}</Text>
                            <Text style={[styles.cardTitle, isSelected && styles.textSelected]}>
                                {goal.title}
                            </Text>
                        </Card>
                    );
                })}
            </ScrollView>

            <View style={styles.footer}>
                <Button
                    title="Continue"
                    onPress={() => router.push('/(tabs)')}
                    disabled={selected.length === 0}
                />
            </View>
        </ScreenLayout>
    );
}

const styles = StyleSheet.create({
    header: {
        marginTop: SPACING.xl,
        marginBottom: SPACING.l,
    },
    title: {
        fontSize: FONT_SIZE.xl,
        fontWeight: 'bold',
        color: COLORS.text,
        marginBottom: SPACING.s,
    },
    subtitle: {
        fontSize: FONT_SIZE.m,
        color: COLORS.textSecondary,
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: SPACING.m,
        paddingBottom: 100,
    },
    card: {
        width: '47%', // Roughly half minus gap
        alignItems: 'center',
        padding: SPACING.l,
        borderWidth: 2,
        borderColor: 'transparent',
    },
    cardSelected: {
        borderColor: COLORS.primary,
        backgroundColor: COLORS.surface,
    },
    emoji: {
        fontSize: 32,
        marginBottom: SPACING.s,
    },
    cardTitle: {
        fontSize: FONT_SIZE.m,
        fontWeight: '600',
        color: COLORS.text,
    },
    textSelected: {
        color: COLORS.primary,
    },
    footer: {
        position: 'absolute',
        bottom: SPACING.xl,
        left: SPACING.m,
        right: SPACING.m,
    },
});
