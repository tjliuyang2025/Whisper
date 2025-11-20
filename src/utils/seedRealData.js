import * as SQLite from 'expo-sqlite';

/**
 * 清空现有数据并插入真实场景测试数据
 */
export const seedRealData = async () => {
  try {
    console.log('🌱 开始插入真实场景测试数据...');
    
    const db = SQLite.openDatabaseSync('whisper.db');
    
    // 清空现有数据
    db.execSync('DELETE FROM thoughts');
    db.execSync('DELETE FROM idea_cards');
    db.execSync('DELETE FROM activities');
    
    console.log('✅ 已清空现有数据');
    
    // 获取当前时间
    const now = new Date();
    
    // 辅助函数：生成指定天数前的时间
    const daysAgo = (days, hours = 0) => {
      const date = new Date(now);
      date.setDate(date.getDate() - days);
      date.setHours(date.getHours() - hours);
      return date.toISOString();
    };
    
    // 用例1：周末去哪玩（已完成）
    const card1Time = daysAgo(2, 10);
    db.runSync(
      `INSERT INTO idea_cards (id, title, initial_thought, initial_thought_time, created_at, updated_at, is_completed)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      ['card-1', '周末去哪玩', '想去吃火锅！好久没吃了，馋死了🔥 上次吃还是一个月前，那家老店的麻辣锅底真的绝了，想起来就流口水。这周末一定要去！', card1Time, card1Time, daysAgo(2, 1), 1]
    );
    
    db.runSync(
      `INSERT INTO thoughts (id, card_id, content, created_at)
       VALUES (?, ?, ?, ?)`,
      ['thought-1-1', 'card-1', '算了，火锅太腻了，改去看电影吧，听说最近有部悬疑片不错', daysAgo(2, 6)]
    );
    
    db.runSync(
      `INSERT INTO thoughts (id, card_id, content, created_at)
       VALUES (?, ?, ?, ?)`,
      ['thought-1-2', 'card-1', '查了下，电影票好贵啊...要不去公园散步？天气挺好的', daysAgo(2, 4)]
    );
    
    db.runSync(
      `INSERT INTO thoughts (id, card_id, content, created_at)
       VALUES (?, ?, ?, ?)`,
      ['thought-1-3', 'card-1', '突然想起来家里还有一堆衣服没洗，还是在家收拾一下吧😂', daysAgo(2, 3)]
    );
    
    db.runSync(
      `INSERT INTO thoughts (id, card_id, content, created_at)
       VALUES (?, ?, ?, ?)`,
      ['thought-1-4', 'card-1', '收拾完了突然精神了，叫了外卖火锅，在家吃也挺爽的哈哈哈', daysAgo(2, 1)]
    );
    
    // 用例2：要不要换工作（进行中）
    const card2Time = daysAgo(45);
    db.runSync(
      `INSERT INTO idea_cards (id, title, initial_thought, initial_thought_time, created_at, updated_at, is_completed)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      ['card-2', '要不要换工作', '今天又被领导批了，好想辞职...这份工作做得我太累了，感觉每天都在内耗。工资也不高，发展空间也有限。公司的氛围也不太好，同事之间勾心斗角的，真的很烦。认真考虑要不要换一家公司了，趁着年轻多试试。', card2Time, card2Time, daysAgo(1), 0]
    );
    
    db.runSync(
      `INSERT INTO thoughts (id, card_id, content, created_at)
       VALUES (?, ?, ?, ?)`,
      ['thought-2-1', 'card-2', '冷静想了想，现在经济形势不好，找工作也难。而且现在的公司虽然累，但至少稳定，五险一金都齐全，福利也还行。先观望一下吧。', daysAgo(38)]
    );
    
    db.runSync(
      `INSERT INTO thoughts (id, card_id, content, created_at)
       VALUES (?, ?, ?, ?)`,
      ['thought-2-2', 'card-2', '年终奖发了，比预期少了5k...心态崩了。看来公司今年效益确实不好。开始在BOSS上看机会，有几家公司还不错，准备投简历试试。不试试怎么知道外面的机会怎么样。', daysAgo(30)]
    );
    
    db.runSync(
      `INSERT INTO thoughts (id, card_id, content, created_at)
       VALUES (?, ?, ?, ?)`,
      ['thought-2-3', 'card-2', '面了3家，拿到2个offer。但薪资涨幅没想象中大，而且都要求996。一个涨20%但通勤要2小时，另一个涨15%但业务不太稳定。突然觉得现在这份工作也还行？至少朝九晚六，偶尔加班。', daysAgo(15)]
    );
    
    db.runSync(
      `INSERT INTO thoughts (id, card_id, content, created_at)
       VALUES (?, ?, ?, ?)`,
      ['thought-2-4', 'card-2', '决定不跳了。跟领导聊了聊职业规划，他说Q2可以给我调整岗位，负责一个新项目。感觉还是有机会的。先做着看看，如果半年内没改善再走。', daysAgo(1)]
    );
    
    // 用例3：新家装修风格（已完成）
    const card3Time = daysAgo(20);
    db.runSync(
      `INSERT INTO idea_cards (id, title, initial_thought, initial_thought_time, created_at, updated_at, is_completed)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      ['card-3', '新家装修风格', '想要北欧风！简约、明亮、温馨。看了好多案例，特别喜欢那种原木色的家具配白墙，再加一些绿植，感觉整个家都会很舒服。', card3Time, card3Time, daysAgo(6), 1]
    );
    
    db.runSync(
      `INSERT INTO thoughts (id, card_id, content, created_at)
       VALUES (?, ?, ?, ?)`,
      ['thought-3-1', 'card-3', '看了好多案例，感觉北欧风有点冷淡...侘寂风好像更有质感？那种水泥灰的感觉很高级', daysAgo(18)]
    );
    
    db.runSync(
      `INSERT INTO thoughts (id, card_id, content, created_at)
       VALUES (?, ?, ?, ?)`,
      ['thought-3-2', 'card-3', '侘寂风太素了，老妈说像毛坯房😂还是奶油风温柔一点，米白色系看起来很舒服', daysAgo(15)]
    );
    
    db.runSync(
      `INSERT INTO thoughts (id, card_id, content, created_at)
       VALUES (?, ?, ?, ?)`,
      ['thought-3-3', 'card-3', '设计师说奶油风容易过时，推荐现代简约...我都不知道该听谁的了', daysAgo(10)]
    );
    
    db.runSync(
      `INSERT INTO thoughts (id, card_id, content, created_at)
       VALUES (?, ?, ?, ?)`,
      ['thought-3-4', 'card-3', '最终决定：客厅现代简约，卧室奶油风！各取所长！既有公共空间的简洁大方，又有私密空间的温馨舒适。', daysAgo(6)]
    );
    
    // 用例4：《被讨厌的勇气》（进行中）
    const card4Time = daysAgo(7);
    db.runSync(
      `INSERT INTO idea_cards (id, title, initial_thought, initial_thought_time, created_at, updated_at, is_completed)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      ['card-4', '《被讨厌的勇气》', '课题分离的概念很有意思。这本书讲的阿德勒心理学，核心就是"分离课题"，也就是说要区分哪些是自己的事，哪些是别人的事。', card4Time, card4Time, daysAgo(5), 0]
    );
    
    db.runSync(
      `INSERT INTO thoughts (id, card_id, content, created_at)
       VALUES (?, ?, ?, ?)`,
      ['thought-4-1', 'card-4', '别人怎么看我，是别人的课题，不是我的', daysAgo(6)]
    );
    
    db.runSync(
      `INSERT INTO thoughts (id, card_id, content, created_at)
       VALUES (?, ?, ?, ?)`,
      ['thought-4-2', 'card-4', '想起来上周的事，我确实太在意同事的评价了', daysAgo(5, 12)]
    );
    
    db.runSync(
      `INSERT INTO thoughts (id, card_id, content, created_at)
       VALUES (?, ?, ?, ?)`,
      ['thought-4-3', 'card-4', '下次再遇到类似情况，提醒自己：这不是我的课题', daysAgo(5)]
    );
    
    // 用例5：做个什么副业（进行中）
    const card5Time = daysAgo(10);
    db.runSync(
      `INSERT INTO idea_cards (id, title, initial_thought, initial_thought_time, created_at, updated_at, is_completed)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      ['card-5', '做个什么副业', '想做自媒体，分享职场经验，说不定能做起来。现在很多人都在做，我也有5年工作经验了，应该有些东西可以分享。而且时间比较自由，下班后就可以做。', card5Time, card5Time, daysAgo(0, 2), 0]
    );
    
    db.runSync(
      `INSERT INTO thoughts (id, card_id, content, created_at)
       VALUES (?, ?, ?, ?)`,
      ['thought-5-1', 'card-5', '研究了一下，自媒体太卷了，流量也难做。要不做线上课程？我擅长Excel，可以教别人', daysAgo(8)]
    );
    
    db.runSync(
      `INSERT INTO thoughts (id, card_id, content, created_at)
       VALUES (?, ?, ?, ?)`,
      ['thought-5-2', 'card-5', 'Excel课程市场也饱和了...换个思路，做知识付费社群？', daysAgo(6)]
    );
    
    db.runSync(
      `INSERT INTO thoughts (id, card_id, content, created_at)
       VALUES (?, ?, ?, ?)`,
      ['thought-5-3', 'card-5', '看了几个成功案例，社群运营需要持续输出，太耗精力。还是先从小红书分享开始吧，不求赚钱，先积累粉丝', daysAgo(3)]
    );
    
    db.runSync(
      `INSERT INTO thoughts (id, card_id, content, created_at)
       VALUES (?, ?, ?, ?)`,
      ['thought-5-4', 'card-5', '发了10篇笔记，涨了200粉！有人私信问能不能做咨询，看来这个方向可行！', daysAgo(1)]
    );
    
    db.runSync(
      `INSERT INTO thoughts (id, card_id, content, created_at)
       VALUES (?, ?, ?, ?)`,
      ['thought-5-5', 'card-5', '决定了！先做个人IP，后期可以接广告或者做付费咨询。每周至少更新3篇内容。', daysAgo(0, 2)]
    );
    
    // 用例6：今晚吃啥（已完成，最新）
    const card6Time = daysAgo(0, 5);
    db.runSync(
      `INSERT INTO idea_cards (id, title, initial_thought, initial_thought_time, created_at, updated_at, is_completed)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      ['card-6', '今晚吃啥', '想吃麻辣烫', card6Time, card6Time, daysAgo(0, 1), 1]
    );
    
    db.runSync(
      `INSERT INTO thoughts (id, card_id, content, created_at)
       VALUES (?, ?, ?, ?)`,
      ['thought-6-1', 'card-6', '不行，昨天吃了火锅，今天再吃辣胃受不了', daysAgo(0, 4)]
    );
    
    db.runSync(
      `INSERT INTO thoughts (id, card_id, content, created_at)
       VALUES (?, ?, ?, ?)`,
      ['thought-6-2', 'card-6', '那吃日料？', daysAgo(0, 3)]
    );
    
    db.runSync(
      `INSERT INTO thoughts (id, card_id, content, created_at)
       VALUES (?, ?, ?, ?)`,
      ['thought-6-3', 'card-6', '日料太贵了，算了', daysAgo(0, 2)]
    );
    
    db.runSync(
      `INSERT INTO thoughts (id, card_id, content, created_at)
       VALUES (?, ?, ?, ?)`,
      ['thought-6-4', 'card-6', '最后还是点了麻辣烫哈哈哈，微微辣！', daysAgo(0, 1)]
    );
    
    // 用例7：开始健身（进行中）
    const card7Time = daysAgo(25);
    db.runSync(
      `INSERT INTO idea_cards (id, title, initial_thought, initial_thought_time, created_at, updated_at, is_completed)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      ['card-7', '开始健身', '看到镜子里的自己吓到了，必须开始健身！目标：3个月瘦20斤！每天跑步5公里，戒零食！这次一定要坚持下来，不能再三天打鱼两天晒网了。体重已经飙到130了，再不减肥就真的要胖成球了。', card7Time, card7Time, daysAgo(4), 0]
    );
    
    db.runSync(
      `INSERT INTO thoughts (id, card_id, content, created_at)
       VALUES (?, ?, ?, ?)`,
      ['thought-7-1', 'card-7', '跑了3天，膝盖有点疼...改成快走吧，温和一点，循序渐进比较科学', daysAgo(21)]
    );
    
    db.runSync(
      `INSERT INTO thoughts (id, card_id, content, created_at)
       VALUES (?, ?, ?, ?)`,
      ['thought-7-2', 'card-7', '每天快走好无聊啊，下载了健身app，跟着视频练帕梅拉', daysAgo(16)]
    );
    
    db.runSync(
      `INSERT INTO thoughts (id, card_id, content, created_at)
       VALUES (?, ?, ?, ?)`,
      ['thought-7-3', 'card-7', '太累了，今天休息一天...明天再练', daysAgo(10)]
    );
    
    db.runSync(
      `INSERT INTO thoughts (id, card_id, content, created_at)
       VALUES (?, ?, ?, ?)`,
      ['thought-7-4', 'card-7', '好吧承认了，我坚持不下来😭先从饮食控制开始，运动以后再说。少吃外卖，多吃水果蔬菜。', daysAgo(4)]
    );
    
    // 用例8：妈妈生日礼物（已完成）
    const card8Time = daysAgo(3, 10);
    db.runSync(
      `INSERT INTO idea_cards (id, title, initial_thought, initial_thought_time, created_at, updated_at, is_completed)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      ['card-8', '妈妈生日礼物', '买个包？', card8Time, card8Time, daysAgo(3, 2), 1]
    );
    
    db.runSync(
      `INSERT INTO thoughts (id, card_id, content, created_at)
       VALUES (?, ?, ?, ?)`,
      ['thought-8-1', 'card-8', '妈妈不太用包...那买衣服？', daysAgo(3, 8)]
    );
    
    db.runSync(
      `INSERT INTO thoughts (id, card_id, content, created_at)
       VALUES (?, ?, ?, ?)`,
      ['thought-8-2', 'card-8', '我不知道她喜欢什么款式，买了她不穿就浪费了', daysAgo(3, 6)]
    );
    
    db.runSync(
      `INSERT INTO thoughts (id, card_id, content, created_at)
       VALUES (?, ?, ?, ?)`,
      ['thought-8-3', 'card-8', '要不买护肤品？正好她的精华快用完了', daysAgo(3, 4)]
    );
    
    db.runSync(
      `INSERT INTO thoughts (id, card_id, content, created_at)
       VALUES (?, ?, ?, ?)`,
      ['thought-8-4', 'card-8', '完美！再加一束花和一张手写卡片🌸', daysAgo(3, 2)]
    );
    
    console.log('✅ 测试数据插入成功！');
    console.log('📊 统计：');
    console.log('  - 8个想法卡片');
    console.log('  - 4个已完成，4个进行中');
    console.log('  - 32条想法记录');
    
    return true;
  } catch (error) {
    console.error('❌ 插入测试数据失败:', error);
    return false;
  }
};

