import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ImageBackground
} from 'react-native';

export default function LoginScreen({ navigation }) {

  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  function entrar() {

    if (email === 'talita@gmail.com' && senha === '1234') {

      navigation.navigate('Home', {
        email,
        senha
      });

    } else {
      alert('Acesso Negado');
    }
  }

  return (

       <ImageBackground
  source={require('./assets/700227.jpg')}
  style={styles.background}
  resizeMode="cover"
    >

      <View style={styles.overlay}>

        <View style={styles.container}>

          <Text style={styles.titulo}>
            Xbox Login
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Email"
            value={email}
            onChangeText={setEmail}
          />

          <TextInput
            style={styles.input}
            placeholder="Senha"
            secureTextEntry
            value={senha}
            onChangeText={setSenha}
          />

          <TouchableOpacity
            style={styles.botao}
            onPress={entrar}
          >
            <Text style={styles.textoBotao}>
              Entrar
            </Text>
          </TouchableOpacity>

        </View>

      </View>

    </ImageBackground>
  );
}

const styles = StyleSheet.create({

  background: {
    flex: 1
  },

  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.35)'
  },

  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },

  titulo: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 30
  },

  input: {
    width: '80%',
    height: 50,
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingLeft: 15,
    marginBottom: 15,
    fontSize: 18
  },

  botao: {
    width: '80%',
    height: 50,
    backgroundColor: '#107c10',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10
  },

  textoBotao: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold'
  }

});