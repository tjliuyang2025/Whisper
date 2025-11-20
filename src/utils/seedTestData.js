// 测试数据 - 为念念 App 创建真实场景的测试数据
import * as SQLite from 'expo-sqlite';

// 辅助函数：生成过去的时间
function daysAgo(days, hours = 0, minutes = 0) {
  const date = new Date();
  date.setDate(date.getDate() - days);
  date.setHours(date.getHours() - hours);
  date.setMinutes(date.getMinutes() - minutes);
  return date.toISOString();
}

function hoursAgo(hours, minutes = 0) {
  const date = new Date();
  date.setHours(date.getHours() - hours);
  date.setMinutes(date.getMinutes() - minutes);
  return date.toISOString();
}

function minutesAgo(minutes) {
  const date = new Date();
  date.setMinutes(date.getMinutes() - minutes);
  return date.toISOString();
}

export const seedTestData = () => {
  try {
    // 打开数据库
    const db = SQLite.openDatabaseSync('whisper.db');
    
    console.log('🗑️  清空现有数据...');
    db.execSync('DELETE FROM thoughts');
    db.execSync('DELETE FROM idea_cards');
    console.log('✅ 数据已清空');

    console.log('📝 开始创建测试数据...');

    // ========== 用例 1: 周末计划的演变 ==========
    const card1Time = daysAgo(2, 20, 30);
    db.runSync(
      `INSERT INTO idea_cards (id, title, initial_thought, initial_thought_time, created_at, updated_at, is_completed)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      ['card-1', '周末计划', '这周末想去爬山，呼吸新鲜空气', card1Time, card1Time, daysAgo(0, 2), 1]
    );
    db.runSync(`INSERT INTO thoughts (id, card_id, content, created_at) VALUES (?, ?, ?, ?)`,
      ['thought-1-1', 'card-1', '算了，天气预报说要下雨，改成去商场逛街吧', daysAgo(1, 8)]);
    db.runSync(`INSERT INTO thoughts (id, card_id, content, created_at) VALUES (?, ?, ?, ?)`,
      ['thought-1-2', 'card-1', '商场人太多了，不如去看电影？', daysAgo(1, 4)]);
    db.runSync(`INSERT INTO thoughts (id, card_id, content, created_at) VALUES (?, ?, ?, ?)`,
      ['thought-1-3', 'card-1', '电影票卖完了，干脆在家躺平看剧', daysAgo(1, 2)]);
    db.runSync(`INSERT INTO thoughts (id, card_id, content, created_at) VALUES (?, ?, ?, ?)`,
      ['thought-1-4', 'card-1', '躺了一天好爽，下周末继续爬山！', daysAgo(0, 2)]);

    // ========== 用例 2: 换工作的纠结 ==========
    const card2Time = daysAgo(3, 10);
    db.runSync(
      `INSERT INTO idea_cards (id, title, initial_thought, initial_thought_time, created_at, updated_at, is_completed)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      ['card-2', '要不要跳槽', '现在的工作太累了，想换个轻松点的', card2Time, card2Time, hoursAgo(2), 0]
    );
    db.runSync(`INSERT INTO thoughts (id, card_id, content, created_at) VALUES (?, ?, ?, ?)`,
      ['thought-2-1', 'card-2', '但是现在的同事都很好，舍不得', daysAgo(2, 14)]);
    db.runSync(`INSERT INTO thoughts (id, card_id, content, created_at) VALUES (?, ?, ?, ?)`,
      ['thought-2-2', 'card-2', '看了下招聘网站，新工作工资高30%诶', daysAgo(1, 9)]);
    db.runSync(`INSERT INTO thoughts (id, card_id, content, created_at) VALUES (?, ?, ?, ?)`,
      ['thought-2-3', 'card-2', '可是要996，算了还是现在这个好', hoursAgo(8)]);
    db.runSync(`INSERT INTO thoughts (id, card_id, content, created_at) VALUES (?, ?, ?, ?)`,
      ['thought-2-4', 'card-2', '再观察一个月，如果还是这么累就走', hoursAgo(2)]);

    // ========== 用例 3: 晚饭吃什么 ==========
    const card3Time = hoursAgo(3, 30);
    db.runSync(
      `INSERT INTO idea_cards (id, title, initial_thought, initial_thought_time, created_at, updated_at, is_completed)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      ['card-3', '今晚吃啥', '想吃火锅', card3Time, card3Time, hoursAgo(0, 40), 1]
    );
    db.runSync(`INSERT INTO thoughts (id, card_id, content, created_at) VALUES (?, ?, ?, ?)`,
      ['thought-3-1', 'card-3', '火锅太贵了，吃麻辣烫吧', hoursAgo(3, 15)]);
    db.runSync(`INSERT INTO thoughts (id, card_id, content, created_at) VALUES (?, ?, ?, ?)`,
      ['thought-3-2', 'card-3', '麻辣烫也不便宜，煮泡面？', hoursAgo(3)]);
    db.runSync(`INSERT INTO thoughts (id, card_id, content, created_at) VALUES (?, ?, ?, ?)`,
      ['thought-3-3', 'card-3', '还是点外卖吧，烤肉饭！', hoursAgo(1, 45)]);
    db.runSync(`INSERT INTO thoughts (id, card_id, content, created_at) VALUES (?, ?, ?, ?)`,
      ['thought-3-4', 'card-3', '外卖满减不够，加个奶茶凑单', hoursAgo(0, 40)]);

    // ========== 用例 4: 学习计划 ==========
    const card4Time = daysAgo(7);
    db.runSync(
      `INSERT INTO idea_cards (id, title, initial_thought, initial_thought_time, created_at, updated_at, is_completed)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      ['card-4', '学习新技能', '想学 Python，每天学2小时', card4Time, card4Time, daysAgo(3), 0]
    );
    db.runSync(`INSERT INTO thoughts (id, card_id, content, created_at) VALUES (?, ?, ?, ?)`,
      ['thought-4-1', 'card-4', '学了10分钟，好难，先看会手机', daysAgo(6, 20)]);
    db.runSync(`INSERT INTO thoughts (id, card_id, content, created_at) VALUES (?, ?, ?, ?)`,
      ['thought-4-2', 'card-4', '今天太累了，明天再学', daysAgo(5, 21)]);
    db.runSync(`INSERT INTO thoughts (id, card_id, content, created_at) VALUES (?, ?, ?, ?)`,
      ['thought-4-3', 'card-4', '算了，还是学 PS 吧，更实用', daysAgo(4, 10)]);
    db.runSync(`INSERT INTO thoughts (id, card_id, content, created_at) VALUES (?, ?, ?, ?)`,
      ['thought-4-4', 'card-4', 'PS 也好难，不如学做饭？', daysAgo(3)]);

    // ========== 用例 5: 买不买这件衣服 ==========
    const card5Time = daysAgo(1, 15);
    db.runSync(
      `INSERT INTO idea_cards (id, title, initial_thought, initial_thought_time, created_at, updated_at, is_completed)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      ['card-5', '那件黑色卫衣', '好喜欢，但是有点贵，要不要买', card5Time, card5Time, hoursAgo(1), 1]
    );
    db.runSync(`INSERT INTO thoughts (id, card_id, content, created_at) VALUES (?, ?, ?, ?)`,
      ['thought-5-1', 'card-5', '加购物车了，等降价', daysAgo(1, 14)]);
    db.runSync(`INSERT INTO thoughts (id, card_id, content, created_at) VALUES (?, ?, ?, ?)`,
      ['thought-5-2', 'card-5', '看了下，其实也不是很贵', daysAgo(1, 2)]);
    db.runSync(`INSERT INTO thoughts (id, card_id, content, created_at) VALUES (?, ?, ?, ?)`,
      ['thought-5-3', 'card-5', '但是我已经有3件黑色卫衣了', hoursAgo(10)]);
    db.runSync(`INSERT INTO thoughts (id, card_id, content, created_at) VALUES (?, ?, ?, ?)`,
      ['thought-5-4', 'card-5', '管他呢，买了！开心最重要', hoursAgo(4)]);
    db.runSync(`INSERT INTO thoughts (id, card_id, content, created_at) VALUES (?, ?, ?, ?)`,
      ['thought-5-5', 'card-5', '下单了，等收货', hoursAgo(1)]);

    // ========== 用例 6: 健身计划 ==========
    const card6Time = daysAgo(30);
    db.runSync(
      `INSERT INTO idea_cards (id, title, initial_thought, initial_thought_time, created_at, updated_at, is_completed)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      ['card-6', '开始健身', '明天开始，每天跑步5公里', card6Time, card6Time, daysAgo(10), 0]
    );
    db.runSync(`INSERT INTO thoughts (id, card_id, content, created_at) VALUES (?, ?, ?, ?)`,
      ['thought-6-1', 'card-6', '跑了1公里，腿疼', daysAgo(29)]);
    db.runSync(`INSERT INTO thoughts (id, card_id, content, created_at) VALUES (?, ?, ?, ?)`,
      ['thought-6-2', 'card-6', '改成每天1公里吧', daysAgo(27)]);
    db.runSync(`INSERT INTO thoughts (id, card_id, content, created_at) VALUES (?, ?, ?, ?)`,
      ['thought-6-3', 'card-6', '下雨了，今天不跑了', daysAgo(23)]);
    db.runSync(`INSERT INTO thoughts (id, card_id, content, created_at) VALUES (?, ?, ?, ?)`,
      ['thought-6-4', 'card-6', '要不改成在家做瑜伽？', daysAgo(16)]);
    db.runSync(`INSERT INTO thoughts (id, card_id, content, created_at) VALUES (?, ?, ?, ?)`,
      ['thought-6-5', 'card-6', '算了，健康的定义不只是运动', daysAgo(10)]);

    // ========== 用例 7: 给朋友的生日礼物 ==========
    const card7Time = daysAgo(5);
    db.runSync(
      `INSERT INTO idea_cards (id, title, initial_thought, initial_thought_time, created_at, updated_at, is_completed)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      ['card-7', '小李生日送什么', '送个游戏手柄吧，他喜欢打游戏', card7Time, card7Time, minutesAgo(30), 1]
    );
    db.runSync(`INSERT INTO thoughts (id, card_id, content, created_at) VALUES (?, ?, ?, ?)`,
      ['thought-7-1', 'card-7', '手柄太贵了，送个鼠标垫？', daysAgo(4)]);
    db.runSync(`INSERT INTO thoughts (id, card_id, content, created_at) VALUES (?, ?, ?, ?)`,
      ['thought-7-2', 'card-7', '鼠标垫太便宜了，显得我小气', daysAgo(3)]);
    db.runSync(`INSERT INTO thoughts (id, card_id, content, created_at) VALUES (?, ?, ?, ?)`,
      ['thought-7-3', 'card-7', '要不送书？他说过想看《三体》', daysAgo(2)]);
    db.runSync(`INSERT INTO thoughts (id, card_id, content, created_at) VALUES (?, ?, ?, ?)`,
      ['thought-7-4', 'card-7', '书太普通了，送个乐高？', daysAgo(1)]);
    db.runSync(`INSERT INTO thoughts (id, card_id, content, created_at) VALUES (?, ?, ?, ?)`,
      ['thought-7-5', 'card-7', '就送手柄吧，第一想法最真实', minutesAgo(30)]);

    console.log('✅ 测试数据创建完成！');
    console.log('📊 数据统计：');
    console.log('   - 总卡片数：7');
    console.log('   - 已完成：4');
    console.log('   - 进行中：3');
    console.log('   - 总想法数：33');
    
    return true;
  } catch (error) {
    console.error('❌ 创建测试数据失败:', error);
    return false;
  }
};

