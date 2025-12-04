import { createNativeStackNavigator } from "@react-navigation/native-stack";
import LoginScreen from "@/src/screens/LoginScreen";
import SignUpScreen from "@/src/screens/SignUpScreen";
import DashboardScreen from "@/src/screens/DashboardScreen";
import { createStaticNavigation } from "@react-navigation/native";
import { useAuth } from "@/src/provider/AuthProvider";
import { View, ActivityIndicator } from "react-native";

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
        SignUp: {
            screen: SignUpScreen,
            options: {
                title: 'Sign Up',
            }
        }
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