import { createNativeStackNavigator } from "@react-navigation/native-stack";
import LoginScreen from "@/src/screens/LoginScreen";
import DashboardScreen from "@/src/screens/DashboardScreen";
import { createStaticNavigation } from "@react-navigation/native";
import { useAuth } from "@/src/provider/AuthProvider";
import { View, ActivityIndicator } from "react-native";

// 認証済み用のナビゲーター
const AuthenticatedStack = createNativeStackNavigator({
    screenOptions: {
        headerStyle: { backgroundColor: 'skyblue' },
        headerTitleAlign: 'center',
    },
    initialRouteName: "Dashboard",
    screens: {
        Dashboard: {
            screen: DashboardScreen,
        },
    },
});

// 未認証用のナビゲーター
const UnauthenticatedStack = createNativeStackNavigator({
    screenOptions: {
        headerStyle: { backgroundColor: 'skyblue' },
        headerTitleAlign: 'center',
    },
    initialRouteName: "Login",
    screens: {
        Login: {
            screen: LoginScreen,
            options: {
                title: 'Login',
            },
        },
    },
});

const AuthenticatedNavigations = createStaticNavigation(AuthenticatedStack);
const UnauthenticatedNavigations = createStaticNavigation(UnauthenticatedStack);

export default function Navigation() {
    const { session, loading } = useAuth();

    if (loading) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <ActivityIndicator size="large" />
            </View>
        );
    }

    return session ? <AuthenticatedNavigations /> : <UnauthenticatedNavigations />;
}