import React from 'react';
import { SafeAreaView, StatusBar, StyleSheet, View, ViewStyle } from 'react-native';
import { COLORS } from '../../constants/theme';

interface ScreenLayoutProps {
    children: React.ReactNode;
    style?: ViewStyle;
    withSafeArea?: boolean;
}

export const ScreenLayout: React.FC<ScreenLayoutProps> = ({
    children,
    style,
    withSafeArea = true
}) => {
    const Container = withSafeArea ? SafeAreaView : View;

    return (
        <Container style={[styles.container, style]}>
            <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
            <View style={styles.content}>
                {children}
            </View>
        </Container>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    content: {
        flex: 1,
        paddingHorizontal: 20,
    },
});
