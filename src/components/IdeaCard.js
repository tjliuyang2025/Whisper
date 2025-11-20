import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { formatTime, formatDate } from '../utils/timeUtils';

const { width } = Dimensions.get('window');

const IdeaCard = ({ card, onPress, onLongPress }) => {
  const { title, initial_thought, initial_thought_time, thoughts, thoughtCount, is_completed } = card;

  // 截断文本到指定行数
  const truncateText = (text, maxLines = 3) => {
    const lines = text.split('\n');
    if (lines.length > maxLines) {
      return lines.slice(0, maxLines).join('\n') + '...';
    }
    return text;
  };

  return (
    <TouchableOpacity
      style={[
        styles.card,
        is_completed === 1 && styles.completedCard
      ]}
      onPress={onPress}
      onLongPress={onLongPress}
      activeOpacity={0.8}
    >
      {/* 标题和完成标签 */}
      <View style={styles.titleRow}>
        <Text style={[
          styles.title,
          is_completed === 1 && styles.completedTitle
        ]}>
          {title}
        </Text>
        {is_completed === 1 && (
          <View style={styles.completedBadge}>
            <Text style={styles.completedBadgeText}>😊 想完啦</Text>
          </View>
        )}
      </View>

      {/* 最初的想法 */}
      <View style={styles.initialThought}>
        <View style={styles.verticalLine} />
        <View style={styles.thoughtContent}>
          <Text style={styles.timeLabel}>
            {formatDate(initial_thought_time)} 最初的想法
          </Text>
          <Text style={styles.initialThoughtText} numberOfLines={3}>
            {truncateText(initial_thought, 3)}
          </Text>
        </View>
      </View>

      {/* 最初想法和最近想法之间的横线 */}
      {thoughts && thoughts.length > 0 && <View style={styles.divider} />}

      {/* 最近的想法 */}
      {thoughts && thoughts.length > 0 && (
        <View style={styles.recentThoughts}>
          {thoughts.map((thought, index) => (
            <View key={thought.id}>
              <View style={styles.thoughtItem}>
                <View style={styles.thoughtHeader}>
                  <Text style={styles.thoughtTime}>
                    {formatTime(thought.created_at)}
                  </Text>
                </View>
                <Text style={styles.thoughtText} numberOfLines={3}>
                  {truncateText(thought.content, 3)}
                </Text>
              </View>
              {/* 每条想法之间的横线 */}
              <View style={styles.divider} />
            </View>
          ))}
        </View>
      )}

      {/* 如果没有最近想法，在最初想法和计数之间添加横线 */}
      {(!thoughts || thoughts.length === 0) && <View style={styles.divider} />}

      {/* 想法计数 */}
      <View style={styles.footer}>
        <Text style={styles.thoughtCount}>{thoughtCount}个念头 ›</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFF',
    borderRadius: 20,
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 20,
    width: Math.min(350, width - 32),
    alignSelf: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  completedCard: {
    opacity: 0.6, // 👈 完成状态：整体透明度60%
    backgroundColor: '#F8F8F8', // 👈 完成状态：背景略灰
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  title: {
    fontSize: 18, // 👈 卡片标题字号
    fontWeight: '600',
    color: '#333',
    flex: 1,
  },
  completedTitle: {
    textDecorationLine: 'line-through', // 👈 完成状态：标题删除线
    color: '#999', // 👈 完成状态：标题变灰
  },
  completedBadge: {
    backgroundColor: '#999',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    marginLeft: 8,
  },
  completedBadgeText: {
    fontSize: 12, // 👈 "想完啦"标签字号
    color: '#FFF',
    fontWeight: '600',
  },
  initialThought: {
    flexDirection: 'row',
    marginBottom: 8,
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
    fontSize:14,// 👈 "10-01 最初的想法" 时间标签字号
    color: '#999',
    marginBottom: 4,
  },
  initialThoughtText: {
    fontSize: 14, // 👈 最初想法内容文字字号
    color: '#888', // 👈 灰色（可以单独调整）
    lineHeight: 20,
  },
  thoughtText: {
    fontSize: 14, // 👈 最近想法内容文字字号
    color: 'rgba(0,0,0,0.9)', // 👈 黑色90%不透明度
    lineHeight: 20,
  },
  recentThoughts: {
    marginTop: 0,
  },
  thoughtItem: {
    paddingVertical: 10,
  },
  thoughtHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  thoughtTime: {
    fontSize: 14, // 👈 最近想法时间字号（今天 16:42）
    color: 'rgba(0,0,0,0.9)',
    marginRight: 8,
  },
  divider: {
    height: 1,
    backgroundColor: '#E8E8E8',
    marginVertical: 8,
  },
  footer: {
    marginTop: 0,
    alignItems: 'flex-end',
  },
  thoughtCount: {
    fontSize: 13, // 👈 "10个念头 ›" 计数文字字号
    color: '#999',
    marginTop: 8,
  },
});

export default IdeaCard;

