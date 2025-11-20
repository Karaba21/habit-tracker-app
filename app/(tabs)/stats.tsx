import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { ScreenLayout } from '../../src/components/ui/ScreenLayout';
import { COLORS, FONT_SIZE } from '../../src/constants/theme';

export default function StatsScreen() {
    return (
        <ScreenLayout>
            <Text style={styles.title}>Statistics</Text>
            <View style={styles.placeholder}>
                <Text style={styles.text}>Charts and analytics coming soon...</Text>
            </View>
        </ScreenLayout>
    );
}

const styles = StyleSheet.create({
    title: {
        fontSize: FONT_SIZE.xl,
        fontWeight: 'bold',
        color: COLORS.text,
        marginTop: 20,
        marginBottom: 20,
    },
    placeholder: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    text: {
        color: COLORS.textSecondary,
    },
});
