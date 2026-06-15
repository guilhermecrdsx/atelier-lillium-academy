import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image, Dimensions } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../../navigation/AppNavigator';

const { width } = Dimensions.get('window');

type Props = {
  navigation: StackNavigationProp<RootStackParamList, 'Home'>;
};

// Imagens dos cursos do Carrossel
const CAROUSEL_IMAGES = [
  require('../../../assets/curso-costura.jpg'),
  require('../../../assets/curso-resina.jpg'),
  require('../../../assets/curso-gestao.jpg'),
  require('../../../assets/curso-ceramica.jpg'),
  require('../../../assets/curso-sabonetes.jpg'),
];

export default function HomeScreen({ navigation }: Props) {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.logoTextContainer}>
          <Text style={styles.logoTitle}>Atelier Lillium</Text>
        </View>
        <TouchableOpacity style={styles.loginButton} onPress={() => navigation.navigate('Login')}>
          <Text style={styles.loginButtonText}>Entrar</Text>
        </TouchableOpacity>
      </View>

      {/* Hero Section */}
      <View style={styles.hero}>
        <Image 
          source={require('../../../assets/logo.png')} 
          style={styles.logoImage}
          resizeMode="contain"
        />

        <Text style={styles.title}>
          Transforme sua paixão em <Text style={styles.highlight}>arte e profissão</Text>.
        </Text>
        <Text style={styles.subtitle}>
          Cursos de artesanato, produção caseira e gestão para criativos.
        </Text>
        
        <TouchableOpacity 
          style={styles.buttonPrimary} 
          onPress={() => navigation.navigate('Register')}
        >
          <Text style={styles.buttonText}>Começar Agora</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.buttonSecondary} 
          onPress={() => navigation.navigate('Catalog')}
        >
          <Text style={styles.buttonSecondaryText}>Ver cursos disponíveis</Text>
        </TouchableOpacity>
      </View>

      {/* Carrossel */}
      <View style={styles.carouselContainer}>
        <Text style={styles.sectionTitle}>Conheça nossa Academy</Text>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          pagingEnabled
          snapToAlignment="center"
        >
          {CAROUSEL_IMAGES.map((img, index) => (
            <Image 
              key={index}
              source={img}
              style={styles.carouselImage}
            />
          ))}
        </ScrollView>
      </View>

      {/* Container Motivacional */}
      <View style={styles.motivationContainer}>
        <Text style={styles.motivationTitle}>Descubra o poder das suas mãos</Text>
        <Text style={styles.motivationText}>
          O artesanato não é apenas um hobby, é o futuro da economia criativa. 
          No <Text style={styles.boldPink}>Atelier Lillium</Text>, ajudamos você a transformar 
          técnicas manuais em um negócio lucrativo. 
          {"\n\n"}
          Conquiste sua independência financeira e gere uma renda extra fazendo o que você ama. 
          Profissionalize-se com quem entende de arte.
        </Text>
      </View>

      {/* Rodapé com Ícones de Redes Sociais */}
      <View style={styles.footer}>
        <Text style={styles.footerTitle}>Acompanhe a Lillium</Text>
        
        <View style={styles.socialRow}>
          {/* Instagram */}
          <TouchableOpacity style={styles.socialButton}>
            <Image 
              source={require('../../../assets/icon-instagram.png')} 
              style={styles.socialIcon}
              resizeMode="contain"
            />
          </TouchableOpacity>
          
          {/* Facebook */}
          <TouchableOpacity style={styles.socialButton}>
            <Image 
              source={require('../../../assets/icon-facebook.png')} 
              style={styles.socialIcon}
              resizeMode="contain"
            />
          </TouchableOpacity>
          
          {/* YouTube */}
          <TouchableOpacity style={styles.socialButton}>
            <Image 
              source={require('../../../assets/icon-youtube.png')} 
              style={styles.socialIcon}
              resizeMode="contain"
            />
          </TouchableOpacity>
        </View>

        <View style={styles.copyrightContainer}>
          <Text style={styles.copyrightText}>
            © 2026 Atelier Lillium Academy. 
          </Text>
          <Text style={styles.copyrightSubText}>
            Todos os direitos reservados.
          </Text>
        </View>
      </View>

    </ScrollView>
  );
}

