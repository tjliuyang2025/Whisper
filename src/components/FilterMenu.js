import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  TouchableWithoutFeedback,
} from 'react-native';

const FilterMenu = ({ visible, onClose, currentFilters, onApplyFilters }) => {
  const [sortBy, setSortBy] = React.useState(currentFilters.sortBy);
  const [status, setStatus] = React.useState(currentFilters.status);

  React.useEffect(() => {
    if (visible) {
      setSortBy(currentFilters.sortBy);
      setStatus(currentFilters.status);
    }
  }, [visible, currentFilters]);

  const handleApply = () => {
    onApplyFilters({ sortBy, status });
    onClose();
  };

  const sortOptions = [
    { value: 'updated_at', label: '最近更新' },
    { value: 'created_at', label: '最早创建' },
    { value: 'thought_count', label: '想法最多' },
  ];

  const statusOptions = [
    { value: 'all', label: '全部' },
    { value: 'active', label: '进行中' },
    { value: 'completed', label: '已完成' },
  ];

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.overlay}>
          <View style={styles.menuContainer}>
            {/* 排序部分 */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>排序</Text>
              {sortOptions.map((option, index) => (
                <TouchableOpacity
                  key={option.value}
                  style={[
                    styles.menuItem,
                    index === sortOptions.length - 1 && styles.lastItemInSection,
                  ]}
                  onPress={() => {
                    setSortBy(option.value);
                    handleApply();
                  }}
                >
                  <Text
                    style={[
                      styles.menuText,
                      sortBy === option.value && styles.selectedText,
                    ]}
                  >
                    {option.label}
                  </Text>
                  {sortBy === option.value && (
                    <Text style={styles.checkmark}>✓</Text>
                  )}
                </TouchableOpacity>
              ))}
            </View>

            {/* 分隔线 */}
            <View style={styles.divider} />

            {/* 状态部分 */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>状态</Text>
              {statusOptions.map((option, index) => (
                <TouchableOpacity
                  key={option.value}
                  style={[
                    styles.menuItem,
                    index === statusOptions.length - 1 && styles.lastItemInSection,
                  ]}
                  onPress={() => {
                    setStatus(option.value);
                    handleApply();
                  }}
                >
                  <Text
                    style={[
                      styles.menuText,
                      status === option.value && styles.selectedText,
                    ]}
                  >
                    {option.label}
                  </Text>
                  {status === option.value && (
                    <Text style={styles.checkmark}>✓</Text>
                  )}
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    paddingTop: 60,
    paddingRight: 16,
    alignItems: 'flex-end',
  },
  menuContainer: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    minWidth: 160,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  section: {
    paddingVertical: 8,
  },
  sectionTitle: {
    fontSize: 13, // 👈 筛选菜单分组标题字号
    color: '#999',
    fontWeight: '600',
    paddingHorizontal: 16,
    paddingVertical: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  lastItemInSection: {
    paddingBottom: 8,
  },
  menuText: {
    fontSize: 15, // 👈 筛选菜单选项文字字号
    color: '#333',
  },
  selectedText: {
    color: '#007AFF',
    fontWeight: '600',
  },
  checkmark: {
    fontSize: 18, // 👈 筛选菜单选中标记字号
    color: '#007AFF',
    fontWeight: '600',
  },
  divider: {
    height: 1,
    backgroundColor: '#E8E8E8',
    marginHorizontal: 16,
  },
});

export default FilterMenu;


