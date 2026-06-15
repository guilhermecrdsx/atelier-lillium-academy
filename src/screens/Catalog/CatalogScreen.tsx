import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image } from 'react-native';

// Adicionamos a propriedade "image" com o require() chamando as imagens locais
const DATA_CURSOS = [
  { id: '1', title: 'Costura Criativa: Do Zero ao Vestido', cat: 'Artesanato', price: 'R$ 250,00', image: require('../../../assets/curso-costura.jpg') },
  { id: '2', title: 'Movelaria Artesanal com Resina', cat: 'Profissional', price: 'R$ 300,00', image: require('../../../assets/curso-resina.jpg') },
  { id: '3', title: 'Gestão Financeira para Ateliês', cat: 'Profissional', price: 'R$ 250,00', image: require('../../../assets/curso-gestao.jpg') },
  { id: '4', title: 'Cerâmica Básica e Modelagem', cat: 'Artesanato', price: 'R$ 200,00', image: require('../../../assets/curso-ceramica.jpg') },
  { id: '5', title: 'Sabonetes e Cosméticos Naturais', cat: 'Caseiro', price: 'R$ 150,00', image: require('../../../assets/curso-sabonetes.jpg') },
];

export default function CatalogScreen({ navigation }: any) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Nossos Cursos</Text>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backText}>Voltar</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={DATA_CURSOS}
        keyExtractor={item => item.id}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <View style={styles.card}>
            {/* Nova tag de Imagem renderizando a foto correspondente do curso */}
            <Image source={item.image} style={styles.cardImage} />
            
            <View style={styles.cardContent}>
              <View style={styles.badge}><Text style={styles.badgeText}>{item.cat}</Text></View>
              <Text style={styles.cardTitle}>{item.title}</Text>
              <View style={styles.footer}>
                <Text style={styles.price}>{item.price}</Text>
                <TouchableOpacity 
                    style={styles.btnSmall} 
                    onPress={() => navigation.navigate('CourseDetail', { course: item })}>
                    <Text style={styles.btnSmallText}>Saber mais</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121214', padding: 24, paddingTop: 60 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
  title: { color: '#FFFFFF', fontSize: 24, fontWeight: 'bold' },
  backText: { color: '#F4A8CA', fontSize: 16 },
  
  // O card principal agora tem overflow hidden para arredondar a imagem no topo
  card: { backgroundColor: '#1E1E24', borderRadius: 12, marginBottom: 24, overflow: 'hidden', borderWidth: 1, borderColor: '#29292E' },
  cardImage: { width: '100%', height: 160, backgroundColor: '#29292E' },
  
  // O conteúdo de texto recebe a borda lateral púrpura
  cardContent: { padding: 20, borderLeftWidth: 4, borderLeftColor: '#9B5DE5' },
  
  badge: { backgroundColor: 'rgba(155, 93, 229, 0.2)', alignSelf: 'flex-start', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 4, marginBottom: 8 },
  badgeText: { color: '#9B5DE5', fontSize: 10, fontWeight: 'bold', textTransform: 'uppercase' },
  cardTitle: { color: '#FFFFFF', fontSize: 18, fontWeight: 'bold', marginBottom: 16 },
  footer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  price: { color: '#F4A8CA', fontSize: 18, fontWeight: 'bold' },
  btnSmall: { backgroundColor: '#F4A8CA', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 4 },
  btnSmallText: { color: '#121214', fontSize: 12, fontWeight: 'bold' }
});