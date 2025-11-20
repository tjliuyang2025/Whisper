// 格式化时间显示
export const formatTime = (dateString) => {
  const date = new Date(dateString);
  const now = new Date();
  
  // 计算时间差（毫秒）
  const diff = now - date;
  const diffDays = Math.floor(diff / (1000 * 60 * 60 * 24));
  
  // 获取日期部分
  const dateOnly = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const nowOnly = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const daysDiff = Math.floor((nowOnly - dateOnly) / (1000 * 60 * 60 * 24));
  
  // 格式化时间（HH:MM）
  const hours = date.getHours().toString().padStart(2, '0');
  const minutes = date.getMinutes().toString().padStart(2, '0');
  const timeStr = `${hours}:${minutes}`;
  
  // 根据时间差返回不同格式
  if (daysDiff === 0) {
    // 今天
    return `今天 ${timeStr}`;
  } else if (daysDiff === 1) {
    // 昨天
    return `昨天 ${timeStr}`;
  } else if (daysDiff === 2) {
    // 前天
    return `前天 ${timeStr}`;
  } else {
    // 更早的日期，显示月-日 时:分
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const day = date.getDate().toString().padStart(2, '0');
    return `${month}-${day} ${timeStr}`;
  }
};

// 格式化日期（用于最初想法的时间标签）
export const formatDate = (dateString) => {
  const date = new Date(dateString);
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  const day = date.getDate().toString().padStart(2, '0');
  return `${month}-${day}`;
};

// 获取相对时间描述
export const getRelativeTime = (dateString) => {
  const date = new Date(dateString);
  const now = new Date();
  const diff = now - date;
  
  const seconds = Math.floor(diff / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);
  
  if (seconds < 60) {
    return '刚刚';
  } else if (minutes < 60) {
    return `${minutes}分钟前`;
  } else if (hours < 24) {
    return `${hours}小时前`;
  } else if (days < 7) {
    return `${days}天前`;
  } else {
    return formatDate(dateString);
  }
};

