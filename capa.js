import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ImageBackground
} from 'react-native';

export default function StartScreen({ navigation }) {

  return (

   <ImageBackground
  source={require('./assets/700227.jpg')}
  style={styles.background}
  resizeMode="cover"
    >

      <View style={styles.overlay}>
        <View style={styles.container}>

          <Text style={styles.titulo}>
            XBOX GAME PASS
          </Text>

          <Text style={styles.subtitulo}>
            Descubra os melhores jogos da plataforma Xbox
          </Text>

          <TouchableOpacity
            style={styles.botao}
            onPress={() => navigation.navigate('Login')}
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
    backgroundColor: 'rgba(0,0,0,0.45)'
  },

  container: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingBottom: 120,
    paddingHorizontal: 20
  },

  titulo: {
    color: '#fff',
    fontSize: 38,
    fontWeight: 'bold',
    marginBottom: 10
  },

  subtitulo: {
    color: '#fff',
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 40
  },

  botao: {
    backgroundColor: '#107c10',
    paddingVertical: 15,
    paddingHorizontal: 50,
    borderRadius: 12
  },

  textoBotao: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold'
  }

});