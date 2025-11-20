import * as SQLite from 'expo-sqlite';

// 打开数据库
const db = SQLite.openDatabaseSync('whisper.db');

// 初始化数据库表
export const initDatabase = () => {
  try {
    // 创建想法卡片表
    db.execSync(`
      CREATE TABLE IF NOT EXISTS idea_cards (
        id TEXT PRIMARY KEY,
        title TEXT NOT NULL,
        initial_thought TEXT NOT NULL,
        initial_thought_time TEXT NOT NULL,
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL,
        is_completed INTEGER DEFAULT 0
      );
    `);

    // 创建想法表
    db.execSync(`
      CREATE TABLE IF NOT EXISTS thoughts (
        id TEXT PRIMARY KEY,
        card_id TEXT NOT NULL,
        content TEXT NOT NULL,
        created_at TEXT NOT NULL,
        FOREIGN KEY (card_id) REFERENCES idea_cards (id) ON DELETE CASCADE
      );
    `);

    // 创建索引以提高查询性能
    db.execSync(`
      CREATE INDEX IF NOT EXISTS idx_thoughts_card_id ON thoughts(card_id);
    `);
    
    db.execSync(`
      CREATE INDEX IF NOT EXISTS idx_thoughts_created_at ON thoughts(created_at);
    `);

    // 创建活动记录表
    db.execSync(`
      CREATE TABLE IF NOT EXISTS activities (
        id TEXT PRIMARY KEY,
        type TEXT NOT NULL,
        card_id TEXT,
        card_title TEXT,
        created_at TEXT NOT NULL
      );
    `);

    db.execSync(`
      CREATE INDEX IF NOT EXISTS idx_activities_created_at ON activities(created_at);
    `);

    console.log('数据库初始化成功');
  } catch (error) {
    console.error('数据库初始化失败:', error);
  }
};

// 生成UUID
const generateUUID = () => {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
    const r = Math.random() * 16 | 0;
    const v = c === 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
};

