import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView, Dimensions, TextInput } from 'react-native';

const { width } = Dimensions.get('window');

const MY_COURSES = [
  { id: '1', title: 'Costura Criativa: Do Zero ao Vestido', progress: 0.8, image: require('../../../assets/curso-costura.jpg') },
  { id: '2', title: 'Movelaria Artesanal com Resina', progress: 0.15, image: require('../../../assets/curso-resina.jpg') },
];

export default function DashboardScreen({ navigation }: any) {
  const [userName, setUserName] = useState('Maria Oliveira');
  const [isEditing, setIsEditing] = useState(false);

  const toggleEdit = () => {
    setIsEditing(!isEditing);
  };

  // Nova função de encerramento de sessão
  const handleLogout = () => {
    // Destrói o estado do Dashboard e reconstrói a pilha começando do zero na Home
    navigation.reset({
      index: 0,
      routes: [{ name: 'Home' }],
    });
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      
      {/* Botão de Logout chamando a função de encerramento */}
      <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
        <Text style={styles.logoutText}>Sair</Text>
      </TouchableOpacity>

      <View style={styles.profileHeader}>
        <View style={styles.avatarContainer}>
          <Image 
             source={{ uri: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200' }} 
             style={styles.avatar} 
          />
          <TouchableOpacity style={styles.editPhotoBtn}>
             <Text style={styles.editPhotoIcon}>📸</Text>
          </TouchableOpacity>
        </View>

        {isEditing ? (
          <TextInput
            style={styles.nameInput}
            value={userName}
            onChangeText={setUserName}
            autoFocus
            selectTextOnFocus
          />
        ) : (
          <Text style={styles.userName}>{userName}</Text>
        )}

        <Text style={styles.userBio}>Apaixonada por costura e artesanato sustentável. Aluna Lillium desde 2026.</Text>
        
        <TouchableOpacity 
          style={[styles.editProfileBtn, isEditing && styles.saveProfileBtn]} 
          onPress={toggleEdit}
        >
          <Text style={[styles.editProfileText, isEditing && styles.saveProfileText]}>
            {isEditing ? 'Salvar Alterações' : 'Editar Perfil'}
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Meus Cursos</Text>
        
        {MY_COURSES.map(course => (
          <View key={course.id} style={styles.courseCard}>
            <Image source={course.image} style={styles.courseImg} />
            <View style={styles.courseInfo}>
              <Text style={styles.courseTitle}>{course.title}</Text>
              <View style={styles.progressContainer}>
                <View style={[styles.progressBar, { width: `${course.progress * 100}%` }]} />
              </View>
              <Text style={styles.progressText}>{Math.round(course.progress * 100)}% concluído</Text>
            </View>
            <TouchableOpacity style={styles.playBtn}>
              <Text style={styles.playText}>▶</Text>
            </TouchableOpacity>
          </View>
        ))}
      </View>

      <TouchableOpacity style={styles.catalogLink} onPress={() => navigation.navigate('Catalog')}>
        <Text style={styles.catalogLinkText}>Explorar novos cursos →</Text>
      </TouchableOpacity>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121214' },
  content: { padding: 24, paddingTop: 60, paddingBottom: 40 },
  logoutBtn: { alignSelf: 'flex-end', marginBottom: 20 },
  logoutText: { color: '#F4A8CA', fontWeight: 'bold' },
  
  profileHeader: { alignItems: 'center', marginBottom: 40 },
  avatarContainer: { position: 'relative', marginBottom: 20 },
  avatar: { width: 120, height: 120, borderRadius: 60, borderWidth: 3, borderColor: '#9B5DE5' },
  editPhotoBtn: { position: 'absolute', bottom: 0, right: 0, backgroundColor: '#F4A8CA', width: 36, height: 36, borderRadius: 18, justifyContent: 'center', alignItems: 'center', borderWidth: 3, borderColor: '#121214' },
  editPhotoIcon: { fontSize: 16 },
  
  userName: { color: '#FFFFFF', fontSize: 24, fontWeight: 'bold', marginBottom: 8 },
  nameInput: { color: '#FFFFFF', fontSize: 24, fontWeight: 'bold', marginBottom: 8, backgroundColor: '#1E1E24', paddingHorizontal: 16, paddingVertical: 4, borderRadius: 8, borderWidth: 1, borderColor: '#9B5DE5', textAlign: 'center', width: '80%' },
  
  userBio: { color: '#A8A8B3', fontSize: 14, textAlign: 'center', paddingHorizontal: 20, lineHeight: 20 },
  
  editProfileBtn: { marginTop: 20, borderWidth: 1, borderColor: '#9B5DE5', paddingVertical: 8, paddingHorizontal: 24, borderRadius: 20 },
  editProfileText: { color: '#9B5DE5', fontWeight: 'bold', fontSize: 14 },
  
  saveProfileBtn: { backgroundColor: '#9B5DE5' },
  saveProfileText: { color: '#FFFFFF' },

  section: { marginTop: 20 },
  sectionTitle: { color: '#FFFFFF', fontSize: 20, fontWeight: 'bold', marginBottom: 20 },
  courseCard: { backgroundColor: '#1E1E24', borderRadius: 12, padding: 12, flexDirection: 'row', alignItems: 'center', marginBottom: 16, borderWidth: 1, borderColor: '#29292E' },
  courseImg: { width: 60, height: 60, borderRadius: 8 },
  courseInfo: { flex: 1, marginLeft: 16 },
  courseTitle: { color: '#FFFFFF', fontSize: 14, fontWeight: 'bold', marginBottom: 8 },
  progressContainer: { height: 6, backgroundColor: '#29292E', borderRadius: 3, width: '100%', marginBottom: 4 },
  progressBar: { height: 6, backgroundColor: '#F4A8CA', borderRadius: 3 },
  progressText: { color: '#737380', fontSize: 11 },
  playBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(244, 168, 202, 0.1)', justifyContent: 'center', alignItems: 'center', marginLeft: 10 },
  playText: { color: '#F4A8CA', fontSize: 18 },

  catalogLink: { marginTop: 20, alignItems: 'center' },
  catalogLinkText: { color: '#F4A8CA', fontSize: 16, fontWeight: 'bold' }
});