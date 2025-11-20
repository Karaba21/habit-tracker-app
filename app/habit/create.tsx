import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Button } from '../../src/components/ui/Button';
import { Input } from '../../src/components/ui/Input';
import { ScreenLayout } from '../../src/components/ui/ScreenLayout';
import { BORDER_RADIUS, COLORS, FONT_SIZE, SPACING } from '../../src/constants/theme';
import { useHabits } from '../../src/hooks/useHabits';

const EMOJIS = ['💧', '🧘', '📚', '🏃', '🍎', '💤', '💻', '🎨'];
const COLORS_PICKER = ['#6C63FF', '#FF6584', '#00B894', '#FDCB6E', '#0984E3'];

export default function CreateHabit() {
    const router = useRouter();
    const { addHabit } = useHabits();

    const [title, setTitle] = useState('');
    const [selectedEmoji, setSelectedEmoji] = useState(EMOJIS[0]);
    const [selectedColor, setSelectedColor] = useState(COLORS_PICKER[0]);

    const handleSave = () => {
        if (!title.trim()) return;

        addHabit({
            title,
            emoji: selectedEmoji,
            color: selectedColor,
            type: 'simple',
            frequency: 'daily',
        });
        router.back();
    };

    return (
        <ScreenLayout>
            <View style={styles.header}>
                <Text style={styles.title}>New Habit</Text>
                <TouchableOpacity onPress={() => router.back()}>
                    <Text style={styles.close}>Close</Text>
                </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
                <Input
                    label="Habit Name"
                    placeholder="e.g. Drink Water"
                    value={title}
                    onChangeText={setTitle}
                />

                <Text style={styles.label}>Icon</Text>
                <View style={styles.row}>
                    {EMOJIS.map(emoji => (
                        <TouchableOpacity
                            key={emoji}
                            style={[styles.emojiItem, selectedEmoji === emoji && styles.selectedItem]}
                            onPress={() => setSelectedEmoji(emoji)}
                        >
                            <Text style={styles.emojiText}>{emoji}</Text>
                        </TouchableOpacity>
                    ))}
                </View>

                <Text style={styles.label}>Color</Text>
                <View style={styles.row}>
                    {COLORS_PICKER.map(color => (
                        <TouchableOpacity
                            key={color}
                            style={[
                                styles.colorItem,
                                { backgroundColor: color },
                                selectedColor === color && styles.selectedColorItem
                            ]}
                            onPress={() => setSelectedColor(color)}
                        />
                    ))}
                </View>
            </ScrollView>

            <View style={styles.footer}>
                <Button title="Create Habit" onPress={handleSave} />
            </View>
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
    title: {
        fontSize: FONT_SIZE.l,
        fontWeight: 'bold',
        color: COLORS.text,
    },
    close: {
        fontSize: FONT_SIZE.m,
        color: COLORS.primary,
    },
    label: {
        fontSize: FONT_SIZE.s,
        color: COLORS.text,
        marginBottom: SPACING.s,
        fontWeight: '500',
        marginTop: SPACING.m,
    },
    row: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: SPACING.s,
    },
    emojiItem: {
        width: 44,
        height: 44,
        borderRadius: BORDER_RADIUS.m,
        backgroundColor: COLORS.surface,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 2,
        borderColor: 'transparent',
    },
    selectedItem: {
        borderColor: COLORS.primary,
    },
    emojiText: {
        fontSize: 24,
    },
    colorItem: {
        width: 40,
        height: 40,
        borderRadius: 20,
        borderWidth: 2,
        borderColor: 'transparent',
    },
    selectedColorItem: {
        borderColor: COLORS.text,
    },
    footer: {
        marginTop: SPACING.xl,
        marginBottom: SPACING.l,
    },
});