// ... (mantenha todo o resto do código igual, mude apenas o final)

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121214' },
  content: { padding: 24, paddingBottom: 60, paddingTop: 50 },
  
  // Header
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 40 },
  logoTextContainer: { borderLeftWidth: 3, borderLeftColor: '#F4A8CA', paddingLeft: 10 },
  logoTitle: { color: '#F4A8CA', fontWeight: 'bold', fontSize: 18 },
  // Novos estilos do botão Entrar no header
  loginButton: { 
    backgroundColor: '#9B5DE5', 
    paddingVertical: 10, 
    paddingHorizontal: 24, 
    borderRadius: 6, // Cantos levemente arredondados, mantendo o formato quadrado
  },
  loginButtonText: { 
    color: '#FFFFFF', 
    fontSize: 16, 
    fontWeight: 'bold' 
  },
  
  // Hero
  hero: { alignItems: 'center', marginBottom: 40 },
  logoImage: { width: 150, height: 150, marginBottom: 20 },
  title: { color: '#FFFFFF', fontSize: 32, fontWeight: 'bold', textAlign: 'center', marginBottom: 16 },
  highlight: { color: '#9B5DE5' },
  subtitle: { color: '#A8A8B3', fontSize: 16, textAlign: 'center', marginBottom: 32 },
  
  // Botões
  buttonPrimary: { backgroundColor: '#F4A8CA', paddingVertical: 16, borderRadius: 8, width: '100%', alignItems: 'center' },
  buttonText: { color: '#121214', fontSize: 16, fontWeight: 'bold' },
  buttonSecondary: { marginTop: 12, paddingVertical: 12, width: '100%', alignItems: 'center', borderWidth: 1, borderColor: 'rgba(244, 168, 202, 0.3)', borderRadius: 8 },
  buttonSecondaryText: { color: '#F4A8CA', fontSize: 14, fontWeight: '600' },

  // Carrossel
  carouselContainer: { marginBottom: 40 },
  sectionTitle: { color: '#FFFFFF', fontSize: 18, fontWeight: 'bold', marginBottom: 16 },
  carouselImage: { width: width - 48, height: 200, borderRadius: 12, marginRight: 10 },

  // Seção Motivacional
  motivationContainer: { backgroundColor: '#1E1E24', padding: 24, borderRadius: 16, borderWidth: 1, borderColor: '#9B5DE5', marginBottom: 40 },
  motivationTitle: { color: '#F4A8CA', fontSize: 20, fontWeight: 'bold', marginBottom: 12 },
  motivationText: { color: '#A8A8B3', fontSize: 15, lineHeight: 22 },
  boldPink: { color: '#F4A8CA', fontWeight: 'bold' },

  // Rodapé
  footer: { alignItems: 'center', borderTopWidth: 1, borderTopColor: '#29292E', paddingTop: 30 },
  footerTitle: { color: '#FFFFFF', fontSize: 14, fontWeight: '600', marginBottom: 20 },
  socialRow: { flexDirection: 'row', gap: 20, marginBottom: 30 },
  socialButton: { 
    width: 45, 
    height: 45, 
    borderRadius: 22.5, 
    backgroundColor: 'rgba(244, 168, 202, 0.1)', 
    borderWidth: 1, 
    borderColor: '#F4A8CA', 
    justifyContent: 'center', 
    alignItems: 'center',
    overflow: 'hidden' // Corta qualquer parte da imagem que tente sair do círculo
  },
  socialIcon: { 
    width: 26, // Aumentei um pouquinho para preencher melhor o botão
    height: 26,
    borderRadius: 13, // Metade do tamanho (26/2) transforma o quadrado num círculo perfeito
  },
  
  copyrightContainer: { alignItems: 'center' },
  copyrightText: { color: '#737380', fontSize: 12 },
  copyrightSubText: { color: '#737380', fontSize: 12, marginTop: 4 }
});