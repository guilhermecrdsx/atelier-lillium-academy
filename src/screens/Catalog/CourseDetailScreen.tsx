import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, Dimensions } from 'react-native';
import YoutubePlayer from "react-native-youtube-iframe";

const { width } = Dimensions.get('window');

export default function CourseDetailScreen({ route, navigation }: any) {
  const { course } = route.params;

  // MOCK de aulas (A primeira é grátis, as outras bloqueadas)
  const LESSONS = [
    { id: '1', title: '01. Introdução e Materiais', locked: false, videoId: "COLOQUE_AQUI_O_ID_DO_VIDEO" },
    { id: '2', title: '02. Primeiros Passos Práticos', locked: true },
    { id: '3', title: '03. Técnica Avançada', locked: true },
    { id: '4', title: '04. Acabamento Profissional', locked: true },
  ];

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Botão Voltar */}
      <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
        <Text style={styles.backBtnText}>← Voltar</Text>
      </TouchableOpacity>

      <Image source={course.image} style={styles.mainImage} />

      <View style={styles.infoSection}>
        <View style={styles.badge}><Text style={styles.badgeText}>{course.cat}</Text></View>
        <Text style={styles.title}>{course.title}</Text>
        
        <View style={styles.statsRow}>
          <Text style={styles.price}>{course.price}</Text>
          <Text style={styles.duration}>⏱ 12h de carga horária</Text>
        </View>

        <Text style={styles.description}>
          Aprenda todas as técnicas necessárias para se tornar um profissional de destaque no mercado de {course.cat}. 
          Este curso foi desenhado para quem busca independência financeira através do artesanato de alto nível.
        </Text>
      </View>

      {/* SEÇÃO DE VÍDEOS */}
      <View style={styles.videoSection}>
        <Text style={styles.sectionTitle}>Conteúdo do Curso</Text>
        
        {/* PLAYER DO YOUTUBE (Aula Grátis) */}
        <View style={styles.videoPlayerContainer}>
          <YoutubePlayer
            height={200}
            play={false}
            videoId={LESSONS[0].videoId} // Substitua pelo ID real (ex: "dQw4w9WgXcQ")
          />
          <Text style={styles.videoLabel}>Aula experimental gratuita</Text>
        </View>

        {/* LISTA DE AULAS */}
        {LESSONS.map((lesson) => (
          <View key={lesson.id} style={[styles.lessonItem, lesson.locked && styles.lessonLocked]}>
            <View style={styles.lessonInfo}>
              <Text style={styles.lessonTitle}>{lesson.title}</Text>
              {lesson.locked && <Text style={styles.lockedLabel}>🔒 Conteúdo Bloqueado</Text>}
            </View>
            {!lesson.locked ? (
               <Text style={styles.playIcon}>▶</Text>
            ) : (
               <TouchableOpacity style={styles.buyMinBtn} onPress={() => navigation.navigate('Register')}>
                  <Text style={styles.buyMinBtnText}>Comprar</Text>
               </TouchableOpacity>
            )}
          </View>
        ))}
      </View>

      <TouchableOpacity style={styles.mainBuyBtn} onPress={() => navigation.navigate('Register')}>
        <Text style={styles.mainBuyBtnText}>Adquirir Curso Completo</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121214' },
  content: { paddingBottom: 40 },
  backBtn: { position: 'absolute', top: 50, left: 20, zIndex: 10, backgroundColor: 'rgba(0,0,0,0.5)', padding: 8, borderRadius: 8 },
  backBtnText: { color: '#F4A8CA', fontWeight: 'bold' },
  mainImage: { width: width, height: 250 },
  infoSection: { padding: 24 },
  badge: { backgroundColor: 'rgba(155, 93, 229, 0.2)', alignSelf: 'flex-start', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 4, marginBottom: 12 },
  badgeText: { color: '#9B5DE5', fontSize: 12, fontWeight: 'bold', textTransform: 'uppercase' },
  title: { color: '#FFFFFF', fontSize: 26, fontWeight: 'bold', marginBottom: 12 },
  statsRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  price: { color: '#F4A8CA', fontSize: 22, fontWeight: 'bold' },
  duration: { color: '#A8A8B3', fontSize: 14 },
  description: { color: '#737380', fontSize: 15, lineHeight: 22 },
  videoSection: { padding: 24, borderTopWidth: 1, borderTopColor: '#29292E' },
  sectionTitle: { color: '#FFFFFF', fontSize: 20, fontWeight: 'bold', marginBottom: 20 },
  videoPlayerContainer: { marginBottom: 20, borderRadius: 12, overflow: 'hidden', backgroundColor: '#000' },
  videoLabel: { color: '#F4A8CA', fontSize: 12, textAlign: 'center', padding: 8, fontStyle: 'italic' },
  lessonItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#1E1E24', padding: 16, borderRadius: 12, marginBottom: 12 },
  lessonLocked: { opacity: 0.5 },
  lessonInfo: { flex: 1 },
  lessonTitle: { color: '#FFFFFF', fontSize: 14, fontWeight: '600' },
  lockedLabel: { color: '#9B5DE5', fontSize: 11, marginTop: 4 },
  playIcon: { color: '#F4A8CA', fontSize: 18 },
  buyMinBtn: { backgroundColor: 'rgba(155, 93, 229, 0.2)', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 4 },
  buyMinBtnText: { color: '#9B5DE5', fontSize: 12, fontWeight: 'bold' },
  mainBuyBtn: { backgroundColor: '#F4A8CA', margin: 24, padding: 18, borderRadius: 12, alignItems: 'center' },
  mainBuyBtnText: { color: '#121214', fontSize: 18, fontWeight: 'bold' }
});