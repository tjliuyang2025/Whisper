import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { useIdeaStore } from '../store/ideaStore';
import IdeaCard from '../components/IdeaCard';
import InputPanel from '../components/InputPanel';
import ActionSheet from '../components/ActionSheet';
import FilterMenu from '../components/FilterMenu';
import SideMenu from '../components/SideMenu';

const HomeScreen = ({ navigation }) => {
  const { cards, loading, sortBy, statusFilter, filtersLoaded, loadCards, loadFilters, createCard, deleteCard, updateCard, applyFilters, markAsCompleted } = useIdeaStore();
  const [inputVisible, setInputVisible] = useState(false);
  const [actionSheetVisible, setActionSheetVisible] = useState(false);
  const [selectedCard, setSelectedCard] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [filterMenuVisible, setFilterMenuVisible] = useState(false);
  const [sideMenuVisible, setSideMenuVisible] = useState(false);

  // 计算统计数据（需要基于所有卡片，不受筛选影响）
  // 但由于 store 中的 cards 已经被筛选了，我们需要重新获取
  const stats = {
    total: cards.length,
    completed: cards.filter(c => c.is_completed === 1).length,
    active: cards.filter(c => c.is_completed === 0).length,
  };

  useEffect(() => {
    // 先加载筛选状态，再加载卡片
    const initializeData = async () => {
      await loadFilters(); // 加载保存的筛选状态
      await loadCards();   // 使用加载的筛选状态加载卡片
    };
    initializeData();
  }, []);

  const handleCreateCard = async (title, content) => {
    const newCard = await createCard(title, content);
    if (newCard) {
      setInputVisible(false);
    }
  };

  const handleCardPress = (card) => {
    navigation.navigate('Detail', { cardId: card.id });
  };

  const handleCardLongPress = (card) => {
    setSelectedCard(card);
    setActionSheetVisible(true);
  };

  const handleEdit = () => {
    setEditMode(true);
    setInputVisible(true);
  };

  const handleDelete = () => {
    Alert.alert(
      '删除想法',
      '该操作不可逆，是否确认删除整个想法？',
      [
        { text: '取消', style: 'cancel' },
        {
          text: '删除',
          style: 'destructive',
          onPress: async () => {
            if (selectedCard) {
              await deleteCard(selectedCard.id);
              setSelectedCard(null);
            }
          },
        },
      ]
    );
  };

  const handleToggleComplete = async () => {
    if (selectedCard) {
      const newStatus = selectedCard.is_completed === 1 ? 0 : 1;
      await markAsCompleted(selectedCard.id, newStatus);
      setSelectedCard(null);
    }
  };

  const handleUpdateCard = async (title, content) => {
    if (selectedCard) {
      const success = await updateCard(selectedCard.id, title, content);
      if (success) {
        setInputVisible(false);
        setEditMode(false);
        setSelectedCard(null);
      }
    }
  };

  const handleInputClose = () => {
    setInputVisible(false);
    setEditMode(false);
    setSelectedCard(null);
  };

  const renderCard = ({ item }) => (
    <IdeaCard
      card={item}
      onPress={() => handleCardPress(item)}
      onLongPress={() => handleCardLongPress(item)}
    />
  );

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyText}>现在你在想什么？</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      {/* 顶部栏 */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.menuButton}
          onPress={() => setSideMenuVisible(true)}
        >
          <Text style={styles.menuIcon}>☰</Text>
        </TouchableOpacity>
        <View style={styles.headerTitle}>
          <Text style={styles.headerTitleText}>Whisper</Text>
        </View>
        <TouchableOpacity 
          style={styles.menuButton}
          onPress={() => setFilterMenuVisible(true)}
        >
          <Text style={styles.filterIcon}>⋮</Text>
        </TouchableOpacity>
      </View>

      {/* 卡片列表 */}
      <FlatList
        data={cards}
        renderItem={renderCard}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={renderEmpty}
        refreshing={loading}
        onRefresh={loadCards}
      />

      {/* 底部输入框 */}
      <View style={styles.bottomBar}>
        <TouchableOpacity
          style={styles.inputButton}
          onPress={() => setInputVisible(true)}
        >
          <Text style={styles.inputButtonText}>现在你在想什么呢...</Text>
        </TouchableOpacity>
      </View>

      {/* 输入面板 */}
      <InputPanel
        visible={inputVisible && !editMode}
        onClose={handleInputClose}
        onSubmit={handleCreateCard}
        title="新建想法"
        showTitle={true}
      />

      {/* 编辑面板 */}
      {editMode && selectedCard && (
        <InputPanel
          visible={inputVisible && editMode}
          onClose={handleInputClose}
          onSubmit={handleUpdateCard}
          title="编辑想法"
          showTitle={true}
          initialTitle={selectedCard.title}
          initialContent={selectedCard.initial_thought}
        />
      )}

      {/* 操作面板 */}
      <ActionSheet
        visible={actionSheetVisible}
        onClose={() => {
          setActionSheetVisible(false);
          setSelectedCard(null);
        }}
        options={[
          { 
            label: selectedCard?.is_completed === 1 ? '取消完成' : '标记为想完啦', 
            onPress: handleToggleComplete 
          },
          { label: '编辑', onPress: handleEdit },
          { label: '删除', onPress: handleDelete, destructive: true },
        ]}
      />

      {/* 筛选菜单 */}
      <FilterMenu
        visible={filterMenuVisible}
        onClose={() => setFilterMenuVisible(false)}
        currentFilters={{ sortBy, status: statusFilter }}
        onApplyFilters={applyFilters}
      />

      {/* 侧边菜单 */}
      <SideMenu
        visible={sideMenuVisible}
        onClose={() => setSideMenuVisible(false)}
        stats={stats}
        navigation={navigation}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: 'transparent',
  },
  menuButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuIcon: {
    fontSize: 24, // 👈 菜单图标字号
    color: '#333',
  },
  filterIcon: {
    fontSize: 20, // 👈 筛选图标字号
    color: '#333',
    fontWeight: '600',
  },
  headerTitle: {
    padding: 8,
    flex: 1,
    alignItems: 'center',
  },
  headerTitleText: {
    fontSize: 20, // 👈 首页顶部"念念"标题字号
    fontWeight: '600',
    color: '#333',
    letterSpacing: 1,
  },
  listContent: {
    paddingTop: 8,// 👈 调整这个值来改变第一张卡片距离标题的距离（建议10-20之间）
    paddingBottom: 100,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 150,
  },
  emptyText: {
    fontSize: 20, // 👈 空态文字"现在你在想什么？"字号
    color: '#CCC',
    fontWeight: '300',
  },
  bottomBar: {
    position: 'absolute',
    bottom: 20,
    left: 0,
    right: 0,
    backgroundColor: '#F5F5F5',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  inputButton: {
    backgroundColor: '#FFF',
    borderRadius:10,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: '#E8E8E8',
  },
  inputButtonText: {
    fontSize: 15, // 👈 底部输入框提示文字"现在你在想什么呢..."字号
    color: '#999',
  },
});

export default HomeScreen;

