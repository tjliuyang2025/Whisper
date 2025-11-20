import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  TouchableWithoutFeedback,
  Animated,
  Dimensions,
  SafeAreaView,
  StatusBar,
  Linking,
  Alert,
  ScrollView,
  Image,
} from 'react-native';
import { useIdeaStore } from '../store/ideaStore';
import { exportAllData } from '../utils/exportData';
import { formatTime } from '../utils/timeUtils';

const { width } = Dimensions.get('window');
const MENU_WIDTH = width * 0.75; // 菜单宽度为屏幕的75%

const SideMenu = ({ visible, onClose, stats, navigation }) => {
  const slideAnim = React.useRef(new Animated.Value(-MENU_WIDTH)).current;
  const recentActivities = useIdeaStore(state => state.recentActivities);
  const loadRecentActivities = useIdeaStore(state => state.loadRecentActivities);

  // 加载最近活动 - 每次打开侧边栏时都重新加载
  React.useEffect(() => {
    if (visible) {
      // 立即加载最近活动
      loadRecentActivities();
    }
  }, [visible, loadRecentActivities]);

  React.useEffect(() => {
    if (visible) {
      Animated.spring(slideAnim, {
        toValue: 0,
        useNativeDriver: true,
        tension: 65,
        friction: 11,
      }).start();
    } else {
      Animated.timing(slideAnim, {
        toValue: -MENU_WIDTH,
        duration: 250,
        useNativeDriver: true,
      }).start();
    }
  }, [visible]);

  const handleExport = async () => {
    onClose();
    setTimeout(async () => {
      Alert.alert(
        '导出数据',
        '将导出所有想法卡片和内容为JSON格式',
        [
          { text: '取消', style: 'cancel' },
          {
            text: '确认导出',
            onPress: async () => {
              const result = await exportAllData();
              if (result.success) {
                Alert.alert('成功', result.message);
              } else {
                Alert.alert('失败', result.message);
              }
            },
          },
        ]
      );
    }, 300);
  };

  const handleFeedback = () => {
    // 打开邮件客户端
    Linking.openURL('mailto:feedback@whisper.app?subject=念念反馈');
    onClose();
  };

  const handleAbout = () => {
    // 这里可以导航到关于页面，暂时先用 Alert
    onClose();
    setTimeout(() => {
      Alert.alert(
        '关于念念',
        '念念 Whisper\n版本：v1.0.0\n\n记录思维演变的每一刻\n\n数据存储在本地，安全可靠',
        [{ text: '确定' }]
      );
    }, 300);
  };

  // 获取活动类型的中文描述
  const getActivityText = (type) => {
    const types = {
      create: '创建了',
      update: '更新了',
      complete: '完成了',
      uncomplete: '找回了',
      delete: '删除了',
    };
    return types[type] || '操作了';
  };

  // 处理点击活动项，跳转到详情页
  const handleActivityPress = (activity) => {
    if (activity.card_id && navigation) {
      onClose(); // 先关闭侧边栏
      setTimeout(() => {
        navigation.navigate('Detail', { cardId: activity.card_id });
      }, 300); // 等待侧边栏关闭动画完成
    }
  };

  if (!visible) return null;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <StatusBar barStyle="light-content" />
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.overlay}>
          <TouchableWithoutFeedback>
            <Animated.View
              style={[
                styles.menuContainer,
                {
                  transform: [{ translateX: slideAnim }],
                },
              ]}
            >
              <SafeAreaView style={styles.safeArea}>
                <ScrollView showsVerticalScrollIndicator={false}>
                  {/* 菜单头部 - Notion 风格 + 插图 */}
                  <View style={styles.header}>
                    <View style={styles.headerContent}>
                      <View style={styles.headerText}>
                        <Text style={styles.appName}>碎碎念</Text>
                        <Text style={styles.appNameEn}>WHISPER</Text>
                        <Text style={styles.slogan} numberOfLines={1}>记录思维演变的每一刻</Text>
                      </View>
                      <Image 
                        source={require('../../images/插图新.png')} 
                        style={styles.headerImage}
                        resizeMode="contain"
                      />
                    </View>
                  </View>

                  {/* 数据统计 - 卡片风格 */}
                  <View style={styles.statsSection}>
                    <Text style={styles.sectionTitle}>数据统计</Text>
                    <View style={styles.statsGrid}>
                      <View style={styles.statItem}>
                        <Text style={styles.statNumber}>{stats?.total || 0}</Text>
                        <Text style={styles.statLabel}>全部想法</Text>
                      </View>
                      <View style={styles.statItem}>
                        <Text style={styles.statNumber}>{stats?.active || 0}</Text>
                        <Text style={styles.statLabel}>进行中</Text>
                      </View>
                      <View style={styles.statItem}>
                        <Text style={styles.statNumber}>{stats?.completed || 0}</Text>
                        <Text style={styles.statLabel}>已完成</Text>
                      </View>
                    </View>
                  </View>

                  {/* 最近活动 */}
                  <View style={styles.activitySection}>
                    <Text style={styles.sectionTitle}>最近活动</Text>
                    {recentActivities.length > 0 ? (
                      <View style={styles.activityList}>
                        {recentActivities.map((activity) => (
                          <TouchableOpacity 
                            key={activity.id} 
                            style={styles.activityItem}
                            onPress={() => handleActivityPress(activity)}
                            activeOpacity={0.6}
                          >
                            <Text style={styles.activityText} numberOfLines={1}>
                              {getActivityText(activity.type)}
                              <Text style={styles.activityTitle}>
                                {activity.card_title || '未知'}
                              </Text>
                            </Text>
                            <Text style={styles.activityTime}>
                              {formatTime(activity.created_at)}
                            </Text>
                          </TouchableOpacity>
                        ))}
                      </View>
                    ) : (
                      <View style={styles.activityEmpty}>
                        <Text style={styles.activityEmptyText}>暂无活动记录</Text>
                      </View>
                    )}
                  </View>

                  <View style={styles.divider} />

                  {/* 菜单项 - 极简风格 */}
                  <View style={styles.menuItems}>
                    <MenuItem label="导出数据" onPress={handleExport} />
                    <MenuItem label="反馈" onPress={handleFeedback} />
                    <MenuItem label="关于" onPress={handleAbout} />
                  </View>

                  {/* 底部版本信息 */}
                  <View style={styles.footer}>
                    <Text style={styles.version}>v1.0.0</Text>
                  </View>
                </ScrollView>
              </SafeAreaView>
            </Animated.View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

