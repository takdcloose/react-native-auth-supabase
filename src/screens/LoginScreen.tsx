import { View, Text } from 'react-native';
import { Button, ButtonText } from '@/components/ui/button';
import { supabase } from '@/src/lib/supabase';

export default function LoginScreen() {
    const handleLogin = async () => {
        // テスト用のログイン（実際の実装では適切な認証方法を使用）
        // 例: メール/パスワード、OAuthなど
        const { error } = await supabase.auth.signInWithPassword({
            email: 'test@example.com',
            password: 'password',
        });
        
        if (error) {
            console.error('Login error:', error);
        }
    };

    return (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
            <Text>Login Screen</Text>
            <Button onPress={handleLogin}>
                <ButtonText>ログイン</ButtonText>
            </Button>
        </View>
    );
}
