import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  ScrollView
} from 'react-native';

import perfil from './assets/perfilkratos.jpg';
import gta from './assets/gta.png';
import minecraft from './assets/minecraft.png';
import fifa from './assets/fifa.png';

export default function HomeScreen({ navigation, route }) {

  const { email, senha } = route.params;

  const [favoritos, setFavoritos] = useState([]);
  const [jogoDestaque, setJogoDestaque] = useState('GTA V');

  const jogos = [
    {
      nome: 'GTA V',
      imagem: gta
    },
    {
      nome: 'Minecraft',
      imagem: minecraft
    },
    {
      nome: 'FIFA 24',
      imagem: fifa
    }
  ];

  function favoritar(nomeJogo) {

    if (favoritos.includes(nomeJogo)) {

      setFavoritos(
        favoritos.filter(item => item !== nomeJogo)
      );

    } else {

      setFavoritos([
        ...favoritos,
        nomeJogo
      ]);

    }
  }

  return (

    <ScrollView style={styles.container}>

      <View style={styles.topo}>

        <View>

          <Text style={styles.titulo}>
            Xbox Games
          </Text>

          <Text style={styles.descricao}>
            Descubra os jogos mais populares da plataforma.
          </Text>

          <Text style={styles.contador}>
            ⭐ Favoritos: {favoritos.length}
          </Text>

          <Text style={styles.destaque}>
            🔥 Em alta: {jogoDestaque}
          </Text>

        </View>
        <TouchableOpacity
          style={styles.botaoPerfil}
          onPress={() =>
            navigation.navigate('Perfil', {
              email,
              senha,
              favoritos: favoritos.length
            })
          }
        >

          <Image
            source={perfil}
            style={styles.imagemPerfil}
          />

        </TouchableOpacity>

      </View>

      {jogos.map((jogo) => (

        <TouchableOpacity
          key={jogo.nome}
          style={styles.card}
          activeOpacity={0.9}
          onPress={() => setJogoDestaque(jogo.nome)}
        >

          <Image
            source={jogo.imagem}
            style={styles.imagem}
          />

          <View style={styles.infoCard}>

            <Text style={styles.nomeJogo}>
              {jogo.nome}
            </Text>

            <TouchableOpacity
              style={styles.botaoFavorito}
              onPress={() => favoritar(jogo.nome)}
            >
              <Text style={styles.textoFavorito}>
                {favoritos.includes(jogo.nome)
                  ? 'Favoritado'
                  : 'Favoritar'}
              </Text>
            </TouchableOpacity>

          </View>

        </TouchableOpacity>

      ))}

    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#107c10',
    padding: 20
  },

  topo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 30
  },

  titulo: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#fff'
  },

  descricao: {
    color: '#d1fae5',
    marginTop: 5,
    width: 250
  },

  contador: {
    color: '#fff',
    fontWeight: 'bold',
    marginTop: 10
  },

  destaque: {
    color: '#fff',
    marginTop: 5,
    fontWeight: 'bold'
  },

  botaoPerfil: {
    alignSelf: 'flex-start'
  },

  imagemPerfil: {
    width: 55,
    height: 55,
    borderRadius: 30,
    borderWidth: 2,
    borderColor: '#fff'
  },

  card: {
    backgroundColor: 'white',
    borderRadius: 20,
    marginBottom: 20,
    padding: 15,
    alignItems: 'center'
  },

  imagem: {
    width: '100%',
    height: 220,
    resizeMode: 'contain'
  },

  infoCard: {
    padding: 15
  },

  nomeJogo: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#107c10'
  },

  botaoFavorito: {
    backgroundColor: '#107c10',
    marginTop: 10,
    padding: 10,
    borderRadius: 10,
    alignItems: 'center'
  },

  textoFavorito: {
    color: '#fff',
    fontWeight: 'bold'
  }

});