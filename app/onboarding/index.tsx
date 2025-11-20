import { useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Button } from '../../src/components/ui/Button';
import { ScreenLayout } from '../../src/components/ui/ScreenLayout';
import { COLORS, FONT_SIZE, SPACING } from '../../src/constants/theme';

export default function OnboardingScreen() {
    const router = useRouter();

    return (
        <ScreenLayout style={styles.container}>
            <View style={styles.content}>
                <View style={styles.imagePlaceholder}>
                    <Text style={styles.emoji}>🚀</Text>
                </View>

                <Text style={styles.title}>Build Better Habits</Text>
                <Text style={styles.description}>
                    Track your daily goals, stay motivated, and achieve your potential with our premium habit tracker.
                </Text>

                <View style={styles.footer}>
                    <Button
                        title="Get Started"
                        onPress={() => router.push('/onboarding/goals')}
                        style={styles.button}
                    />
                    <Button
                        title="I already have an account"
                        variant="ghost"
                        onPress={() => router.replace('/(tabs)')}
                    />
                </View>
            </View>
        </ScreenLayout>
    );
}

const styles = StyleSheet.create({
    container: {
        justifyContent: 'center',
    },
    content: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: SPACING.l,
    },
    imagePlaceholder: {
        width: 120,
        height: 120,
        backgroundColor: COLORS.surface,
        borderRadius: 60,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: SPACING.xl,
    },
    emoji: {
        fontSize: 60,
    },
    title: {
        fontSize: FONT_SIZE.xxl,
        fontWeight: 'bold',
        color: COLORS.text,
        textAlign: 'center',
        marginBottom: SPACING.m,
    },
    description: {
        fontSize: FONT_SIZE.m,
        color: COLORS.textSecondary,
        textAlign: 'center',
        marginBottom: SPACING.xxl,
        lineHeight: 24,
    },
    footer: {
        width: '100%',
        gap: SPACING.m,
    },
    button: {
        width: '100%',
    },
});
