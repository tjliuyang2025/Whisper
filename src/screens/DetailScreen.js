import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  SafeAreaView,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  TextInput,
  Modal,
  TouchableWithoutFeedback,
  Keyboard,
  Animated,
} from 'react-native';
import { useIdeaStore } from '../store/ideaStore';
import ThoughtItem from '../components/ThoughtItem';
import ActionSheet from '../components/ActionSheet';
import { formatDate } from '../utils/timeUtils';

const DetailScreen = ({ route, navigation }) => {
  const { cardId } = route.params;
  const { getCardById, addThought, updateThought, deleteThought } = useIdeaStore();
  
  const [card, setCard] = useState(null);
  const [newThoughtText, setNewThoughtText] = useState('');
  const [actionSheetVisible, setActionSheetVisible] = useState(false);
  const [selectedThought, setSelectedThought] = useState(null);
  const [editingThought, setEditingThought] = useState(null);
  const [thoughtSortMenuVisible, setThoughtSortMenuVisible] = useState(false);
  const [thoughtSortOrder, setThoughtSortOrder] = useState('asc'); // 'asc' 正序, 'desc' 倒序
  
  // 用于缓存输入文字
  const textCacheTimer = useRef(null);
  const cachedText = useRef('');
  
  // 用于高亮新添加的想法
  const [highlightedThoughtId, setHighlightedThoughtId] = useState(null);

  useEffect(() => {
    loadCard();
  }, [cardId]);

  // 组件卸载时清除定时器
  useEffect(() => {
    return () => {
      if (textCacheTimer.current) {
        clearTimeout(textCacheTimer.current);
      }
    };
  }, []);

  // 处理文字输入变化，设置缓存
  const handleTextChange = (text) => {
    setNewThoughtText(text);
    cachedText.current = text;
    
    // 清除之前的定时器
    if (textCacheTimer.current) {
      clearTimeout(textCacheTimer.current);
    }
    
    // 设置2分钟后清除缓存
    textCacheTimer.current = setTimeout(() => {
      cachedText.current = '';
    }, 2 * 60 * 1000); // 2分钟
  };

  // 收起键盘
  const dismissKeyboard = () => {
    Keyboard.dismiss();
  };

  const loadCard = () => {
    const cardData = getCardById(cardId);
    setCard(cardData);
    
    // 设置导航标题
    if (cardData) {
      const displayTitle = cardData.title.length > 5 
        ? cardData.title.substring(0, 5) + '...' 
        : cardData.title;
      navigation.setOptions({ title: displayTitle });
    }
  };

  const handleAddThought = async () => {
    if (!newThoughtText.trim()) {
      return;
    }

    const newThought = await addThought(cardId, newThoughtText.trim());
    if (newThought) {
      // 收起键盘
      Keyboard.dismiss();
      
      setNewThoughtText('');
      cachedText.current = ''; // 清除缓存
      if (textCacheTimer.current) {
        clearTimeout(textCacheTimer.current);
      }
      
      // 高亮新添加的想法
      setHighlightedThoughtId(newThought.id);
      
      // 重新加载卡片
      loadCard();
      
      // 2秒后取消高亮
      setTimeout(() => {
        setHighlightedThoughtId(null);
      }, 2000);
    }
  };

  const handleThoughtLongPress = (thought) => {
    setSelectedThought(thought);
    setActionSheetVisible(true);
  };

  const handleEditThought = () => {
    setEditingThought(selectedThought);
    setNewThoughtText(selectedThought.content);
  };

  const handleDeleteThought = () => {
    Alert.alert(
      '删除想法',
      '确认删除这条想法吗？',
      [
        { text: '取消', style: 'cancel' },
        {
          text: '删除',
          style: 'destructive',
          onPress: async () => {
            if (selectedThought) {
              await deleteThought(selectedThought.id, cardId);
              setSelectedThought(null);
              loadCard();
            }
          },
        },
      ]
    );
  };

  const handleUpdateThought = async () => {
    if (!newThoughtText.trim() || !editingThought) {
      return;
    }

    const success = await updateThought(editingThought.id, newThoughtText.trim());
    if (success) {
      setNewThoughtText('');
      cachedText.current = ''; // 清除缓存
      if (textCacheTimer.current) {
        clearTimeout(textCacheTimer.current);
      }
      setEditingThought(null);
      loadCard();
    }
  };

  const handleCancelEdit = () => {
    setEditingThought(null);
    // 恢复缓存的文字（如果有的话）
    setNewThoughtText(cachedText.current);
  };

  // 排序想法
  const sortedThoughts = useMemo(() => {
    if (!card || !card.thoughts) return [];
    const thoughts = [...card.thoughts];
    return thoughtSortOrder === 'asc' ? thoughts : thoughts.reverse();
  }, [card, thoughtSortOrder]);

  if (!card) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.errorText}>想法不存在</Text>
      </SafeAreaView>
    );
  }

  return (
    <TouchableWithoutFeedback onPress={dismissKeyboard}>
      <View style={styles.container}>
        <StatusBar barStyle="dark-content" />
        
        <ScrollView 
          style={styles.scrollView} 
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          {/* 最初的想法 */}
          <View style={styles.initialThoughtContainer}>
            {/* 标题 */}
            <Text style={styles.cardTitle}>{card.title}</Text>
            
            <View style={styles.initialThought}>
              <View style={styles.verticalLine} />
              <View style={styles.thoughtContent}>
                <Text style={styles.timeLabel}>
                  {formatDate(card.initial_thought_time)} 最初的想法
                </Text>
                <Text style={styles.initialThoughtText}>{card.initial_thought}</Text>
              </View>
            </View>
          </View>
          
          {/* 横线、念头计数和筛选按钮（移到灰色底外） */}
          <View style={styles.dividerRow}>
            <View style={styles.divider} />
            <Text style={styles.thoughtCountText}>{card.thoughtCount || 0}个念头</Text>
            <TouchableOpacity 
              style={styles.sortButton}
              onPress={() => setThoughtSortMenuVisible(true)}
            >
              <Text style={styles.sortIcon}>⋮</Text>
            </TouchableOpacity>
          </View>

          {/* 最近的想法列表 */}
          {sortedThoughts.length > 0 ? (
            <View style={styles.thoughtsContainer}>
              {sortedThoughts.map((thought, index) => (
                <ThoughtItem
                  key={thought.id}
                  thought={thought}
                  onLongPress={() => handleThoughtLongPress(thought)}
                  showDivider={index < sortedThoughts.length - 1}
                  isHighlighted={thought.id === highlightedThoughtId}
                />
              ))}
            </View>
          ) : (
            <View style={{ flex: 1 }}>
              <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', minHeight: 220 }}>
                <Text style={styles.emptyText}>💭现在你在想什么？</Text>
              </View>
            </View>
          )}
      </ScrollView>

      {/* 底部输入区域 */}
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 120 : 0}
      >
        <View style={styles.inputContainer}>
          {editingThought && (
            <View style={styles.editingBar}>
              <Text style={styles.editingText}>正在编辑想法</Text>
              <TouchableOpacity onPress={handleCancelEdit}>
                <Text style={styles.cancelEditText}>取消</Text>
              </TouchableOpacity>
            </View>
          )}
          <View style={styles.inputRow}>
            <TextInput
              style={styles.input}
              placeholder="输入新的想法..."
              placeholderTextColor="#999"
              value={newThoughtText}
              onChangeText={handleTextChange}
              multiline
              maxLength={500}
            />
            <TouchableOpacity
              style={[
                styles.sendButton,
                !newThoughtText.trim() && styles.sendButtonDisabled,
              ]}
              onPress={editingThought ? handleUpdateThought : handleAddThought}
              disabled={!newThoughtText.trim()}
            >
              <Text style={styles.sendButtonText}>
                {editingThought ? '更新' : '发送'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>

      {/* 操作面板 */}
      <ActionSheet
        visible={actionSheetVisible}
        onClose={() => {
          setActionSheetVisible(false);
          setSelectedThought(null);
        }}
        options={[
          { label: '编辑', onPress: handleEditThought },
          { label: '删除', onPress: handleDeleteThought, destructive: true },
        ]}
      />

      {/* 排序菜单 */}
      <Modal visible={thoughtSortMenuVisible} transparent animationType="fade">
        <TouchableWithoutFeedback onPress={() => setThoughtSortMenuVisible(false)}>
          <View style={styles.sortMenuOverlay}>
            <View style={styles.sortMenuContainer}>
              <TouchableOpacity 
                style={styles.sortMenuItem}
                onPress={() => {
                  setThoughtSortOrder('asc');
                  setThoughtSortMenuVisible(false);
                }}
              >
                <Text style={[
                  styles.sortMenuText,
                  thoughtSortOrder === 'asc' && styles.sortMenuTextActive
                ]}>正序（最早的在上）</Text>
                {thoughtSortOrder === 'asc' && <Text style={styles.checkmark}>✓</Text>}
              </TouchableOpacity>
              
              <View style={styles.sortMenuDivider} />
              
              <TouchableOpacity 
                style={styles.sortMenuItem}
                onPress={() => {
                  setThoughtSortOrder('desc');
                  setThoughtSortMenuVisible(false);
                }}
              >
                <Text style={[
                  styles.sortMenuText,
                  thoughtSortOrder === 'desc' && styles.sortMenuTextActive
                ]}>倒序（最新的在上）</Text>
                {thoughtSortOrder === 'desc' && <Text style={styles.checkmark}>✓</Text>}
              </TouchableOpacity>
            </View>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
      </View>
    </TouchableWithoutFeedback>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  initialThoughtContainer: {
    padding: 16,
    backgroundColor: '#FFF',
  },
  cardTitle: {
    fontSize: 20, // 👈 详情页标题字号
    fontWeight: '600',
    color: '#333',
    marginBottom: 16,
  },
  initialThought: {
    flexDirection: 'row',
  },
  verticalLine: {
    width: 3,
    backgroundColor: '#E0E0E0',
    marginRight: 8,
    borderRadius: 2,
  },
  thoughtContent: {
    flex: 1,
  },
  timeLabel: {
    fontSize: 14, // 👈 详情页"10-09 最初的想法"时间标签字号
    color: '#999',
    marginBottom: 6,
  },
  initialThoughtText: {
    fontSize: 16, // 👈 详情页最初想法内容字号（独立调整）
    color: '#888', // 👈 详情页最初想法字色（独立调整，更深突出重要性）
    lineHeight: 28, // 👈 根据字号调整行高
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 10, // 👈 给横线区域一些垂直空间
    backgroundColor: '#FFF', // 👈 白色背景（区别于灰色底）
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: '#E8E8E8',
  },
  thoughtCountText: {
    fontSize: 12, // 👈 "n个念头"文字字号
    color: '#999',
    marginLeft: 10,
  },
  sortButton: {
    marginLeft: 8,
    padding: 4,
  },
  sortIcon: {
    fontSize: 18, // 👈 筛选图标字号
    color: '#666',
  },
  thoughtsContainer: {
    paddingTop: 2, // 👈 从 8 改为 20，增加最初想法和最近想法之间的间距
  },
  emptyThoughts: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 18, // 👈 详情页空态"现在你在想什么？"字号
    color: '#CCC',
    fontWeight: '300',
  },
  inputContainer: {
    borderTopWidth: 1,
    borderTopColor: '#E8E8E8',
    backgroundColor: '#FFF',
    paddingBottom: Platform.OS === 'ios' ? 30 : 10,
  },
  editingBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#F0F0F0',
  },
  editingText: {
    fontSize: 13, // 👈 "正在编辑想法"提示文字字号
    color: '#666',
  },
  cancelEditText: {
    fontSize: 13, // 👈 "取消"按钮文字字号
    color: '#007AFF',
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: 16,
    paddingTop: 20,
  },
  input: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontSize: 15, // 👈 详情页底部输入框文字字号
    color: '#333',
    maxHeight: 100,
    marginRight: 8,
  },
  sendButton: {
    backgroundColor: '#000',
    borderRadius: 10,
    paddingHorizontal: 20,
    paddingVertical: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendButtonDisabled: {
    backgroundColor: '#CCC',
  },
  sendButtonText: {
    color: '#FFF',
    fontSize: 15, // 👈 "发送"/"更新"按钮文字字号
    fontWeight: '600',
  },
  errorText: {
    fontSize: 16,
    color: '#999',
    textAlign: 'center',
    marginTop: 100,
  },
  sortMenuOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  sortMenuContainer: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    minWidth: 200,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  sortMenuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  sortMenuDivider: {
    height: 1,
    backgroundColor: '#E8E8E8',
    marginHorizontal: 16,
  },
  sortMenuText: {
    fontSize: 15, // 👈 排序菜单文字字号
    color: '#333',
  },
  sortMenuTextActive: {
    color: '#007AFF',
    fontWeight: '600',
  },
  checkmark: {
    fontSize: 18,
    color: '#007AFF',
    fontWeight: '600',
  },
});

export default DetailScreen;

