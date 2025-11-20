import { cn } from '@/lib/utils';
import { Habit } from '@/types';
import { Ionicons } from '@expo/vector-icons';
import { Pressable, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSequence, withSpring } from 'react-native-reanimated';
import { ThemedText } from './themed-text';

import * as Haptics from 'expo-haptics';

interface HabitCardProps {
    habit: Habit;
    onToggle: (id: string) => void;
}

export function HabitCard({ habit, onToggle }: HabitCardProps) {
    const isCompleted = habit.completedDates.includes(new Date().toISOString().split('T')[0]);
    const scale = useSharedValue(1);

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [{ scale: scale.value }],
    }));

    const handlePress = () => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        scale.value = withSequence(
            withSpring(0.95),
            withSpring(1)
        );
        onToggle(habit.id);
    };

    return (
        <Animated.View style={animatedStyle}>
            <Pressable
                onPress={handlePress}
                className={cn(
                    "flex-row items-center justify-between p-5 mb-4 rounded-3xl border",
                    isCompleted
                        ? "bg-primary/10 border-primary/20"
                        : "bg-white/80 border-white/40 shadow-sm"
                )}
            >
                <View className="flex-1 mr-4">
                    <ThemedText
                        type="defaultSemiBold"
                        className={cn(
                            "text-lg transition-all",
                            isCompleted ? "text-primary line-through opacity-70" : "text-foreground"
                        )}
                    >
                        {habit.title}
                    </ThemedText>
                    {habit.description && (
                        <ThemedText
                            className={cn(
                                "text-sm mt-1.5 leading-relaxed",
                                isCompleted ? "text-primary/60" : "text-muted-foreground"
                            )}
                        >
                            {habit.description}
                        </ThemedText>
                    )}
                </View>

                <View className={cn(
                    "w-10 h-10 rounded-full items-center justify-center border-[2.5px]",
                    isCompleted
                        ? "border-primary bg-primary"
                        : "border-muted-foreground/20 bg-muted/5"
                )}>
                    {isCompleted && (
                        <Ionicons name="checkmark" size={22} color="white" />
                    )}
                </View>
            </Pressable>
        </Animated.View>
    );
}