// 菜单项组件 - Notion 极简风格
const MenuItem = ({ label, onPress, disabled }) => (
  <TouchableOpacity 
    style={[styles.menuItem, disabled && styles.menuItemDisabled]} 
    onPress={onPress} 
    activeOpacity={0.6}
    disabled={disabled}
  >
    <Text style={[styles.menuLabel, disabled && styles.menuLabelDisabled]}>{label}</Text>
    <Text style={styles.menuArrow}>›</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    flexDirection: 'row',
  },
  menuContainer: {
    width: MENU_WIDTH,
    backgroundColor: '#FFF',
    height: '100%',
    shadowColor: '#000',
    shadowOffset: { width: 2, height: 0 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 5,
  },
  safeArea: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 32,
    paddingBottom: 24,
    backgroundColor: '#FFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
    position: 'relative', // 设置为相对定位，让图片可以绝对定位
    overflow: 'visible', // 允许图片突出边界
  },
  headerContent: {
    // 不再预留右侧空间，让文字可以延伸到图片下方
  },
  headerText: {
    flex: 1,
    zIndex: 1, // 确保文字在图片上层
  },
  headerImage: {
    position: 'absolute', // 👈 绝对定位
    width: 180, // 👈 插图宽度
    height: 120, // 👈 插图高度（110-130px 范围内）
    right: -15, // 👈 距离侧边栏右边的距离（可调整）
    bottom: -24, // 👈 负值让图片底边与横线重合（-1 刚好压在横线上）
  },
  appName: {
    fontSize: 30, // 👈 侧边栏"念念"标题字号
    fontWeight: '700',
    color: '#000',
    marginBottom: 4,
    letterSpacing: -0.5,
  },
  appNameEn: {
    fontSize: 11, // 👈 侧边栏"WHISPER"副标题字号
    color: '#999',
    fontWeight: '600',
    letterSpacing: 2,
  },
  slogan: {
    fontSize: 13, // 👈 侧边栏 Slogan 字号
    color: '#333',
    marginTop: 8,
    fontWeight: '400',
    lineHeight: 18,
  },
  statsSection: {
    marginHorizontal: 20,
    marginTop: 20,
    marginBottom: 16,
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: '#F7F7F7',
    borderRadius: 8,
  },
  sectionTitle: {
    fontSize: 13, // 👈 "数据统计"/"最近活动"标题字号
    color: '#666',
    marginBottom: 12,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statNumber: {
    fontSize: 28, // 👈 统计数字字号
    fontWeight: '700',
    color: '#000',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 11, // 👈 统计标签字号（"全部想法"等）
    color: '#999',
    fontWeight: '500',
  },
  // 最近活动样式
  activitySection: {
    marginHorizontal: 20,
    marginTop: 8,
    marginBottom: 16,
  },
  activityList: {
    backgroundColor: '#FFF',
  },
  activityItem: {
    paddingVertical: 10,
    paddingHorizontal: 4,
    borderBottomWidth: 1,
    borderBottomColor: '#F5F5F5',
  },
  activityText: {
    fontSize: 13, // 👈 活动描述字号
    color: '#666',
    marginBottom: 4,
  },
  activityTitle: {
    fontSize: 13, // 👈 活动标题字号
    color: '#000',
    fontWeight: '500',
  },
  activityTime: {
    fontSize: 11, // 👈 活动时间字号
    color: '#999',
  },
  activityEmpty: {
    paddingVertical: 24,
    alignItems: 'center',
  },
  activityEmptyText: {
    fontSize: 13, // 👈 空态文字字号
    color: '#BBB',
    fontStyle: 'italic',
  },
  divider: {
    height: 1,
    backgroundColor: '#F0F0F0',
    marginHorizontal: 20,
    marginVertical: 12,
  },
  menuItems: {
    paddingTop: 8,
    paddingBottom: 12,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 24,
    backgroundColor: '#FFF',
  },
  menuLabel: {
    fontSize: 15, // 👈 菜单项文字字号
    color: '#000',
    flex: 1,
    fontWeight: '500',
  },
  menuItemDisabled: {
    opacity: 0.4,
  },
  menuLabelDisabled: {
    color: '#CCC',
  },
  menuArrow: {
    fontSize: 18, // 👈 菜单箭头字号
    color: '#CCC',
    fontWeight: '300',
  },
  footer: {
    paddingVertical: 20,
    paddingHorizontal: 24,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  version: {
    fontSize: 11, // 👈 版本号字号
    color: '#BBB',
    letterSpacing: 0.5,
  },
});

export default SideMenu;

