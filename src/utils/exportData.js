import { Share, Platform } from 'react-native';
import * as FileSystem from 'expo-file-system';
import { IdeaCardService } from '../services/database';

/**
 * 导出所有数据为 JSON 格式
 */
export const exportAllData = async () => {
  try {
    console.log('📦 开始导出数据...');
    
    // 获取所有卡片及其想法
    const cards = IdeaCardService.getAllCards('created_at');
    
    // 为每个卡片获取完整的想法列表
    const fullData = cards.map(card => {
      const cardDetail = IdeaCardService.getCardById(card.id);
      return {
        id: card.id,
        title: card.title,
        initial_thought: card.initial_thought,
        initial_thought_time: card.initial_thought_time,
        created_at: card.created_at,
        updated_at: card.updated_at,
        is_completed: card.is_completed,
        thoughts: cardDetail.thoughts || [],
      };
    });
    
    // 创建导出数据对象
    const exportData = {
      app: '念念 Whisper',
      version: '1.0.0',
      exported_at: new Date().toISOString(),
      total_cards: fullData.length,
      total_thoughts: fullData.reduce((sum, card) => sum + (card.thoughts.length || 0), 0),
      data: fullData,
    };
    
    // 转换为 JSON 字符串
    const jsonString = JSON.stringify(exportData, null, 2);
    
    // 生成文件名
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, -5);
    const fileName = `念念数据导出_${timestamp}.json`;
    
    if (Platform.OS === 'ios') {
      // iOS: 使用 Share API 分享文件
      const fileUri = `${FileSystem.documentDirectory}${fileName}`;
      await FileSystem.writeAsStringAsync(fileUri, jsonString, {
        encoding: FileSystem.EncodingType.UTF8,
      });
      
      await Share.share({
        url: fileUri,
        title: '导出念念数据',
      });
      
      console.log('✅ 数据导出成功:', fileName);
      return { success: true, message: '数据导出成功！' };
    } else {
      // Android: 使用 Share API 分享文本
      await Share.share({
        message: jsonString,
        title: '导出念念数据',
      });
      
      console.log('✅ 数据导出成功');
      return { success: true, message: '数据导出成功！' };
    }
  } catch (error) {
    console.error('❌ 数据导出失败:', error);
    return { 
      success: false, 
      message: error.message || '导出失败，请重试' 
    };
  }
};

/**
 * 获取导出数据的统计信息
 */
export const getExportStats = () => {
  try {
    const cards = IdeaCardService.getAllCards();
    const totalThoughts = cards.reduce((sum, card) => {
      const detail = IdeaCardService.getCardById(card.id);
      return sum + (detail.thoughts?.length || 0);
    }, 0);
    
    return {
      totalCards: cards.length,
      totalThoughts: totalThoughts,
      completedCards: cards.filter(c => c.is_completed === 1).length,
      activeCards: cards.filter(c => c.is_completed === 0).length,
    };
  } catch (error) {
    console.error('获取导出统计失败:', error);
    return null;
  }
};

