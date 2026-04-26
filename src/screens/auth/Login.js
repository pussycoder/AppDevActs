import { useState } from 'react';
import { Alert, Text, TouchableOpacity, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import CustomButton from '../../components/CustomButton';
import CustomTextInput from '../../components/CustomTextInput';
import { userLogin } from '../../app/actions';
import { ROUTES } from '../../utils';

const Login = () => {
  const [emailAdd, setEmailAdd] = useState('');
  const [password, setPassword] = useState('');
  const dispatch = useDispatch();
  const { isLoading, error } = useSelector(s => s.auth);
  const navigation = useNavigation();

  const handleLogin = () => {
    if (!emailAdd || !password) {
      Alert.alert('Incorrect Credentials', 'Please fill in all fields');
      return;
    }
    console.log('[Login] dispatch userLogin', { email: emailAdd });
    dispatch(userLogin({ email: emailAdd, password }));
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#0a0a0a' }}>
      <Text style={{ color: '#c23b22', fontSize: 24, fontWeight: '800', letterSpacing: 2, textTransform: 'uppercase' }}>
        Welcome to DOTA 2!
      </Text>
      <Text style={{ color: '#888888', marginBottom: 16 }}>
        hell you can never imagine
      </Text>

      {error && (
        <Text style={{ color: '#ff4444', marginTop: 8, marginBottom: 4 }}>
          {error}
        </Text>
      )}

      <View style={{ alignItems: 'center', justifyContent: 'center', width: '100%' }}>
        <CustomTextInput
          label={'Email Address'}
          placeholder={'Enter your email'}
          value={val => setEmailAdd(val)}
          containerStyle={{
            width: '100%',
            marginBottom: 10,
          }}
          labelStyle={{
            fontSize: 15,
            fontWeight: '500',
            color: '#c23b22',
          }}
          textStyle={{
            fontSize: 15,
            borderRadius: 6,
            color: '#ffffff',
            backgroundColor: '#1a1a1a',
            borderColor: '#c23b22',
            borderWidth: 1,
          }}
        />
        <CustomTextInput
          label={'Password'}
          placeholder={'Enter your password'}
          value={val => setPassword(val)}
          containerStyle={{
            width: '100%',
          }}
          labelStyle={{
            fontSize: 15,
            fontWeight: '500',
            color: '#c23b22',
          }}
          textStyle={{
            fontSize: 15,
            borderRadius: 6,
            color: '#ffffff',
            backgroundColor: '#1a1a1a',
            borderColor: '#c23b22',
            borderWidth: 1,
          }}
        />
      </View>

      <View style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}>
        <CustomButton
          label={isLoading ? 'Signing in...' : 'Sign In'}
          containerStyle={{
            margin: 20,
            width: '50%',
            backgroundColor: '#c23b22',
            borderRadius: 6,
            borderWidth: 1,
            borderColor: '#e84c2b',
          }}
          textStyle={{
            color: '#ffffff',
            textAlign: 'center',
            fontWeight: '800',
            fontSize: 20,
            letterSpacing: 1,
            textTransform: 'uppercase',
          }}
          onPress={handleLogin}
          disabled={isLoading}
        />
      </View>

      <View style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}>
        <Text style={{ color: '#888888' }}>Already have an account?</Text>
        <TouchableOpacity
          style={{ marginLeft: 5 }}
          onPress={() => navigation.navigate(ROUTES.REGISTER)}
        >
          <Text style={{ color: '#c23b22', fontWeight: '600' }}>Log in</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Login;


