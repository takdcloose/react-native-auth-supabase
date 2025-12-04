import { useState } from 'react';
import { View, Text, Alert } from 'react-native';
import { Button, ButtonText } from '@/components/ui/button';
import { Input, InputField } from '@/components/ui/input';
import { Box } from '@/components/ui/box';
import { Center } from '@/components/ui/center';
import { Link, LinkText } from '@/components/ui/link';
import { useNavigation } from '@react-navigation/native';
import { supabase } from '@/src/lib/supabase';


export default function LoginScreen() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [checkEmail, setCheckEmail] = useState(false);
  const navigation = useNavigation();

  const handleSignUp = async () => {
    setLoading(true);
    if (password !== confirmPassword) {
      Alert.alert('Sign Up error:', 'Passwords do not match');
      setLoading(false);
      return;
    }
    const { data: { session }, error } = await supabase.auth.signUp({
      email: email,
      password: password,
    });

    if (error) {
      Alert.alert('Sign Up error:', error.message);
    }
    if (!session) {
      setCheckEmail(true);
    }
    setLoading(false);
  };
  return (
    <Center>
      <Box className="p-5 w-full rounded-lg">
        <Text>Login Screen</Text>
        <Input className="my-2">
          <InputField className="text-black border-2 border-gray-500" placeholder="Email" value={email} onChangeText={setEmail} />
        </Input>
        <Input className="my-2">
          <InputField className="text-black border-2 border-gray-500" placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry />
        </Input>
        <Input className="my-2">
          <InputField className="text-black border-2 border-gray-500" placeholder="Confirm Password" value={confirmPassword} onChangeText={setConfirmPassword} secureTextEntry />
        </Input>
        <Button className="my-2" onPress={handleSignUp} disabled={loading}>
          <ButtonText>Sign Up</ButtonText>
        </Button>
        {checkEmail && <Text>Check your inbox for email verification</Text>}
        <Link onPress={() => navigation.goBack()} >
          <LinkText className="mt-3 text-blue-500 text-center justify-center">Back to Login</LinkText>
        </Link>
      </Box>
    </Center>
  );
}
