import React, { useState } from 'react';

import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet
} from 'react-native';

import * as ImagePicker from 'expo-image-picker';
import perfil from './assets/perfilkratos.jpg';

export default function PerfilScreen({ route }) {

  const {
    email,
    senha,
    favoritos
  } = route.params;

  return (

    <View style={styles.container}>
      <View style={styles.quadro}>

        <Text style={styles.titulo}>
          PERFIL
        </Text>

        <Image
          source={perfil}
          style={styles.imagem}
        />

        <Text style={styles.texto}>
          Email: {email}
        </Text>

        <Text style={styles.texto}>
          Senha: {senha}
        </Text>

        <Text style={styles.texto}>
          Jogos Favoritados: {favoritos}
        </Text>

      </View>
    </View>

  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#107c10'
  },

  quadro: {
    width: '85%',
    backgroundColor: '#fff',
    padding: 25,
    borderRadius: 20,
    alignItems: 'center',
    elevation: 10
  },

  titulo: {
    fontSize: 35,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#107c10'
  },

  imagem: {
    width: 180,
    height: 180,
    borderRadius: 100,
    marginBottom: 20
  },

  texto: {
    fontSize: 20,
    marginBottom: 10,
    color: '#333'
  },
  
});