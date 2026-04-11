import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, FlatList, TouchableOpacity, TextInput, SafeAreaView, ActivityIndicator } from 'react-native';
import { StatusBar } from 'expo-status-bar';

const API_BASE = 'http://localhost:8080/api/v1';

async function fetchAPI(endpoint, options = {}) {
  const res = await fetch(`${API_BASE}${endpoint}`, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  });
  if (!res.ok) throw new Error(`Error: ${res.status}`);
  return res.json();
}

const categoryIcons: Record<string, string> = {
  docker: '🐳', kubernetes: '☸️', monitoring: '📊', webserver: '🌐',
  database: '🗄️', cicd: '🔄', mq: '📨', security: '🔒',
};

const difficultyColors: Record<string, string> = {
  easy: '#238636', medium: '#d29922', hard: '#f85149',
};

export default function App() {
  const [tutorials, setTutorials] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [view, setView] = useState('list'); // list, detail
  const [selectedTutorial, setSelectedTutorial] = useState(null);
  const [comments, setComments] = useState([]);
  const [commentText, setCommentText] = useState('');
  const [rating, setRating] = useState(5);
  const [sessionId] = useState(() => 'mobile_' + Math.random().toString(36).substr(2, 9));

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [tutorialsData, categoriesData] = await Promise.all([
        fetchAPI('/tutorials'),
        fetchAPI('/categories'),
      ]);
      setTutorials(tutorialsData);
      setCategories(categoriesData);
    } catch (e) {
      console.error('加载失败:', e);
    } finally {
      setLoading(false);
    }
  };

  const filteredTutorials = tutorials.filter(t => {
    const matchCategory = !selectedCategory || t.category === selectedCategory;
    const matchSearch = !searchQuery || 
      t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.description?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });

  const openTutorial = async (tutorial) => {
    setSelectedTutorial(tutorial);
    setView('detail');
    try {
      const commentsData = await fetchAPI(`/comments/tutorial/${tutorial.id}`);
      setComments(commentsData);
    } catch (e) {
      setComments([]);
    }
  };

  const submitComment = async () => {
    if (!commentText.trim()) return;
    try {
      await fetchAPI('/comments', {
        method: 'POST',
        headers: { 'X-Session-Id': sessionId },
        body: JSON.stringify({ tutorialId: selectedTutorial.id, content: commentText, rating }),
      });
      setCommentText('');
      const commentsData = await fetchAPI(`/comments/tutorial/${selectedTutorial.id}`);
      setComments(commentsData);
    } catch (e) {
      console.error('评论失败:', e);
    }
  };

  const toggleFavorite = async (tutorialId) => {
    try {
      const { favorited } = await fetchAPI(`/favorites/check/${tutorialId}`, {
        headers: { 'X-Session-Id': sessionId },
      });
      if (favorited) {
        await fetchAPI(`/favorites/${tutorialId}`, {
          method: 'DELETE',
          headers: { 'X-Session-Id': sessionId },
        });
      } else {
        await fetchAPI('/favorites', {
          method: 'POST',
          headers: { 'X-Session-Id': sessionId },
          body: JSON.stringify({ tutorialId }),
        });
      }
    } catch (e) {
      console.error('收藏失败:', e);
    }
  };

  const renderTutorial = ({ item }) => (
    <TouchableOpacity style={styles.card} onPress={() => openTutorial(item)}>
      <View style={styles.cardHeader}>
        <Text style={[styles.tag, { backgroundColor: difficultyColors[item.difficulty] + '20', color: difficultyColors[item.difficulty] }]}>
          {item.difficulty === 'easy' ? '简单' : item.difficulty === 'medium' ? '中等' : '困难'}
        </Text>
        <Text style={styles.time}>{item.estimatedTime}</Text>
      </View>
      <Text style={styles.cardTitle}>{item.title}</Text>
      <Text style={styles.cardDesc} numberOfLines={2}>{item.description}</Text>
      <View style={styles.cardFooter}>
        <Text style={styles.category}>{categoryIcons[item.category]} {item.category}</Text>
      </View>
    </TouchableOpacity>
  );

  const renderComment = ({ item }) => (
    <View style={styles.comment}>
      <View style={styles.commentHeader}>
        <Text style={styles.commentUser}>用户</Text>
        <Text style={styles.commentRating}>{'⭐'.repeat(item.rating || 0)}</Text>
      </View>
      <Text style={styles.commentContent}>{item.content}</Text>
      <Text style={styles.commentDate}>
        {item.createdAt ? new Date(item.createdAt).toLocaleDateString() : ''}
      </Text>
    </View>
  );

  if (loading) {
    return <View style={styles.center}><ActivityIndicator size="large" /><Text style={styles.loadingText}>加载中...</Text></View>;
  }

  if (view === 'detail' && selectedTutorial) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => setView('list')}>
            <Text style={styles.backBtn}>← 返回</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle} numberOfLines={1}>{selectedTutorial.title}</Text>
          <TouchableOpacity onPress={() => toggleFavorite(selectedTutorial.id)}>
            <Text style={styles.favBtn}>❤️</Text>
          </TouchableOpacity>
        </View>
        <FlatList
          data={comments}
          keyExtractor={(item) => item.id?.toString() || Math.random().toString()}
          renderItem={renderComment}
          ListHeaderComponent={
            <View>
              <View style={styles.detailContent}>
                <Text style={styles.detailTitle}>{selectedTutorial.title}</Text>
                <Text style={styles.detailDesc}>{selectedTutorial.description}</Text>
                <View style={styles.detailTags}>
                  <Text style={styles.detailCategory}>{categoryIcons[selectedTutorial.category]} {selectedTutorial.category}</Text>
                  <Text style={[styles.detailDifficulty, { color: difficultyColors[selectedTutorial.difficulty] }]}>
                    {selectedTutorial.difficulty === 'easy' ? '简单' : selectedTutorial.difficulty === 'medium' ? '中等' : '困难'}
                  </Text>
                  <Text style={styles.detailTime}>{selectedTutorial.estimatedTime}</Text>
                </View>
              </View>
              <Text style={styles.sectionTitle}>评论</Text>
            </View>
          }
          ListEmptyComponent={<Text style={styles.emptyText}>暂无评论，快来抢沙发</Text>}
          ListFooterComponent={
            <View style={styles.commentForm}>
              <TextInput
                style={styles.commentInput}
                placeholder="发表评论..."
                value={commentText}
                onChangeText={setCommentText}
                multiline
              />
              <View style={styles.ratingRow}>
                <Text>评分: </Text>
                {[1,2,3,4,5].map(n => (
                  <TouchableOpacity key={n} onPress={() => setRating(n)}>
                    <Text style={{fontSize: 20}}>{n <= rating ? '⭐' : '☆'}</Text>
                  </TouchableOpacity>
                ))}
              </View>
              <TouchableOpacity style={styles.submitBtn} onPress={submitComment}>
                <Text style={styles.submitBtnText}>提交评论</Text>
              </TouchableOpacity>
            </View>
          }
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      <View style={styles.header}>
        <Text style={styles.appTitle}>📚 OpsGuide</Text>
      </View>
      
      <View style={styles.searchBox}>
        <TextInput
          style={styles.searchInput}
          placeholder="搜索教程..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholderTextColor="#666"
        />
      </View>

      <View style={styles.categories}>
        <TouchableOpacity 
          style={[styles.categoryBtn, !selectedCategory && styles.categoryBtnActive]}
          onPress={() => setSelectedCategory(null)}
        >
          <Text style={[styles.categoryBtnText, !selectedCategory && styles.categoryBtnTextActive]}>全部</Text>
        </TouchableOpacity>
        {categories.map((cat: any) => (
          <TouchableOpacity
            key={cat.id}
            style={[styles.categoryBtn, selectedCategory === cat.id && styles.categoryBtnActive]}
            onPress={() => setSelectedCategory(cat.id)}
          >
            <Text style={[styles.categoryBtnText, selectedCategory === cat.id && styles.categoryBtnTextActive]}>
              {cat.icon} {cat.name}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={filteredTutorials}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderTutorial}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={<Text style={styles.emptyText}>暂无教程</Text>}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0d1117' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#0d1117' },
  loadingText: { color: '#8b949e', marginTop: 10 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, borderBottomWidth: 1, borderBottomColor: '#30363d' },
  appTitle: { fontSize: 24, fontWeight: 'bold', color: '#fff' },
  backBtn: { color: '#58a6ff', fontSize: 16 },
  headerTitle: { flex: 1, color: '#fff', fontSize: 16, marginHorizontal: 10 },
  favBtn: { fontSize: 20 },
  searchBox: { padding: 16, paddingBottom: 8 },
  searchInput: { backgroundColor: '#161b22', borderRadius: 8, padding: 12, color: '#fff', borderWidth: 1, borderColor: '#30363d' },
  categories: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 16, paddingBottom: 8, gap: 8 },
  categoryBtn: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 16, backgroundColor: '#161b22', borderWidth: 1, borderColor: '#30363d' },
  categoryBtnActive: { backgroundColor: '#58a6ff', borderColor: '#58a6ff' },
  categoryBtnText: { color: '#8b949e', fontSize: 14 },
  categoryBtnTextActive: { color: '#fff' },
  list: { padding: 16, paddingTop: 8 },
  card: { backgroundColor: '#161b22', borderRadius: 12, padding: 16, marginBottom: 12, borderWidth: 1, borderColor: '#30363d' },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  tag: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 4, fontSize: 12, fontWeight: '500' },
  time: { color: '#8b949e', fontSize: 12 },
  cardTitle: { color: '#fff', fontSize: 18, fontWeight: '600', marginBottom: 4 },
  cardDesc: { color: '#8b949e', fontSize: 14, marginBottom: 8 },
  cardFooter: { flexDirection: 'row' },
  category: { color: '#58a6ff', fontSize: 12 },
  emptyText: { color: '#8b949e', textAlign: 'center', marginTop: 40 },
  detailContent: { padding: 16, borderBottomWidth: 1, borderBottomColor: '#30363d' },
  detailTitle: { color: '#fff', fontSize: 24, fontWeight: 'bold', marginBottom: 8 },
  detailDesc: { color: '#8b949e', fontSize: 16, marginBottom: 12 },
  detailTags: { flexDirection: 'row', gap: 12 },
  detailCategory: { color: '#58a6ff' },
  detailDifficulty: { fontWeight: '600' },
  detailTime: { color: '#8b949e' },
  sectionTitle: { color: '#fff', fontSize: 18, fontWeight: '600', padding: 16, paddingBottom: 8 },
  comment: { padding: 16, borderBottomWidth: 1, borderBottomColor: '#30363d' },
  commentHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
  commentUser: { color: '#58a6ff', fontWeight: '600' },
  commentRating: { color: '#d29922' },
  commentContent: { color: '#c9d1d9', marginBottom: 4 },
  commentDate: { color: '#6e7681', fontSize: 12 },
  commentForm: { padding: 16 },
  commentInput: { backgroundColor: '#161b22', borderRadius: 8, padding: 12, color: '#fff', borderWidth: 1, borderColor: '#30363d', minHeight: 80, textAlignVertical: 'top' },
  ratingRow: { flexDirection: 'row', alignItems: 'center', marginVertical: 12 },
  submitBtn: { backgroundColor: '#238636', padding: 14, borderRadius: 8, alignItems: 'center' },
  submitBtnText: { color: '#fff', fontWeight: '600', fontSize: 16 },
});