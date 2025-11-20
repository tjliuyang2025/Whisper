import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated } from 'react-native';
import { formatTime } from '../utils/timeUtils';

const ThoughtItem = ({ thought, onLongPress, showDivider = true, isHighlighted = false }) => {
  const highlightAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (isHighlighted) {
      // 闪烁动画：0 -> 1 -> 0
      Animated.sequence([
        Animated.timing(highlightAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: false,
        }),
        Animated.timing(highlightAnim, {
          toValue: 0,
          duration: 300,
          useNativeDriver: false,
        }),
        Animated.timing(highlightAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: false,
        }),
        Animated.timing(highlightAnim, {
          toValue: 0,
          duration: 300,
          useNativeDriver: false,
        }),
      ]).start();
    }
  }, [isHighlighted]);

  const backgroundColor = highlightAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['#FFFFFF', '#FFF9E6'], // 白色 -> 淡黄色
  });

  return (
    <TouchableOpacity
      style={styles.container}
      onLongPress={onLongPress}
      activeOpacity={0.8}
    >
      <Animated.View style={[styles.content, { backgroundColor }]}>
        <Text style={styles.time}>{formatTime(thought.created_at)}</Text>
        <Text style={styles.text}>{thought.content}</Text>
      </Animated.View>
      {showDivider && <View style={styles.divider} />}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 12,
  },
  content: {
    paddingHorizontal: 16,
  },
  time: {
    fontSize: 14, // 👈 详情页想法时间字号
    color: '#999',
    marginBottom: 6,
  },
  text: {
    fontSize: 16, // 👈 详情页想法内容字号
    color: 'rgba(0,0,0,0.9)', // 👈 黑色90%不透明度
    lineHeight: 22,
  },
  divider: {
    height: 1,
    backgroundColor: '#E8E8E8',
    marginTop: 12,
    marginHorizontal: 16,
  },
});

export default ThoughtItem;