// 想法卡片相关操作
export const IdeaCardService = {
  // 获取所有想法卡片（包含最初想法和最近2条想法）
  getAllCards: (sortBy = 'updated_at') => {
    try {
      // 确保 sortBy 是有效的列名，防止 SQL 注入
      const validSortColumns = ['updated_at', 'created_at', 'initial_thought_time'];
      const sortColumn = validSortColumns.includes(sortBy) ? sortBy : 'updated_at';
      
      const cards = db.getAllSync(
        `SELECT * FROM idea_cards ORDER BY ${sortColumn} DESC`
      );

      // 为每个卡片获取想法列表
      return cards.map(card => {
        // 获取所有想法（用于计数）
        const allThoughts = db.getAllSync(
          'SELECT * FROM thoughts WHERE card_id = ? ORDER BY created_at DESC',
          [card.id]
        );

        // 获取最近2条想法
        const recentThoughts = allThoughts.slice(0, 2);

        return {
          ...card,
          thoughts: recentThoughts,
          thoughtCount: allThoughts.length + 1, // +1 包括最初想法
        };
      });
    } catch (error) {
      console.error('获取想法卡片失败:', error);
      return [];
    }
  },

  // 根据ID获取单个想法卡片（包含所有想法）
  getCardById: (cardId) => {
    try {
      const card = db.getFirstSync(
        'SELECT * FROM idea_cards WHERE id = ?',
        [cardId]
      );

      if (!card) return null;

      // 获取所有想法
      const thoughts = db.getAllSync(
        'SELECT * FROM thoughts WHERE card_id = ? ORDER BY created_at DESC',
        [cardId]
      );

      return {
        ...card,
        thoughts,
        thoughtCount: thoughts.length + 1, // +1 包括最初想法
      };
    } catch (error) {
      console.error('获取想法卡片详情失败:', error);
      return null;
    }
  },

  // 创建新的想法卡片
  createCard: (title, initialThought) => {
    try {
      const id = generateUUID();
      const now = new Date().toISOString();

      db.runSync(
        `INSERT INTO idea_cards (id, title, initial_thought, initial_thought_time, created_at, updated_at)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [id, title, initialThought, now, now, now]
      );

      return {
        id,
        title,
        initial_thought: initialThought,
        initial_thought_time: now,
        created_at: now,
        updated_at: now,
        thoughts: [],
        thoughtCount: 1,
      };
    } catch (error) {
      console.error('创建想法卡片失败:', error);
      return null;
    }
  },

  // 更新想法卡片
  updateCard: (cardId, title, initialThought) => {
    try {
      const now = new Date().toISOString();

      db.runSync(
        `UPDATE idea_cards 
         SET title = ?, initial_thought = ?, updated_at = ?
         WHERE id = ?`,
        [title, initialThought, now, cardId]
      );

      return true;
    } catch (error) {
      console.error('更新想法卡片失败:', error);
      return false;
    }
  },

  // 删除想法卡片
  deleteCard: (cardId) => {
    try {
      // 先删除关联的想法
      db.runSync('DELETE FROM thoughts WHERE card_id = ?', [cardId]);
      
      // 再删除卡片
      db.runSync('DELETE FROM idea_cards WHERE id = ?', [cardId]);

      return true;
    } catch (error) {
      console.error('删除想法卡片失败:', error);
      return false;
    }
  },

  // 标记为完成/取消完成
  markAsCompleted: (cardId, isCompleted) => {
    try {
      const now = new Date().toISOString();
      
      db.runSync(
        `UPDATE idea_cards 
         SET is_completed = ?, updated_at = ?
         WHERE id = ?`,
        [isCompleted ? 1 : 0, now, cardId]
      );

      return true;
    } catch (error) {
      console.error('标记完成失败:', error);
      return false;
    }
  },
};

// 想法相关操作
export const ThoughtService = {
  // 添加新想法
  addThought: (cardId, content) => {
    try {
      const id = generateUUID();
      const now = new Date().toISOString();

      db.runSync(
        `INSERT INTO thoughts (id, card_id, content, created_at)
         VALUES (?, ?, ?, ?)`,
        [id, cardId, content, now]
      );

      // 更新卡片的更新时间
      db.runSync(
        'UPDATE idea_cards SET updated_at = ? WHERE id = ?',
        [now, cardId]
      );

      return {
        id,
        card_id: cardId,
        content,
        created_at: now,
      };
    } catch (error) {
      console.error('添加想法失败:', error);
      return null;
    }
  },

  // 更新想法
  updateThought: (thoughtId, content) => {
    try {
      db.runSync(
        'UPDATE thoughts SET content = ? WHERE id = ?',
        [content, thoughtId]
      );

      return true;
    } catch (error) {
      console.error('更新想法失败:', error);
      return false;
    }
  },

  // 删除想法
  deleteThought: (thoughtId, cardId) => {
    try {
      db.runSync('DELETE FROM thoughts WHERE id = ?', [thoughtId]);

      // 更新卡片的更新时间
      const now = new Date().toISOString();
      db.runSync(
        'UPDATE idea_cards SET updated_at = ? WHERE id = ?',
        [now, cardId]
      );

      return true;
    } catch (error) {
      console.error('删除想法失败:', error);
      return false;
    }
  },
};

// 活动记录相关操作
export const ActivityService = {
  // 记录活动
  logActivity: (type, cardId = null, cardTitle = null) => {
    try {
      const id = generateUUID();
      const now = new Date().toISOString();

      db.runSync(
        `INSERT INTO activities (id, type, card_id, card_title, created_at)
         VALUES (?, ?, ?, ?, ?)`,
        [id, type, cardId, cardTitle, now]
      );

      return true;
    } catch (error) {
      console.error('记录活动失败:', error);
      return false;
    }
  },

  // 获取最近的活动记录
  getRecentActivities: (limit = 5) => {
    try {
      const activities = db.getAllSync(
        'SELECT * FROM activities ORDER BY created_at DESC LIMIT ?',
        [limit]
      );

      return activities;
    } catch (error) {
      console.error('获取活动记录失败:', error);
      return [];
    }
  },

  // 清理旧的活动记录（保留最近100条）
  cleanOldActivities: () => {
    try {
      db.runSync(`
        DELETE FROM activities 
        WHERE id NOT IN (
          SELECT id FROM activities 
          ORDER BY created_at DESC 
          LIMIT 100
        )
      `);
      return true;
    } catch (error) {
      console.error('清理活动记录失败:', error);
      return false;
    }
  },
};

export default db;

