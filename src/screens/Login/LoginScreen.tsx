import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../../navigation/AppNavigator';
import { useIsFocused } from '@react-navigation/native'; // Importação do gancho de foco

type Props = {
  navigation: StackNavigationProp<RootStackParamList, 'Login'>;
};

export default function LoginScreen({ navigation }: Props) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const isFocused = useIsFocused(); // Monitora se a tela está ativa no ecrã

  // Esse efeito limpa os campos sempre que a tela de login aparecer novamente
  useEffect(() => {
    if (isFocused) {
      setEmail('');
      setPassword('');
    }
  }, [isFocused]);

  const handleLogin = () => {
    if (email.trim() === '' || password.trim() === '') {
      Alert.alert(
        'Campos Incompletos', 
        'Por favor, preencha o seu e-mail e senha para acessar o Atelier Lillium.'
      );
      return;
    }

    // Em vez de acumular telas na pilha, resetamos o histórico.
    // O Dashboard passa a ser a única tela ativa da sessão atual.
    navigation.reset({
      index: 0,
      routes: [{ name: 'Dashboard' }],
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bem-vindo de volta!</Text>
      
      <View style={styles.inputGroup}>
        <Text style={styles.label}>E-mail</Text>
        <TextInput
          style={styles.input}
          placeholder="exemplo@email.com"
          placeholderTextColor="#737380"
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
        />
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>Senha</Text>
        <TextInput
          style={styles.input}
          placeholder="Sua senha secreta"
          placeholderTextColor="#737380"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />
      </View>

      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Entrar</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
        <Text style={styles.backText}>Voltar para o Início</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121214', padding: 24, justifyContent: 'center' },
  title: { color: '#FFFFFF', fontSize: 28, fontWeight: 'bold', marginBottom: 40 },
  inputGroup: { marginBottom: 20 },
  label: { color: '#A8A8B3', marginBottom: 8, fontSize: 14 },
  input: { backgroundColor: '#1E1E24', color: '#FFFFFF', padding: 16, borderRadius: 8, fontSize: 16 },
  button: { backgroundColor: '#9B5DE5', padding: 16, borderRadius: 8, alignItems: 'center', marginTop: 20 },
  buttonText: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 16 },
  backButton: { marginTop: 32, alignItems: 'center' },
  backText: { color: '#A8A8B3', fontSize: 14 }
});