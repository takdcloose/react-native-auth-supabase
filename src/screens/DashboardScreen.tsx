import { View, Text } from 'react-native';
import { Button, ButtonText } from '@/components/ui/button';
import { useAuth } from '@/src/provider/AuthProvider';

export default function DashboardScreen() {
    const { session, signOut } = useAuth();

    return (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
            {session?.user && (
                <>
                    <Text>Email: {session.user.email}</Text>
                    <Text>User ID: {session.user.id}</Text>
                </>
            )}
            <Button onPress={signOut}>
                <ButtonText>Logout</ButtonText>
            </Button>
        </View>
    );
}
