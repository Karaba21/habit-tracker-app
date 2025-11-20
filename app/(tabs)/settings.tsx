import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Button } from '../../src/components/ui/Button';
import { ScreenLayout } from '../../src/components/ui/ScreenLayout';
import { COLORS, FONT_SIZE, SPACING } from '../../src/constants/theme';

export default function SettingsScreen() {
    return (
        <ScreenLayout>
            <Text style={styles.title}>Settings</Text>

            <View style={styles.section}>
                <Button title="Theme: Light" variant="outline" onPress={() => { }} style={styles.button} />
                <Button title="Notifications" variant="outline" onPress={() => { }} style={styles.button} />
                <Button title="Export Data" variant="outline" onPress={() => { }} style={styles.button} />
                <Button title="About" variant="ghost" onPress={() => { }} style={styles.button} />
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
    section: {
        gap: SPACING.m,
    },
    button: {
        justifyContent: 'flex-start',
    },
});
