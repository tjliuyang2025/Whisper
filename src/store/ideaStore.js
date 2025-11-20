import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { IdeaCardService, ThoughtService, ActivityService } from '../services/database';

// 存储键
const FILTER_STORAGE_KEY = '@whisper_filters';

export const useIdeaStore = create((set, get) => ({
  // 状态
  cards: [],
  loading: false,
  sortBy: 'updated_at', // 'updated_at' 或 'created_at' 或 'thought_count'
  statusFilter: 'all', // 'all' 或 'active' 或 'completed'
  filtersLoaded: false, // 标记筛选状态是否已从存储加载
  recentActivities: [], // 最近活动列表
  activitiesVersion: 0, // 活动版本号，用于触发更新
  
  // 加载所有想法卡片
  loadCards: async () => {
    set({ loading: true });
    try {
      const { sortBy, statusFilter } = get();
      console.log('📊 筛选参数:', { sortBy, statusFilter });
      
      // 根据不同的排序方式选择对应的列
      let sortColumn = 'updated_at'; // 默认按最近更新
      if (sortBy === 'created_at') {
        sortColumn = 'created_at'; // 按创建时间
      } else if (sortBy === 'thought_count') {
        sortColumn = 'updated_at'; // 想法数量排序时，先按更新时间获取，后面再排序
      }
      
      let cards = IdeaCardService.getAllCards(sortColumn);
      console.log('📦 数据库查询结果:', cards.length, '张卡片');
      
      // 应用状态筛选
      if (statusFilter === 'active') {
        cards = cards.filter(card => card.is_completed === 0);
        console.log('✅ 筛选进行中:', cards.length, '张卡片');
      } else if (statusFilter === 'completed') {
        cards = cards.filter(card => card.is_completed === 1);
        console.log('✅ 筛选已完成:', cards.length, '张卡片');
      }
      
      // 如果按想法数量排序
      if (sortBy === 'thought_count') {
        cards.sort((a, b) => (b.thoughtCount || 0) - (a.thoughtCount || 0));
        console.log('🔢 按想法数量排序完成');
      }
      
      console.log('✨ 最终结果:', cards.length, '张卡片');
      set({ cards, loading: false });
    } catch (error) {
      console.error('加载想法卡片失败:', error);
      set({ loading: false });
    }
  },
  
  // 切换排序方式
  toggleSortBy: async () => {
    const newSortBy = get().sortBy === 'updated_at' ? 'created_at' : 'updated_at';
    set({ sortBy: newSortBy });
    await get().loadCards();
  },
  
  // 设置排序方式
  setSortBy: async (sortBy) => {
    set({ sortBy });
    await get().loadCards();
  },
  
  // 加载保存的筛选状态
  loadFilters: async () => {
    try {
      const savedFilters = await AsyncStorage.getItem(FILTER_STORAGE_KEY);
      if (savedFilters) {
        const { sortBy, statusFilter } = JSON.parse(savedFilters);
        console.log('📂 加载保存的筛选状态:', { sortBy, statusFilter });
        set({ sortBy, statusFilter, filtersLoaded: true });
      } else {
        set({ filtersLoaded: true });
      }
    } catch (error) {
      console.error('加载筛选状态失败:', error);
      set({ filtersLoaded: true });
    }
  },

  // 保存筛选状态
  saveFilters: async (sortBy, statusFilter) => {
    try {
      const filters = { sortBy, statusFilter };
      await AsyncStorage.setItem(FILTER_STORAGE_KEY, JSON.stringify(filters));
      console.log('💾 保存筛选状态:', filters);
    } catch (error) {
      console.error('保存筛选状态失败:', error);
    }
  },

  // 应用筛选
  applyFilters: async (filters) => {
    set({ 
      sortBy: filters.sortBy,
      statusFilter: filters.status,
    });
    // 保存筛选状态
    await get().saveFilters(filters.sortBy, filters.status);
    await get().loadCards();
  },
  
  // 创建新的想法卡片
  createCard: async (title, initialThought) => {
    try {
      const newCard = IdeaCardService.createCard(title, initialThought);
      if (newCard) {
        set(state => ({ cards: [newCard, ...state.cards] }));
        // 记录活动
        ActivityService.logActivity('create', newCard.id, title);
        // 刷新最近活动
        get().loadRecentActivities();
        return newCard;
      }
      return null;
    } catch (error) {
      console.error('创建想法卡片失败:', error);
      return null;
    }
  },
  
  // 更新想法卡片
  updateCard: async (cardId, title, initialThought) => {
    try {
      const success = IdeaCardService.updateCard(cardId, title, initialThought);
      if (success) {
        await get().loadCards();
        // 记录活动
        ActivityService.logActivity('update', cardId, title);
        // 刷新最近活动
        get().loadRecentActivities();
      }
      return success;
    } catch (error) {
      console.error('更新想法卡片失败:', error);
      return false;
    }
  },
  
  // 删除想法卡片
  deleteCard: async (cardId) => {
    try {
      const success = IdeaCardService.deleteCard(cardId);
      if (success) {
        set(state => ({
          cards: state.cards.filter(card => card.id !== cardId)
        }));
      }
      return success;
    } catch (error) {
      console.error('删除想法卡片失败:', error);
      return false;
    }
  },
  
  // 添加新想法
  addThought: async (cardId, content) => {
    try {
      const newThought = ThoughtService.addThought(cardId, content);
      if (newThought) {
        await get().loadCards();
        // 记录活动 - 添加想法也是一种更新操作
        const card = IdeaCardService.getCardById(cardId);
        if (card) {
          ActivityService.logActivity('update', cardId, card.title);
          // 刷新最近活动
          get().loadRecentActivities();
        }
        return newThought;
      }
      return null;
    } catch (error) {
      console.error('添加想法失败:', error);
      return null;
    }
  },
  
  // 更新想法
  updateThought: async (thoughtId, content) => {
    try {
      const success = ThoughtService.updateThought(thoughtId, content);
      if (success) {
        await get().loadCards();
      }
      return success;
    } catch (error) {
      console.error('更新想法失败:', error);
      return false;
    }
  },
  
  // 删除想法
  deleteThought: async (thoughtId, cardId) => {
    try {
      const success = ThoughtService.deleteThought(thoughtId, cardId);
      if (success) {
        await get().loadCards();
      }
      return success;
    } catch (error) {
      console.error('删除想法失败:', error);
      return false;
    }
  },
  
  // 根据ID获取卡片详情
  getCardById: (cardId) => {
    return IdeaCardService.getCardById(cardId);
  },

  // 标记为完成/取消完成
  markAsCompleted: async (cardId, isCompleted) => {
    try {
      const success = IdeaCardService.markAsCompleted(cardId, isCompleted);
      if (success) {
        await get().loadCards();
        // 记录活动
        const card = IdeaCardService.getCardById(cardId);
        if (card) {
          // 根据状态记录不同的活动类型
          const activityType = isCompleted ? 'complete' : 'uncomplete';
          ActivityService.logActivity(activityType, cardId, card.title);
          // 刷新最近活动
          get().loadRecentActivities();
        }
      }
      return success;
    } catch (error) {
      console.error('标记完成失败:', error);
      return false;
    }
  },

  // 加载最近活动到状态
  loadRecentActivities: () => {
    try {
      const activities = ActivityService.getRecentActivities(3); // 只显示最近3条
      set({ 
        recentActivities: activities,
        activitiesVersion: get().activitiesVersion + 1 
      });
      console.log('📝 已加载最近活动:', activities.length, '条');
    } catch (error) {
      console.error('获取最近活动失败:', error);
      set({ recentActivities: [] });
    }
  },
  
  // 获取最近活动（用于向后兼容）
  getRecentActivities: () => {
    try {
      return ActivityService.getRecentActivities(3); // 只显示最近3条
    } catch (error) {
      console.error('获取最近活动失败:', error);
      return [];
    }
  },
}));

