import { View, Text } from 'react-native';
import { Button, ButtonText } from '@/components/ui/button';
import { useAuth } from '@/src/provider/AuthProvider';

export default function DashboardScreen() {
    const { signOut } = useAuth();

    return (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
            <Text>Dashboard Screen</Text>
            <Text>ログイン済みです</Text>
            <Button onPress={signOut}>
                <ButtonText>ログアウト</ButtonText>
            </Button>
        </View>
    );
}
