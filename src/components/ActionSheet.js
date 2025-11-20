import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  TouchableWithoutFeedback,
} from 'react-native';

const ActionSheet = ({ visible, onClose, options }) => {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.overlay}>
          <TouchableWithoutFeedback>
            <View style={styles.container}>
              {options.map((option, index) => (
                <TouchableOpacity
                  key={index}
                  style={[
                    styles.option,
                    option.destructive && styles.destructiveOption,
                    index === 0 && styles.firstOption,
                    index === options.length - 1 && styles.lastOption,
                  ]}
                  onPress={() => {
                    option.onPress();
                    onClose();
                  }}
                >
                  <Text
                    style={[
                      styles.optionText,
                      option.destructive && styles.destructiveText,
                    ]}
                  >
                    {option.label}
                  </Text>
                </TouchableOpacity>
              ))}
              <TouchableOpacity
                style={[styles.option, styles.cancelOption]}
                onPress={onClose}
              >
                <Text style={styles.cancelText}>取消</Text>
              </TouchableOpacity>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
    paddingBottom: 20,
  },
  container: {
    marginHorizontal: 16,
  },
  option: {
    backgroundColor: '#FFF',
    paddingVertical: 16,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#E8E8E8',
  },
  firstOption: {
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },
  lastOption: {
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
    borderBottomWidth: 0,
  },
  optionText: {
    fontSize: 16,
    color: '#333',
  },
  destructiveOption: {
    backgroundColor: '#FFF',
  },
  destructiveText: {
    color: '#FF3B30',
  },
  cancelOption: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    marginTop: 8,
    borderBottomWidth: 0,
  },
  cancelText: {
    fontSize: 16,
    color: '#007AFF',
    fontWeight: '600',
  },
});

export default ActionSheet;

