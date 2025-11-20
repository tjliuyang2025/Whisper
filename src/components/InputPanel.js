import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Modal,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
} from 'react-native';

const InputPanel = ({ 
  visible, 
  onClose, 
  onSubmit, 
  title = '新建想法', 
  showTitle = true,
  initialTitle = '',
  initialContent = '',
}) => {
  const [ideaTitle, setIdeaTitle] = useState(initialTitle);
  const [content, setContent] = useState(initialContent);
  const titleInputRef = React.useRef(null);
  const contentInputRef = React.useRef(null);

  // 获取当天日期
  const getTodayDate = () => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  // 当初始值改变时更新状态
  React.useEffect(() => {
    if (visible) {
      setIdeaTitle(initialTitle);
      setContent(initialContent);
      // 延迟聚焦，如果有标题栏则聚焦标题，否则聚焦内容
      setTimeout(() => {
        if (showTitle) {
          titleInputRef.current?.focus();
        } else {
          contentInputRef.current?.focus();
        }
      }, 300);
    }
  }, [visible, initialTitle, initialContent, showTitle]);

  const handleSubmit = () => {
    if (showTitle && !ideaTitle.trim()) {
      alert('请输入标题');
      return;
    }
    if (!content.trim()) {
      alert('请输入内容');
      return;
    }

    onSubmit(showTitle ? ideaTitle.trim() : null, content.trim());
    setIdeaTitle('');
    setContent('');
  };

  const handleClose = () => {
    setIdeaTitle('');
    setContent('');
    onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={handleClose}
    >
      <TouchableWithoutFeedback onPress={handleClose}>
        <View style={styles.overlay}>
          <TouchableWithoutFeedback onPress={(e) => e.stopPropagation()}>
            <KeyboardAvoidingView
              behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
              style={styles.container}
            >
              <View style={styles.panel}>
              {/* 顶部栏 */}
              <View style={styles.header}>
                <TouchableOpacity onPress={handleClose}>
                  <Text style={styles.cancelButton}>取消</Text>
                </TouchableOpacity>
                <Text style={styles.headerTitle}>{title}</Text>
                <TouchableOpacity onPress={handleSubmit}>
                  <Text style={styles.submitButton}>确认</Text>
                </TouchableOpacity>
              </View>

              {/* 输入区域 */}
              <View style={styles.inputContainer}>
                {showTitle && (
                  <TextInput
                    ref={titleInputRef}
                    style={styles.titleInput}
                    placeholder="标题"
                    placeholderTextColor="#999"
                    value={ideaTitle}
                    onChangeText={setIdeaTitle}
                    maxLength={50}
                    returnKeyType="next"
                    onSubmitEditing={() => contentInputRef.current?.focus()}
                  />
                )}
                <TextInput
                  ref={contentInputRef}
                  style={[styles.contentInput, !showTitle && styles.contentInputFull]}
                  placeholder={showTitle ? `今天是${getTodayDate()}，你在想什么呢...` : "输入新的想法..."}
                  placeholderTextColor="#999"
                  value={content}
                  onChangeText={setContent}
                  multiline
                  textAlignVertical="top"
                />
              </View>
              </View>
            </KeyboardAvoidingView>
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
  },
  container: {
    justifyContent: 'flex-end',
  },
  panel: {
    backgroundColor: '#FFF',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingBottom: 20,
    maxHeight: '80%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E8E8E8',
  },
  headerTitle: {
    fontSize: 16, // 👈 输入面板顶部标题"新建想法"/"编辑想法"字号
    fontWeight: '600',
    color: '#333',
  },
  cancelButton: {
    fontSize: 14, // 👈 "取消"按钮字号
    color: '#999',
  },
  submitButton: {
    fontSize: 14, // 👈 "确认"按钮字号
    color: '#333',
    fontWeight: '600',
  },
  inputContainer: {
    padding: 20,
  },
  titleInput: {
    fontSize: 18, // 👈 输入面板标题输入框字号
    fontWeight: '600',
    color: '#333',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E8E8E8',
    marginBottom: 16,
  },
  contentInput: {
    fontSize: 16, // 👈 输入面板内容输入框字号
    color: '#333',
    minHeight: 150,
    maxHeight: 300,
  },
  contentInputFull: {
    minHeight: 200,
  },
});

export default InputPanel;

