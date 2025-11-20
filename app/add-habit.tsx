import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useHabits } from '@/hooks/useHabits';
import { cn } from '@/lib/utils';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, TextInput, View } from 'react-native';

export default function AddHabitScreen() {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const { addHabit } = useHabits();
    const router = useRouter();

    const handleSave = async () => {
        if (!title.trim()) return;
        await addHabit({
            title,
            description,
            emoji: '📝',
            color: '#FF6B6B',
            type: 'simple',
            frequency: 'daily',
        });
        router.back();
    };

    return (
        <ThemedView className="flex-1 p-6 pt-8">
            <View className="mb-8">
                <ThemedText type="subtitle" className="mb-3 ml-1">Name</ThemedText>
                <TextInput
                    className="bg-secondary/50 text-foreground p-5 rounded-2xl text-lg border border-transparent focus:border-primary transition-all"
                    placeholder="e.g., Drink Water"
                    placeholderTextColor="#94a3b8"
                    value={title}
                    onChangeText={setTitle}
                    autoFocus
                    selectionColor="#7c3aed"
                />
            </View>

            <View className="mb-8">
                <ThemedText type="subtitle" className="mb-3 ml-1">Description <ThemedText className="text-muted-foreground text-sm font-normal">(Optional)</ThemedText></ThemedText>
                <TextInput
                    className="bg-secondary/50 text-foreground p-5 rounded-2xl text-lg border border-transparent focus:border-primary transition-all min-h-[120px]"
                    placeholder="e.g., 8 glasses a day"
                    placeholderTextColor="#94a3b8"
                    value={description}
                    onChangeText={setDescription}
                    multiline
                    textAlignVertical="top"
                    selectionColor="#7c3aed"
                />
            </View>

            <Pressable
                onPress={handleSave}
                disabled={!title.trim()}
                className={cn(
                    "bg-primary p-5 rounded-2xl items-center mt-auto mb-8 shadow-lg shadow-primary/30 active:scale-95 transition-all",
                    !title.trim() && "opacity-50 shadow-none"
                )}
            >
                <ThemedText className="text-primary-foreground font-bold text-xl tracking-wide">
                    Create Habit
                </ThemedText>
            </Pressable>
        </ThemedView>
    );
}
