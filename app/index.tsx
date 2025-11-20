import { Redirect } from 'expo-router';

export default function Index() {
    // TODO: Check if user has completed onboarding
    const hasCompletedOnboarding = false;

    if (!hasCompletedOnboarding) {
        return <Redirect href="/onboarding" />;
    }

    return <Redirect href="/(tabs)" />;
}
