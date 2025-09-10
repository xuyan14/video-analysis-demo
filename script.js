// 全局变量
let currentTab = 'complete'; // 当前选中的tab: 'complete' 或 'shot'
let currentPage = 1;
let isLoading = false;

// 编辑卖点相关变量
let editingVideoId = null;
let editingVideoTab = null;
let editingSellingPoints = [];

// 卖点统计缓存
let sellingPointCounts = {};

// Mock数据
const mockVideoData = [
    {
        id: 1,
        thumbnail: 'https://via.placeholder.com/200x112/667eea/ffffff',
        videoUrl: 'https://contentvideo.appsimg.com/otd-vtd/0/video_upload_1755855226163_565271755855226583.mp4',
        title: '卡姿兰黑磁散粉 - 持妆8小时不脱妆',
        productName: '卡姿兰黑磁散粉',
        category: '美妆个护 > 彩妆 > 散粉',
        storageTime: '2024-01-15',
        category1: 'beauty',
        category2: 'makeup',
        category3: 'powder',
        uploadTime: '2024-01-15',
        views: 125600,
        engagement: 8.5,
        sellingPoints: ['持妆8小时', '粉质细腻', '防水防汗', '自然哑光'],
        sellingPointScripts: {
            '持妆8小时': '这款散粉能够持妆长达8小时，让你从早到晚都保持完美妆容！',
            '粉质细腻': '超细腻的粉质，轻轻一扫就能打造自然无瑕的肌肤效果。',
            '防水防汗': '即使是夏天出汗或者下雨天，妆容依然牢固不脱落。',
            '自然哑光': '打造自然哑光质感，告别油光满面的尴尬！'
        },
        sceneDescription: '室内化妆台场景，柔和自然光线，模特正在使用散粉定妆，画面清晰展示产品质地和上妆效果，背景简洁干净突出产品',
        scriptStructure: ['开头悬念', '痛点共鸣', '产品展示', '行动号召'],
        contentBreakdown: '视频采用经典的AIDA结构，开头制造紧迫感吸引注意，中间展示产品功效解决痛点，结尾强化优惠信息促进转化。镜头语言丰富，包含特写、全景等多种角度展示产品。'
    },
    {
        id: 2,
        thumbnail: 'https://via.placeholder.com/200x112/764ba2/ffffff',
        videoUrl: 'https://contentvideo.appsimg.com/otd-vtd/0/video_upload_1755855226163_565271755855226583.mp4',
        title: '雅诗兰黛小棕瓶精华 - 抗老修护',
        productName: '雅诗兰黛小棕瓶精华',
        category: '美妆个护 > 护肤 > 精华',
        storageTime: '2024-01-14',
        category1: 'beauty',
        category2: 'skincare',
        category3: 'serum',
        uploadTime: '2024-01-14',
        views: 89300,
        engagement: 7.2,
        sellingPoints: ['抗老修护', '紧致肌肤', '淡化细纹', '提亮肤色'],
        sellingPointScripts: {
            '抗老修护': '小棕瓶的抗老科技，深入肌底修护受损细胞，重现年轻光彩！',
            '紧致肌肤': '使用后肌肤明显紧致提升，重塑面部轮廓线条。',
            '淡化细纹': '坚持使用能够有效淡化细纹，让肌肤重回光滑细腻。',
            '提亮肤色': '瞬间提亮暗沉肤色，打造自然透亮的健康肌肤。'
        },
        sceneDescription: '高端护肤品展示场景，专业摄影灯光营造奢华感，产品置于大理石台面，配以金色装饰元素，突出产品的高端定位',
        scriptStructure: ['问题提出', '解决方案', '效果展示', '购买引导'],
        contentBreakdown: '采用问题解决型结构，先提出肌肤老化问题引起共鸣，再介绍产品功效作为解决方案，通过前后对比增强说服力，最后通过赠品等优惠刺激购买。'
    },
    {
        id: 3,
        thumbnail: 'https://via.placeholder.com/200x112/f093fb/ffffff3',
        videoUrl: 'https://contentvideo.appsimg.com/otd-vtd/0/video_upload_1755855226163_565271755855226583.mp4',
        title: '迪奥口红999 - 经典正红色',
        productName: '迪奥口红999',
        category: '美妆个护 > 彩妆 > 口红',
        storageTime: '2024-01-13',
        category1: 'beauty',
        category2: 'makeup',
        category3: 'lipstick',
        uploadTime: '2024-01-13',
        views: 156800,
        engagement: 9.1,
        sellingPoints: ['经典正红', '显白提气', '丝滑质地', '持久不掉色'],
        sellingPointScripts: {
            '经典正红': '迪奥999经典正红色，气质优雅，适合任何场合！',
            '显白提气': '一涂立刻提亮肤色，让你瞬间气色红润有活力。',
            '丝滑质地': '丝滑顺畅的质地，上唇不拔干，舒适一整天。',
            '持久不掉色': '持久配方，吃饭喝水都不怕，保持完美唇色。'
        },
        sceneDescription: '时尚美妆场景，模特唇部特写镜头，完美展示口红颜色和质地，配以优雅的背景音乐，营造高级感和时尚氛围',
        scriptStructure: ['视觉冲击', '产品介绍', '上妆演示', '购买刺激'],
        contentBreakdown: '以视觉冲击力开场，快速抓住观众注意力，通过上妆演示直观展示产品效果，营造稀缺性紧迫感促进转化。镜头以特写为主，突出产品细节。'
    },
    {
        id: 4,
        thumbnail: 'https://via.placeholder.com/200x112/4ecdc4/ffffff4',
        videoUrl: 'https://contentvideo.appsimg.com/otd-vtd/0/video_upload_1755855226163_565271755855226583.mp4',
        title: '兰蔻粉水 - 二次清洁保湿',
        category1: 'beauty',
        category2: 'skincare',
        category3: 'toner',
        uploadTime: '2024-01-12',
        views: 73500,
        engagement: 6.8,
        sellingPoints: ['二次清洁', '深层补水', '温和不刺激', '适合敏感肌'],
        sellingPointScripts: {
            '二次清洁': '卸妆后再用粉水擦一遍，你会发现棉片上还有残留的污垢，二次清洁真的很重要！',
            '深层补水': '这个补水效果真的很棒，用完脸上水润润的，后续护肤品吸收也更好了！',
            '温和不刺激': '我是敏感肌，用了完全不刺激，很温和，连眼周都可以用！',
            '适合敏感肌': '敏感肌姐妹可以闭眼入，我用了半年了从来没有过敏过！'
        },
        sceneDescription: '清新护肤场景，展示产品质地和使用方法，配以清爽的蓝白色调，营造清洁保湿的产品印象，模特肌肤状态良好',
        scriptStructure: ['痛点提出', '产品功效', '使用演示', '优惠信息'],
        contentBreakdown: '针对护肤痛点切入，强调二次清洁的重要性，通过使用演示教育用户正确使用方法，最后通过优惠活动刺激购买。整体节奏平缓，适合护肤品类。'
    },
    {
        id: 5,
        thumbnail: 'https://via.placeholder.com/200x112/45b7d1/ffffff5',
        videoUrl: 'https://contentvideo.appsimg.com/otd-vtd/0/video_upload_1756091977466_722911756091990545.mp4',
        title: '香奈儿5号香水 - 经典永恒',
        category1: 'beauty',
        category2: 'perfume',
        category3: 'perfume',
        uploadTime: '2024-01-11',
        views: 198700,
        engagement: 8.9,
        sellingPoints: ['经典香型', '持香持久', '优雅气质', '送礼首选'],
        sellingPointScripts: {
            '经典香型': '5号香水真的是永恒的经典，这个味道从奶奶那一代就开始流行，到现在依然是最优雅的选择！',
            '持香持久': '早上喷一次，晚上回家还能闻到淡淡的香味，持香时间真的很长！',
            '优雅气质': '这个香味真的很有气质，不会太浓烈，但是很有存在感，特别适合职场女性！',
            '送礼首选': '送给妈妈、送给闺蜜都很合适，包装也很精美，收到的人都会很开心！'
        },
        sceneDescription: '奢华典雅的香水展示场景，金色光线营造温暖氛围，产品摆放精美，配以轻柔的背景音乐，突出香水的浪漫和优雅特质',
        scriptStructure: ['情感共鸣', '品牌故事', '产品体验', '购买理由'],
        contentBreakdown: '以情感营销为主线，通过品牌故事增强产品价值感，强调香水作为生活品质象征的意义，最后将购买行为包装成自我奖赏，降低消费心理门槛。'
    },
    {
        id: 6,
        thumbnail: 'https://via.placeholder.com/200x112/ff7675/ffffff6',
        videoUrl: 'https://contentvideo.appsimg.com/otd-vtd/0/video_upload_1756091977466_722911756091990545.mp4',
        title: '完美日记散粉 - 持妆8小时测试',
        productName: '完美日记控油散粉',
        category: '美妆个护 > 彩妆 > 散粉',
        storageTime: '2024-01-10',
        category1: 'beauty',
        category2: 'makeup',
        category3: 'powder',
        uploadTime: '2024-01-10',
        views: 89500,
        engagement: 7.8,
        sellingPoints: ['持妆8小时', '控油效果', '不脱妆', '粉质细腻'],
        sellingPointScripts: {
            '持妆8小时': '姐妹们！这款散粉真的太绝了，我早上7点化妆，晚上回家卸妆的时候妆容依然完美！',
            '控油效果': 'T区出油的问题完全解决了，一整天都是清爽的状态！',
            '不脱妆': '即使是在炎热的夏天，妆容依然牢固不脱落！',
            '粉质细腻': '你们看这个粉质，真的像丝绸一样细腻，上脸完全不会有粉感！'
        },
        sceneDescription: '室内测试场景，通过时间对比展示持妆效果，多角度拍摄展现产品质地',
        scriptStructure: ['测试开始', '中途检查', '效果对比', '总结推荐'],
        contentBreakdown: '通过真实测试展示产品效果，增强可信度和说服力。'
    },
    {
        id: 7,
        thumbnail: 'https://via.placeholder.com/200x112/a29bfe/ffffff7',
        videoUrl: 'https://contentvideo.appsimg.com/otd-vtd/0/video_upload_1756091977467_588471756092028549.mp4',
        title: '花西子散粉 - 不脱妆全天测试',
        productName: '花西子蜜粉',
        category: '美妆个护 > 彩妆 > 散粉',
        storageTime: '2024-01-09',
        category1: 'beauty',
        category2: 'makeup',
        category3: 'powder',
        uploadTime: '2024-01-09',
        views: 156200,
        engagement: 8.2,
        sellingPoints: ['不脱妆', '持妆8小时', '自然哑光质感', '控油效果'],
        sceneDescription: '古风美妆场景，展现东方美学与现代彩妆的完美结合',
        scriptStructure: ['品牌介绍', '产品特点', '上妆演示', '效果展示'],
        contentBreakdown: '结合品牌文化特色，突出产品的独特定位和使用效果。'
    },
    {
        id: 8,
        thumbnail: 'https://via.placeholder.com/200x112/fd79a8/ffffff8',
        videoUrl: 'https://contentvideo.appsimg.com/otd-vtd/0/video_upload_1756091977467_588471756092028549.mp4',
        title: 'MAC口红 - 显白提气色对比',
        productName: 'MAC子弹头口红',
        category: '美妆个护 > 彩妆 > 口红',
        storageTime: '2024-01-08',
        category1: 'beauty',
        category2: 'makeup',
        category3: 'lipstick',
        uploadTime: '2024-01-08',
        views: 203400,
        engagement: 9.0,
        sellingPoints: ['显白提气', '经典正红', '丝滑质地', '持久不掉色'],
        sceneDescription: '专业美妆工作室，通过前后对比展示口红的显白效果',
        scriptStructure: ['肤色分析', '产品介绍', '试色对比', '搭配建议'],
        contentBreakdown: '专业化妆师角度分析，提供权威性建议，增强用户信任。'
    },
    {
        id: 9,
        thumbnail: 'https://via.placeholder.com/200x112/6c5ce7/ffffff9',
        videoUrl: 'https://contentvideo.appsimg.com/otd-vtd/0/video_upload_1756091977467_588471756092028549.mp4',
        title: 'YSL口红 - 滋润不干燥',
        productName: 'YSL圆管口红',
        category: '美妆个护 > 彩妆 > 口红',
        storageTime: '2024-01-07',
        category1: 'beauty',
        category2: 'makeup',
        category3: 'lipstick',
        uploadTime: '2024-01-07',
        views: 178900,
        engagement: 8.7,
        sellingPoints: ['滋润不干燥', '显白提气', '持久不掉色', '奢华包装'],
        sceneDescription: '奢华美妆场景，金色光线突出产品的高端定位',
        scriptStructure: ['品牌价值', '质地展示', '上唇效果', '持久测试'],
        contentBreakdown: '强调品牌价值和产品质感，针对追求品质的消费群体。'
    },
    {
        id: 10,
        thumbnail: 'https://via.placeholder.com/200x112/fd79a8/ffffff10',
        videoUrl: 'https://contentvideo.appsimg.com/otd-vtd/0/video_upload_1756091977467_588471756092028549.mp4',
        title: '兰蔻粉水 - 深层补水测试',
        productName: '兰蔻粉水爽肤水',
        category: '美妆个护 > 护肤 > 爽肤水',
        storageTime: '2024-01-06',
        category1: 'beauty',
        category2: 'skincare',
        category3: 'toner',
        uploadTime: '2024-01-06',
        views: 134500,
        engagement: 7.9,
        sellingPoints: ['深层补水', '二次清洁', '温和不刺激', '适合敏感肌'],
        sceneDescription: '清新护肤场景，通过水分测试仪展示补水效果',
        scriptStructure: ['护肤需求', '产品介绍', '使用方法', '效果验证'],
        contentBreakdown: '科学化护肤理念，通过数据化展示增强说服力。'
    },
    {
        id: 11,
        thumbnail: 'https://via.placeholder.com/200x112/00b894/ffffff11',
        videoUrl: 'https://contentvideo.appsimg.com/otd-vtd/0/video_upload_1756091977467_588471756092028549.mp4',
        title: '科颜氏精华 - 抗老修护',
        productName: '科颜氏维C精华',
        category: '美妆个护 > 护肤 > 精华',
        storageTime: '2024-01-05',
        category1: 'beauty',
        category2: 'skincare',
        category3: 'serum',
        uploadTime: '2024-01-05',
        views: 167800,
        engagement: 8.4,
        sellingPoints: ['抗老修护', '紧致肌肤', '淡化细纹', '提亮肤色'],
        sceneDescription: '专业护肤实验室场景，科学严谨的产品展示',
        scriptStructure: ['肌肤问题', '成分分析', '使用演示', '长期效果'],
        contentBreakdown: '专业护肤品牌定位，通过成分科普建立专业形象。'
    },
    {
        id: 12,
        thumbnail: 'https://via.placeholder.com/200x112/e17055/ffffff12',
        videoUrl: 'https://contentvideo.appsimg.com/otd-vtd/0/video_upload_1756091977467_588471756092028549.mp4',
        title: '自然堂面霜 - 水润透亮',
        productName: '自然堂雪域精粹面霜',
        category: '美妆个护 > 护肤 > 面霜',
        storageTime: '2024-01-04',
        category1: 'beauty',
        category2: 'skincare',
        category3: 'cream',
        uploadTime: '2024-01-04',
        views: 98700,
        engagement: 7.6,
        sellingPoints: ['水润透亮', '深层补水', '锁水保湿', '天然成分'],
        sceneDescription: '自然清新场景，突出产品的天然属性',
        scriptStructure: ['天然理念', '成分介绍', '质地体验', '使用感受'],
        contentBreakdown: '强调天然护肤理念，迎合消费者对天然产品的偏好。'
    }
];

// 卖点镜头片段数据
const mockShotData = [
    {
        id: 101,
        thumbnail: 'https://via.placeholder.com/200x112/ff6b6b/ffffff1',
        videoUrl: 'https://contentvideo.appsimg.com/otd-vtd/0/video_upload_1756091977469_605531756092072304.mp4',
        title: '持妆效果展示镜头',
        productName: '卡姿兰黑磁散粉',
        category: '美妆个护 > 彩妆 > 散粉',
        storageTime: '2024-01-15',
        category1: 'beauty',
        category2: 'makeup',
        category3: 'powder',
        uploadTime: '2024-01-15',
        duration: '5s',
        sellingPoints: ['持妆8小时'],
        sceneDescription: '展示使用产品后8小时的妆容状态，突出持妆效果和控油能力'
    },
    {
        id: 102,
        thumbnail: 'https://via.placeholder.com/200x112/4ecdc4/ffffff2',
        videoUrl: 'https://contentvideo.appsimg.com/otd-vtd/0/video_upload_1756091977469_605531756092072304.mp4',
        title: '显白提气效果镜头',
        category1: 'beauty',
        category2: 'makeup',
        category3: 'lipstick',
        uploadTime: '2024-01-14',
        duration: '8s',
        sellingPoints: ['显白提气', '气色提升', '经典正红'],
        sceneDescription: '对比展示涂抹口红前后的肤色变化，突出显白和提升气色的效果'
    },
    {
        id: 103,
        thumbnail: 'https://via.placeholder.com/200x112/96ceb4/ffffff3',
        videoUrl: 'https://contentvideo.appsimg.com/otd-vtd/0/video_upload_1756091977469_605531756092072304.mp4',
        title: '抗老修护效果镜头',
        category1: 'beauty',
        category2: 'skincare',
        category3: 'serum',
        uploadTime: '2024-01-13',
        duration: '6s',
        sellingPoints: ['抗老修护', '紧致肌肤', '淡化细纹'],
        sceneDescription: '展示使用精华后肌肤的紧致效果和细纹淡化情况'
    },
    {
        id: 104,
        thumbnail: 'https://via.placeholder.com/200x112/a8e6cf/ffffff4',
        videoUrl: 'https://contentvideo.appsimg.com/otd-vtd/0/video_upload_1756091977470_457671756092042193.mp4',
        title: '深层补水效果镜头',
        category1: 'beauty',
        category2: 'skincare',
        category3: 'toner',
        uploadTime: '2024-01-12',
        duration: '4s',
        sellingPoints: ['深层补水', '水润透亮', '锁水保湿'],
        sceneDescription: '展示使用爽肤水后肌肤的水润状态和光泽度提升'
    },
    {
        id: 105,
        thumbnail: 'https://via.placeholder.com/200x112/ff6b6b/ffffff5',
        videoUrl: 'https://contentvideo.appsimg.com/otd-vtd/0/video_upload_1756091977470_457671756092042193.mp4',
        title: '控油效果镜头',
        productName: '完美日记控油散粉',
        category: '美妆个护 > 彩妆 > 散粉',
        storageTime: '2024-01-11',
        category1: 'beauty',
        category2: 'makeup',
        category3: 'powder',
        uploadTime: '2024-01-11',
        duration: '3s',
        sellingPoints: ['控油效果'],
        sceneDescription: '对比展示使用散粉前后的肌肤出油情况'
    },
    {
        id: 106,
        thumbnail: 'https://via.placeholder.com/200x112/4ecdc4/ffffff6',
        videoUrl: 'https://contentvideo.appsimg.com/otd-vtd/0/video_upload_1756091977470_457671756092042193.mp4',
        title: '粉质细腻展示镜头',
        productName: '花西子蜜粉',
        category: '美妆个护 > 彩妆 > 散粉',
        storageTime: '2024-01-10',
        category1: 'beauty',
        category2: 'makeup',
        category3: 'powder',
        uploadTime: '2024-01-10',
        duration: '4s',
        sellingPoints: ['粉质细腻'],
        sceneDescription: '微距镜头展示散粉的细腻质地和上妆效果'
    },
    {
        id: 107,
        thumbnail: 'https://via.placeholder.com/200x112/fd79a8/ffffff7',
        videoUrl: 'https://contentvideo.appsimg.com/otd-vtd/0/video_upload_1756091977470_457671756092042193.mp4',
        title: '丝滑质地展示镜头',
        productName: 'MAC子弹头口红',
        category: '美妆个护 > 彩妆 > 口红',
        storageTime: '2024-01-09',
        category1: 'beauty',
        category2: 'makeup',
        category3: 'lipstick',
        uploadTime: '2024-01-09',
        duration: '5s',
        sellingPoints: ['丝滑质地'],
        sceneDescription: '展示口红的丝滑质地和顺畅涂抹效果'
    },
    {
        id: 108,
        thumbnail: 'https://via.placeholder.com/200x112/6c5ce7/ffffff8',
        videoUrl: 'https://contentvideo.appsimg.com/otd-vtd/0/video_upload_1756091977470_457671756092042193.mp4',
        title: '滋润不干燥镜头',
        productName: 'YSL圆管口红',
        category: '美妆个护 > 彩妆 > 口红',
        storageTime: '2024-01-08',
        category1: 'beauty',
        category2: 'makeup',
        category3: 'lipstick',
        uploadTime: '2024-01-08',
        duration: '6s',
        sellingPoints: ['滋润不干燥'],
        sceneDescription: '对比展示使用前后唇部的滋润状态'
    },
    {
        id: 109,
        thumbnail: 'https://via.placeholder.com/200x112/a29bfe/ffffff9',
        videoUrl: 'https://contentvideo.appsimg.com/otd-vtd/0/video_upload_1756091977470_457671756092042193.mp4',
        title: '自然哑光质感镜头',
        productName: '花西子蜜粉',
        category: '美妆个护 > 彩妆 > 散粉',
        storageTime: '2024-01-07',
        category1: 'beauty',
        category2: 'makeup',
        category3: 'powder',
        uploadTime: '2024-01-07',
        duration: '4s',
        sellingPoints: ['自然哑光质感'],
        sceneDescription: '展示散粉打造的自然哑光妆效'
    },
    {
        id: 110,
        thumbnail: 'https://via.placeholder.com/200x112/00b894/ffffff10',
        videoUrl: 'https://contentvideo.appsimg.com/otd-vtd/0/video_upload_1756091977470_457671756092042193.mp4',
        title: '温和不刺激测试镜头',
        productName: '兰蔻粉水爽肤水',
        category: '美妆个护 > 护肤 > 爽肤水',
        storageTime: '2024-01-06',
        category1: 'beauty',
        category2: 'skincare',
        category3: 'toner',
        uploadTime: '2024-01-06',
        duration: '7s',
        sellingPoints: ['温和不刺激'],
        sceneDescription: '敏感肌测试展示产品的温和性'
    },
    {
        id: 111,
        thumbnail: 'https://via.placeholder.com/200x112/e17055/ffffff11',
        videoUrl: 'https://contentvideo.appsimg.com/otd-vtd/0/video_upload_1756091977470_457671756092042193.mp4',
        title: '适合敏感肌测试镜头',
        productName: '兰蔻粉水爽肤水',
        category: '美妆个护 > 护肤 > 爽肤水',
        storageTime: '2024-01-05',
        category1: 'beauty',
        category2: 'skincare',
        category3: 'toner',
        uploadTime: '2024-01-05',
        duration: '8s',
        sellingPoints: ['适合敏感肌'],
        sceneDescription: '敏感肌用户真实使用体验分享'
    },
    {
        id: 112,
        thumbnail: 'https://via.placeholder.com/200x112/ff7675/ffffff12',
        videoUrl: 'https://contentvideo.appsimg.com/otd-vtd/0/video_upload_1756091977470_457671756092042193.mp4',
        title: '提亮肤色效果镜头',
        productName: '科颜氏维C精华',
        category: '美妆个护 > 护肤 > 精华',
        storageTime: '2024-01-04',
        category1: 'beauty',
        category2: 'skincare',
        category3: 'serum',
        uploadTime: '2024-01-04',
        duration: '5s',
        sellingPoints: ['提亮肤色'],
        sceneDescription: '使用前后肤色对比，展示提亮效果'
    },
    {
        id: 113,
        thumbnail: 'https://via.placeholder.com/200x112/fd79a8/ffffff13',
        videoUrl: 'https://contentvideo.appsimg.com/otd-vtd/0/video_upload_1756091977470_457671756092042193.mp4',
        title: '锁水保湿效果镜头',
        productName: '自然堂雪域精粹面霜',
        category: '美妆个护 > 护肤 > 面霜',
        storageTime: '2024-01-03',
        category1: 'beauty',
        category2: 'skincare',
        category3: 'cream',
        uploadTime: '2024-01-03',
        duration: '6s',
        sellingPoints: ['锁水保湿'],
        sceneDescription: '通过肌肤水分仪测试展示保湿锁水效果'
    },
    {
        id: 114,
        thumbnail: 'https://via.placeholder.com/200x112/a29bfe/ffffff14',
        videoUrl: 'https://contentvideo.appsimg.com/otd-vtd/0/video_upload_1756091977470_457671756092042193.mp4',
        title: '天然成分展示镜头',
        productName: '自然堂雪域精粹面霜',
        category: '美妆个护 > 护肤 > 面霜',
        storageTime: '2024-01-02',
        category1: 'beauty',
        category2: 'skincare',
        category3: 'cream',
        uploadTime: '2024-01-02',
        duration: '4s',
        sellingPoints: ['天然成分'],
        sceneDescription: '展示产品的天然成分来源和提取过程'
    },
    {
        id: 115,
        thumbnail: 'https://via.placeholder.com/200x112/6c5ce7/ffffff15',
        videoUrl: 'https://contentvideo.appsimg.com/otd-vtd/0/video_upload_1756091977470_457671756092042193.mp4',
        title: '奢华包装展示镜头',
        productName: 'YSL圆管口红',
        category: '美妆个护 > 彩妆 > 口红',
        storageTime: '2024-01-01',
        category1: 'beauty',
        category2: 'makeup',
        category3: 'lipstick',
        uploadTime: '2024-01-01',
        duration: '3s',
        sellingPoints: ['奢华包装'],
        sceneDescription: '360度展示YSL口红的奢华包装设计'
    }
];

// Mock卖点枚举数据
const mockSellingPoints = [
    '持妆8小时', '不脱妆', '控油效果', '粉质细腻', '易推开', '自然哑光',
    '显白提气', '气色提升', '经典正红', '丝滑质地', '持久不掉色',
    '抗老修护', '紧致肌肤', '淡化细纹', '提亮肤色', '深层补水',
    '水润透亮', '锁水保湿', '二次清洁', '温和不刺激', '适合敏感肌',
    '经典香型', '持香持久', '优雅气质', '送礼首选', '高端包装',
    '精美设计', '遮瑕效果好', '自然服帖', '防水防汗', '哑光质地',
    '滋润保湿', '不起皮', '上色均匀', '易卸除', '安全无害'
];

// DOM元素
const tabButtons = document.querySelectorAll('.tab-button');
const videoList = document.getElementById('videoList');
const videoTableHeader = document.getElementById('videoTableHeader');
const loadMoreBtn = document.getElementById('loadMoreBtn');
const searchBtn = document.getElementById('searchBtn');
const resetBtn = document.getElementById('resetBtn');
const videoModal = document.getElementById('videoModal');
const modalClose = document.getElementById('modalClose');
const previewVideo = document.getElementById('previewVideo');
const totalCountElement = document.getElementById('totalCount');
const sellingPointInput = document.getElementById('sellingPointInput');
const sellingPointDropdown = document.getElementById('sellingPointDropdown');
const categoryInput = document.getElementById('categoryInput');
const categoryDropdown = document.getElementById('categoryDropdown');

// 编辑卖点模态框元素
const editSellingPointModal = document.getElementById('editSellingPointModal');
const editModalClose = document.getElementById('editModalClose');
const editVideoThumbnail = document.getElementById('editVideoThumbnail');
const editVideoTitle = document.getElementById('editVideoTitle');
const editVideoProduct = document.getElementById('editVideoProduct');
const currentSellingPointsContainer = document.getElementById('currentSellingPoints');
const newSellingPointInput = document.getElementById('newSellingPointInput');
const addSellingPointBtn = document.getElementById('addSellingPointBtn');
const availablePointsList = document.getElementById('availablePointsList');
const cancelEditBtn = document.getElementById('cancelEditBtn');
const saveEditBtn = document.getElementById('saveEditBtn');

// 饼图相关元素
const chartContainer = document.getElementById('chartContainer');
const chartClose = document.getElementById('chartClose');
const pieChart = document.getElementById('pieChart');
const chartLegend = document.getElementById('chartLegend');
const categoryTree = document.getElementById('categoryTree');
const categoryArrow = document.getElementById('categoryArrow');
const categoryInputWrapper = document.getElementById('categoryInputWrapper');

// 卖点选择器状态
let selectedSellingPoints = [];
let filteredSellingPoints = [...mockSellingPoints];

// 品类选择器状态
let selectedCategory = {
    level1: '',
    level2: '',
    level3: '',
    path: ''
};

// 品类数据结构
const categoryData = {
    'beauty': {
        name: '美妆个护',
        icon: 'fas fa-palette',
        count: 156,
        children: {
            'skincare': {
                name: '护肤品',
                icon: 'fas fa-leaf',
                count: 68,
                children: {
                    'cleanser': { name: '洁面乳', count: 12 },
                    'toner': { name: '爽肤水', count: 18 },
                    'serum': { name: '精华', count: 24 },
                    'cream': { name: '面霜', count: 14 }
                }
            },
            'makeup': {
                name: '彩妆',
                icon: 'fas fa-magic',
                count: 72,
                children: {
                    'foundation': { name: '粉底液', count: 20 },
                    'lipstick': { name: '口红', count: 28 },
                    'eyeshadow': { name: '眼影', count: 16 },
                    'powder': { name: '散粉', count: 8 }
                }
            },
            'perfume': {
                name: '香水',
                icon: 'fas fa-spray-can',
                count: 16,
                children: {
                    'perfume': { name: '香水', count: 12 },
                    'cologne': { name: '古龙水', count: 4 }
                }
            }
        }
    },
    'fashion': {
        name: '服装鞋包',
        icon: 'fas fa-tshirt',
        count: 89,
        children: {
            'clothing': {
                name: '服装',
                icon: 'fas fa-tshirt',
                count: 45,
                children: {
                    'tops': { name: '上装', count: 20 },
                    'bottoms': { name: '下装', count: 15 },
                    'dresses': { name: '连衣裙', count: 10 }
                }
            },
            'shoes': {
                name: '鞋子',
                icon: 'fas fa-shoe-prints',
                count: 28,
                children: {
                    'sneakers': { name: '运动鞋', count: 12 },
                    'heels': { name: '高跟鞋', count: 10 },
                    'flats': { name: '平底鞋', count: 6 }
                }
            },
            'bags': {
                name: '包包',
                icon: 'fas fa-shopping-bag',
                count: 16,
                children: {
                    'handbags': { name: '手提包', count: 8 },
                    'backpacks': { name: '双肩包', count: 5 },
                    'crossbody': { name: '斜挎包', count: 3 }
                }
            }
        }
    },
    'home': {
        name: '家居生活',
        icon: 'fas fa-home',
        count: 42,
        children: {
            'furniture': {
                name: '家具',
                icon: 'fas fa-couch',
                count: 20,
                children: {
                    'sofa': { name: '沙发', count: 8 },
                    'table': { name: '桌子', count: 7 },
                    'chair': { name: '椅子', count: 5 }
                }
            },
            'decoration': {
                name: '装饰',
                icon: 'fas fa-paint-brush',
                count: 15,
                children: {
                    'lighting': { name: '灯具', count: 6 },
                    'artwork': { name: '装饰画', count: 5 },
                    'plants': { name: '植物', count: 4 }
                }
            },
            'kitchen': {
                name: '厨房用品',
                icon: 'fas fa-utensils',
                count: 7,
                children: {
                    'cookware': { name: '烹饪器具', count: 4 },
                    'tableware': { name: '餐具', count: 3 }
                }
            }
        }
    }
};

// 初始化
document.addEventListener('DOMContentLoaded', function() {
    // 计算卖点统计
    calculateSellingPointCounts();
    
    initializeEventListeners();
    initializeUploadFeature();
    renderTableHeader();
    loadVideoList();
    updateTotalCount();
});

// 事件监听器初始化
function initializeEventListeners() {
    // Tab切换
    tabButtons.forEach(button => {
        button.addEventListener('click', handleTabSwitch);
    });

    // 搜索按钮
    searchBtn.addEventListener('click', handleSearch);

    // 重置按钮
    resetBtn.addEventListener('click', handleReset);

    // 加载更多
    loadMoreBtn.addEventListener('click', loadMoreVideos);

    // 模态框关闭
    modalClose.addEventListener('click', closeVideoModal);
    videoModal.addEventListener('click', function(e) {
        if (e.target === videoModal) {
            closeVideoModal();
        }
    });

    // 筛选器变化
    document.getElementById('timeFilter').addEventListener('change', handleFilterChange);
    
    // 品类选择器事件
    initializeCategorySelector();
    
    // 卖点选择器事件
    initializeSellingPointSelector();

    // 排序变化
    const sortSelect = document.getElementById('sortSelect');
    if (sortSelect) {
        sortSelect.addEventListener('change', handleSortChange);
    }
    
    // 编辑模态框事件监听
    editModalClose.addEventListener('click', closeEditSellingPointModal);
    cancelEditBtn.addEventListener('click', closeEditSellingPointModal);
    saveEditBtn.addEventListener('click', saveSellingPointChanges);
    addSellingPointBtn.addEventListener('click', addSellingPoint);
    
    // 点击模态框背景关闭
    editSellingPointModal.addEventListener('click', function(e) {
        if (e.target === editSellingPointModal) {
            closeEditSellingPointModal();
        }
    });
    
    // 回车键添加卖点
    newSellingPointInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            addSellingPoint();
        }
    });
    
    // 饼图关闭按钮
    chartClose.addEventListener('click', closeChart);
}

// Tab切换处理
function handleTabSwitch(e) {
    const tabType = e.target.getAttribute('data-tab');
    
    // 更新按钮状态
    tabButtons.forEach(btn => btn.classList.remove('active'));
    e.target.classList.add('active');
    
    // 更新当前tab
    currentTab = tabType;
    currentPage = 1;
    
    // 重新渲染表头和列表
    renderTableHeader();
    videoList.innerHTML = '';
    loadVideoList();
    updateTotalCount();
}

// 加载视频列表
function loadVideoList() {
    if (isLoading) return;
    
    isLoading = true;
    showLoading();
    
    // 模拟API调用延迟
    setTimeout(() => {
        const data = currentTab === 'complete' ? mockVideoData : mockShotData;
        const filteredData = applyFilters(data);
        const sortedData = applySorting(filteredData);
        
        renderVideoList(sortedData, currentPage === 1);
        
        isLoading = false;
        hideLoading();
    }, 500);
}

// 应用筛选器
function applyFilters(data) {
    let filtered = [...data];
    
    // 时间筛选
    const timeFilter = document.getElementById('timeFilter').value;
    if (timeFilter) {
        const today = new Date();
        const filterDate = new Date();
        
        switch(timeFilter) {
            case 'today':
                filterDate.setDate(today.getDate());
                break;
            case 'yesterday':
                filterDate.setDate(today.getDate() - 1);
                break;
            case 'week':
                filterDate.setDate(today.getDate() - 7);
                break;
            case 'month':
                filterDate.setDate(today.getDate() - 30);
                break;
        }
        
        filtered = filtered.filter(item => new Date(item.uploadTime) >= filterDate);
    }
    
    // 品类筛选
    if (selectedCategory.level1) {
        filtered = filtered.filter(item => item.category1 === selectedCategory.level1);
    }
    if (selectedCategory.level2) {
        filtered = filtered.filter(item => item.category2 === selectedCategory.level2);
    }
    if (selectedCategory.level3) {
        filtered = filtered.filter(item => item.category3 === selectedCategory.level3);
    }
    
    // 卖点筛选
    if (selectedSellingPoints.length > 0) {
        filtered = filtered.filter(item => 
            selectedSellingPoints.some(selectedPoint => 
                item.sellingPoints.some(itemPoint => 
                    itemPoint.includes(selectedPoint)
                )
            )
        );
    }
    
    return filtered;
}

// 应用排序
function applySorting(data) {
    const sortType = document.getElementById('sortSelect').value;
    
    return [...data].sort((a, b) => {
        switch(sortType) {
            case 'time_desc':
                return new Date(b.uploadTime) - new Date(a.uploadTime);
            case 'time_asc':
                return new Date(a.uploadTime) - new Date(b.uploadTime);
            case 'views_desc':
                return (b.views || 0) - (a.views || 0);
            case 'engagement_desc':
                return (b.engagement || 0) - (a.engagement || 0);
            default:
                return 0;
        }
    });
}

// 渲染表格头部
function renderTableHeader() {
    if (currentTab === 'complete') {
        videoTableHeader.innerHTML = `
            <div class="table-cell header-video">视频</div>
            <div class="table-cell header-selling-points">视频卖点</div>
            <div class="table-cell header-script">脚本结构</div>
            <div class="table-cell header-breakdown">视频内容拆解</div>
        `;
        videoTableHeader.className = 'video-table-header complete-header';
    } else {
        videoTableHeader.innerHTML = `
            <div class="table-cell header-video">视频</div>
            <div class="table-cell header-selling-points">视频卖点</div>
            <div class="table-cell header-description">视频画面描述</div>
        `;
        videoTableHeader.className = 'video-table-header shot-header';
    }
}

// 渲染视频列表
function renderVideoList(data, clearExisting = false) {
    if (clearExisting) {
        videoList.innerHTML = '';
    }
    
    const itemsPerPage = 10;
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const pageData = data.slice(startIndex, endIndex);
    
    pageData.forEach(item => {
        const videoItem = createVideoItem(item);
        videoList.appendChild(videoItem);
    });
    
    // 更新加载更多按钮状态
    if (endIndex >= data.length) {
        loadMoreBtn.style.display = 'none';
    } else {
        loadMoreBtn.style.display = 'block';
    }
}

// 创建视频项元素
function createVideoItem(data) {
    const item = document.createElement('div');
    item.className = 'video-item';
    item.setAttribute('data-video-id', data.id);
    
    const metaInfo = currentTab === 'complete' ? 
        `<span>${data.views?.toLocaleString() || 'N/A'} 播放</span>
         <span>${data.engagement || 'N/A'}% 互动</span>` :
        `<span>${data.duration || 'N/A'}</span>`;
    
    if (currentTab === 'complete') {
        item.innerHTML = `
            <div class="table-cell video-cell">
                <div class="video-thumbnail" onclick="openVideoModal('${data.videoUrl}')">
                    <video preload="metadata" muted loop>
                        <source src="${data.videoUrl}" type="video/mp4">
                    </video>
                </div>
                <div class="video-info-compact">
                    <div class="product-name">${data.productName || '未知商品'}</div>
                    <div class="storage-time">${data.storageTime || data.uploadTime}</div>
                </div>
            </div>
            <div class="table-cell selling-points-cell">
                <div class="selling-points">
                    ${data.sellingPoints.map(point => 
                        `<span class="selling-point-tag">${point}</span>`
                    ).join('')}
                    <button class="edit-selling-point-btn" onclick="openEditSellingPointModal(${data.id}, '${currentTab}')" title="编辑卖点">
                        <i class="fas fa-edit"></i>
                    </button>
                </div>
            </div>
            <div class="table-cell script-cell">
                <div class="script-structure">
                    ${data.scriptStructure.map((item, index) => `
                        <span class="structure-label">${item}</span>
                        ${index < data.scriptStructure.length - 1 ? '<span class="structure-arrow">→</span>' : ''}
                    `).join('')}
                </div>
            </div>
            <div class="table-cell breakdown-cell">
                <div class="content-breakdown">${data.contentBreakdown}</div>
            </div>
        `;
        item.className = 'video-item complete-row';
    } else {
        item.innerHTML = `
            <div class="table-cell video-cell">
                <div class="video-thumbnail" onclick="openVideoModal('${data.videoUrl}')">
                    <video preload="metadata" muted loop>
                        <source src="${data.videoUrl}" type="video/mp4">
                    </video>
                </div>
                <div class="video-info-compact">
                    <div class="product-name">${data.productName || '未知商品'}</div>
                    <div class="storage-time">${data.storageTime || data.uploadTime}</div>
                </div>
                <button class="preview-complete-text-btn" onclick="previewCompleteVideo(${data.id})" title="预览完整视频">
                    播放完整视频
                </button>
            </div>
            <div class="table-cell selling-points-cell">
                <div class="selling-points">
                    <div class="selling-point-content">
                        <span class="selling-point-tag">${data.sellingPoints[0] || '未知卖点'}</span>
                        <div class="selling-point-script">
                            "${data.sellingPointScripts?.[data.sellingPoints[0]] || '相关脚本语句'}"
                        </div>
                    </div>
                    <div class="selling-point-actions">
                        <button class="edit-selling-point-btn" onclick="openEditSellingPointModal(${data.id}, '${currentTab}')" title="编辑卖点">
                            <i class="fas fa-edit"></i>
                        </button>
                    </div>
                </div>
            </div>
            <div class="table-cell description-cell">
                <div class="scene-description">${data.sceneDescription}</div>
            </div>
        `;
        item.className = 'video-item shot-row';
    }
    
    // 添加视频悬停播放功能
    const video = item.querySelector('video');
    const thumbnail = item.querySelector('.video-thumbnail');
    
    if (video && thumbnail) {
        // 鼠标悬停时播放视频
        thumbnail.addEventListener('mouseenter', function() {
            video.currentTime = 0; // 从头开始播放
            video.play().catch(e => {
                // 如果自动播放失败，静默处理
                console.log('Video autoplay failed:', e);
            });
        });
        
        // 鼠标离开时暂停视频
        thumbnail.addEventListener('mouseleave', function() {
            video.pause();
            video.currentTime = 0; // 重置到开头
        });
    }
    
    return item;
}

// 打开视频预览模态框
function openVideoModal(videoUrl) {
    previewVideo.src = videoUrl;
    videoModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// 关闭视频预览模态框
function closeVideoModal() {
    videoModal.classList.remove('active');
    previewVideo.pause();
    previewVideo.src = '';
    document.body.style.overflow = 'auto';
}

// 处理搜索
function handleSearch() {
    currentPage = 1;
    videoList.innerHTML = '';
    loadVideoList();
    updateTotalCount();
    
    // 更新饼图
    updateChart();
}

// 处理重置
function handleReset() {
    // 重置品类选择
    selectedCategory = {
        level1: '',
        level2: '',
        level3: '',
        path: '',
        name: ''
    };
    categoryInput.value = '';
    
    // 清除品类选中状态
    document.querySelectorAll('.category-item.selected').forEach(item => {
        item.classList.remove('selected');
    });
    
    // 收起所有展开的品类节点
    document.querySelectorAll('.category-children.expanded').forEach(children => {
        children.classList.remove('expanded');
    });
    document.querySelectorAll('.category-toggle.expanded').forEach(toggle => {
        toggle.classList.remove('expanded');
    });
    
    // 重置卖点选择
    selectedSellingPoints = [];
    sellingPointInput.value = '';
    filteredSellingPoints = [...mockSellingPoints];
    renderSellingPointDropdown();
    
    // 重置时间筛选
    document.getElementById('timeFilter').value = '';
    
    // 隐藏所有下拉框
    hideCategoryDropdown();
    hideDropdown();
    
    // 重置页码
    currentPage = 1;
    
    // 重新加载数据
    videoList.innerHTML = '';
    loadVideoList();
    updateTotalCount();
    
    // 更新饼图
    updateChart();
    
    // 显示重置成功提示
    showResetNotification();
}

// 处理筛选器变化
function handleFilterChange() {
    // 联动更新下级品类选项
    updateCategoryOptions();
    
    // 重新搜索
    handleSearch();
}

// 初始化品类选择器
function initializeCategorySelector() {
    renderCategoryTree();
    
    // 点击输入框显示/隐藏下拉框
    categoryInputWrapper.addEventListener('click', function() {
        toggleCategoryDropdown();
    });
    
    // 点击其他地方隐藏下拉框
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.category-selector')) {
            hideCategoryDropdown();
        }
    });
}

// 渲染品类树
function renderCategoryTree() {
    categoryTree.innerHTML = '';
    
    // 添加"全部品类"选项
    const allCategoryNode = createCategoryNode({
        key: '',
        name: '全部品类',
        icon: 'fas fa-list',
        count: getTotalCount(),
        level: 0
    });
    categoryTree.appendChild(allCategoryNode);
    
    // 渲染一级品类
    Object.entries(categoryData).forEach(([key, data]) => {
        const node = createCategoryNode({
            key,
            name: data.name,
            icon: data.icon,
            count: data.count,
            level: 1,
            hasChildren: !!data.children
        });
        
        if (data.children) {
            const childrenContainer = createCategoryChildren(key, data.children, 2);
            node.appendChild(childrenContainer);
        }
        
        categoryTree.appendChild(node);
    });
}

// 创建品类节点
function createCategoryNode({ key, name, icon, count, level, hasChildren = false }) {
    const node = document.createElement('div');
    node.className = 'category-node';
    
    const item = document.createElement('div');
    item.className = `category-item ${hasChildren ? 'has-children' : ''}`;
    item.style.paddingLeft = `${level * 0.5 + 0.75}rem`;
    
    // 展开/收起按钮
    if (hasChildren) {
        const toggle = document.createElement('div');
        toggle.className = 'category-toggle';
        toggle.innerHTML = '<i class=\"fas fa-chevron-right\"></i>';
        toggle.addEventListener('click', function(e) {
            e.stopPropagation();
            toggleCategoryNode(node);
        });
        item.appendChild(toggle);
    } else {
        const spacer = document.createElement('div');
        spacer.style.width = '16px';
        spacer.style.marginRight = '0.5rem';
        item.appendChild(spacer);
    }
    
    // 图标
    if (icon) {
        const iconElement = document.createElement('div');
        iconElement.className = 'category-icon';
        iconElement.innerHTML = `<i class=\"${icon}\"></i>`;
        item.appendChild(iconElement);
    }
    
    // 标签
    const label = document.createElement('div');
    label.className = 'category-label';
    label.textContent = name;
    item.appendChild(label);
    
    // 数量
    if (count !== undefined) {
        const countElement = document.createElement('div');
        countElement.className = 'category-count';
        countElement.textContent = count;
        item.appendChild(countElement);
    }
    
    // 点击事件
    item.addEventListener('click', function() {
        selectCategory(key, name, level);
    });
    
    node.appendChild(item);
    return node;
}

// 创建子品类容器
function createCategoryChildren(parentKey, children, level) {
    const container = document.createElement('div');
    container.className = 'category-children';
    
    Object.entries(children).forEach(([key, data]) => {
        const node = createCategoryNode({
            key: `${parentKey}.${key}`,
            name: data.name,
            icon: data.icon,
            count: data.count,
            level: level,
            hasChildren: !!data.children
        });
        
        if (data.children) {
            const childrenContainer = createCategoryChildren(`${parentKey}.${key}`, data.children, level + 1);
            node.appendChild(childrenContainer);
        }
        
        container.appendChild(node);
    });
    
    return container;
}

// 选择品类
function selectCategory(key, name, level) {
    // 清除之前的选中状态
    document.querySelectorAll('.category-item.selected').forEach(item => {
        item.classList.remove('selected');
    });
    
    // 设置新的选中状态
    event.target.closest('.category-item').classList.add('selected');
    
    // 解析品类路径
    const parts = key.split('.');
    selectedCategory = {
        level1: parts[0] || '',
        level2: parts[1] || '',
        level3: parts[2] || '',
        path: key,
        name: name
    };
    
    // 更新输入框显示
    categoryInput.value = name;
    
    // 隐藏下拉框
    hideCategoryDropdown();
    
    // 触发搜索
    handleSearch();
}

// 切换品类节点展开/收起
function toggleCategoryNode(node) {
    const toggle = node.querySelector('.category-toggle');
    const children = node.querySelector('.category-children');
    
    if (children) {
        const isExpanded = children.classList.contains('expanded');
        
        if (isExpanded) {
            children.classList.remove('expanded');
            toggle.classList.remove('expanded');
        } else {
            children.classList.add('expanded');
            toggle.classList.add('expanded');
        }
    }
}

// 显示/隐藏品类下拉框
function toggleCategoryDropdown() {
    const isActive = categoryDropdown.classList.contains('active');
    
    if (isActive) {
        hideCategoryDropdown();
    } else {
        showCategoryDropdown();
    }
}

function showCategoryDropdown() {
    categoryDropdown.classList.add('active');
    categoryArrow.classList.add('active');
}

function hideCategoryDropdown() {
    categoryDropdown.classList.remove('active');
    categoryArrow.classList.remove('active');
}

// 获取总数量
function getTotalCount() {
    return Object.values(categoryData).reduce((sum, category) => sum + category.count, 0);
}

// 显示重置成功提示
function showResetNotification() {
    // 创建提示元素
    const notification = document.createElement('div');
    notification.className = 'reset-notification';
    notification.innerHTML = `
        <i class="fas fa-check-circle"></i>
        <span>筛选条件已重置</span>
    `;
    
    // 添加到页面
    document.body.appendChild(notification);
    
    // 显示动画
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    
    // 3秒后自动消失
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 2000);
}

// 处理排序变化
function handleSortChange() {
    currentPage = 1;
    videoList.innerHTML = '';
    loadVideoList();
}

// 加载更多视频
function loadMoreVideos() {
    currentPage++;
    loadVideoList();
}

// 显示加载状态
function showLoading() {
    if (videoList.children.length === 0) {
        videoList.innerHTML = `
            <div class="loading">
                <i class="fas fa-spinner"></i>
                加载中...
            </div>
        `;
    }
}

// 隐藏加载状态
function hideLoading() {
    const loadingElement = videoList.querySelector('.loading');
    if (loadingElement) {
        loadingElement.remove();
    }
}

// 更新总数显示
function updateTotalCount() {
    const data = currentTab === 'complete' ? mockVideoData : mockShotData;
    const filteredData = applyFilters(data);
    totalCountElement.textContent = filteredData.length;
}

// 键盘事件处理
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && videoModal.classList.contains('active')) {
        closeVideoModal();
    }
});

// 初始化卖点选择器
function initializeSellingPointSelector() {
    renderSellingPointDropdown();
    
    sellingPointInput.addEventListener('input', function() {
        const keyword = this.value.toLowerCase();
        filteredSellingPoints = mockSellingPoints.filter(point => 
            point.toLowerCase().includes(keyword)
        );
        renderSellingPointDropdown();
        showDropdown();
    });
    
    sellingPointInput.addEventListener('focus', function() {
        showDropdown();
    });
    
    sellingPointInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            handleSearch();
        }
    });
    
    // 点击其他地方隐藏下拉框
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.selling-point-selector')) {
            hideDropdown();
        }
    });
}

// 渲染卖点下拉选项
function renderSellingPointDropdown() {
    sellingPointDropdown.innerHTML = '';
    
    filteredSellingPoints.forEach(point => {
        const option = document.createElement('div');
        option.className = 'selling-point-option';
        
        const count = getSellingPointCount(point);
        option.innerHTML = `
            <span class="point-text">${point}</span>
            <span class="point-count">(${count})</span>
        `;
        
        if (selectedSellingPoints.includes(point)) {
            option.classList.add('selected');
        }
        
        option.addEventListener('click', function() {
            toggleSellingPoint(point);
        });
        
        sellingPointDropdown.appendChild(option);
    });
}

// 切换卖点选中状态
function toggleSellingPoint(point) {
    const index = selectedSellingPoints.indexOf(point);
    if (index > -1) {
        selectedSellingPoints.splice(index, 1);
    } else {
        selectedSellingPoints.push(point);
    }
    
    updateSellingPointInput();
    renderSellingPointDropdown();
    handleSearch();
}

// 更新输入框显示
function updateSellingPointInput() {
    sellingPointInput.value = selectedSellingPoints.join(', ');
}

// 显示下拉框
function showDropdown() {
    sellingPointDropdown.classList.add('active');
}

// 隐藏下拉框
function hideDropdown() {
    sellingPointDropdown.classList.remove('active');
}

// 统计卖点数量
function calculateSellingPointCounts() {
    sellingPointCounts = {};
    
    // 统计所有视频数据中的卖点
    const allVideoData = [...mockVideoData, ...mockShotData];
    
    allVideoData.forEach(video => {
        video.sellingPoints.forEach(point => {
            sellingPointCounts[point] = (sellingPointCounts[point] || 0) + 1;
        });
    });
    
    return sellingPointCounts;
}

// 获取卖点数量
function getSellingPointCount(point) {
    return sellingPointCounts[point] || 0;
}

// 编辑卖点功能
function openEditSellingPointModal(videoId, tab) {
    editingVideoId = videoId;
    editingVideoTab = tab;
    
    // 找到对应的视频数据
    const videoData = tab === 'complete' ? mockVideoData : mockShotData;
    const video = videoData.find(v => v.id === videoId);
    
    if (!video) return;
    
    // 设置视频信息
    editVideoThumbnail.src = video.thumbnail;
    editVideoTitle.textContent = video.title || '未命名视频';
    editVideoProduct.textContent = video.productName || '未知商品';
    
    // 复制当前卖点
    editingSellingPoints = [...video.sellingPoints];
    
    // 渲染当前卖点
    renderCurrentSellingPoints();
    
    // 渲染推荐卖点
    renderAvailableSellingPoints();
    
    // 清空输入框
    newSellingPointInput.value = '';
    
    // 显示模态框
    editSellingPointModal.classList.add('active');
}

function closeEditSellingPointModal() {
    editSellingPointModal.classList.remove('active');
    editingVideoId = null;
    editingVideoTab = null;
    editingSellingPoints = [];
}

function renderCurrentSellingPoints() {
    currentSellingPointsContainer.innerHTML = '';
    
    if (editingSellingPoints.length === 0) {
        currentSellingPointsContainer.innerHTML = '<span style="color: #999; font-style: italic;">暂无卖点</span>';
        return;
    }
    
    editingSellingPoints.forEach((point, index) => {
        const pointElement = document.createElement('div');
        pointElement.className = 'current-point-tag';
        pointElement.innerHTML = `
            ${point}
            <button class="remove-point-btn" onclick="removeSellingPoint(${index})">
                <i class="fas fa-times"></i>
            </button>
        `;
        currentSellingPointsContainer.appendChild(pointElement);
    });
}

function renderAvailableSellingPoints() {
    availablePointsList.innerHTML = '';
    
    // 过滤出未选择的卖点
    const availablePoints = mockSellingPoints.filter(point => 
        !editingSellingPoints.includes(point)
    );
    
    availablePoints.forEach(point => {
        const pointElement = document.createElement('div');
        pointElement.className = 'available-point-tag';
        
        const count = getSellingPointCount(point);
        pointElement.innerHTML = `
            <span class="available-point-text">${point}</span>
            <span class="available-point-count">(${count})</span>
        `;
        pointElement.onclick = () => addAvailableSellingPoint(point);
        availablePointsList.appendChild(pointElement);
    });
}

function addSellingPoint() {
    const newPoint = newSellingPointInput.value.trim();
    
    if (!newPoint) {
        alert('请输入卖点内容');
        return;
    }
    
    if (editingSellingPoints.includes(newPoint)) {
        alert('该卖点已存在');
        return;
    }
    
    editingSellingPoints.push(newPoint);
    renderCurrentSellingPoints();
    renderAvailableSellingPoints();
    newSellingPointInput.value = '';
}

function addAvailableSellingPoint(point) {
    if (editingSellingPoints.includes(point)) {
        return;
    }
    
    editingSellingPoints.push(point);
    renderCurrentSellingPoints();
    renderAvailableSellingPoints();
}

function removeSellingPoint(index) {
    editingSellingPoints.splice(index, 1);
    renderCurrentSellingPoints();
    renderAvailableSellingPoints();
}

function saveSellingPointChanges() {
    if (!editingVideoId || !editingVideoTab) return;
    
    // 找到对应的视频数据并更新
    const videoData = editingVideoTab === 'complete' ? mockVideoData : mockShotData;
    const video = videoData.find(v => v.id === editingVideoId);
    
    if (video) {
        video.sellingPoints = [...editingSellingPoints];
        
        // 重新计算卖点统计
        calculateSellingPointCounts();
        
        // 重新渲染视频列表
        videoList.innerHTML = '';
        loadVideoList();
        
        // 显示成功提示
        showUpdateNotification();
    }
    
    closeEditSellingPointModal();
}

function showUpdateNotification() {
    // 创建成功提示
    const notification = document.createElement('div');
    notification.className = 'update-notification';
    notification.innerHTML = `
        <i class="fas fa-check-circle"></i>
        卖点更新成功！
    `;
    
    document.body.appendChild(notification);
    
    // 3秒后自动移除
    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 3000);
}

// 饼图功能
function shouldShowChart() {
    // 当选择了二级品类及更细时显示饼图
    return selectedCategory.level2 !== '';
}

function getFilteredVideos() {
    const allVideos = currentTab === 'complete' ? mockVideoData : mockShotData;
    
    return allVideos.filter(video => {
        // 品类筛选
        if (selectedCategory.level1 && video.category1 !== selectedCategory.level1) return false;
        if (selectedCategory.level2 && video.category2 !== selectedCategory.level2) return false;
        if (selectedCategory.level3 && video.category3 !== selectedCategory.level3) return false;
        
        // 卖点筛选
        if (selectedSellingPoints.length > 0) {
            const hasMatchingPoint = selectedSellingPoints.some(point => 
                video.sellingPoints.includes(point)
            );
            if (!hasMatchingPoint) return false;
        }
        
        // 时间筛选
        const timeFilter = document.getElementById('timeFilter').value;
        if (timeFilter) {
            const today = new Date().toISOString().split('T')[0];
            const yesterday = new Date(Date.now() - 24*60*60*1000).toISOString().split('T')[0];
            
            switch (timeFilter) {
                case 'today':
                    if (video.uploadTime !== today) return false;
                    break;
                case 'yesterday':
                    if (video.uploadTime !== yesterday) return false;
                    break;
                case 'week':
                    const weekAgo = new Date(Date.now() - 7*24*60*60*1000).toISOString().split('T')[0];
                    if (video.uploadTime < weekAgo) return false;
                    break;
                case 'month':
                    const monthAgo = new Date(Date.now() - 30*24*60*60*1000).toISOString().split('T')[0];
                    if (video.uploadTime < monthAgo) return false;
                    break;
            }
        }
        
        return true;
    });
}

function calculateSellingPointStats() {
    const filteredVideos = getFilteredVideos();
    const stats = {};
    
    filteredVideos.forEach(video => {
        video.sellingPoints.forEach(point => {
            stats[point] = (stats[point] || 0) + 1;
        });
    });
    
    // 按数量排序
    const sortedStats = Object.entries(stats)
        .sort(([,a], [,b]) => b - a)
        .reduce((acc, [key, value]) => {
            acc[key] = value;
            return acc;
        }, {});
    
    return sortedStats;
}

function generatePieChart(stats) {
    const total = Object.values(stats).reduce((sum, count) => sum + count, 0);
    if (total === 0) return;
    
    const colors = [
        '#2196f3', '#4caf50', '#ff9800', '#f44336', '#9c27b0',
        '#00bcd4', '#ffeb3b', '#795548', '#607d8b', '#e91e63',
        '#3f51b5', '#8bc34a', '#ffc107', '#ff5722', '#673ab7'
    ];
    
    pieChart.innerHTML = '';
    chartLegend.innerHTML = '';
    
    let currentAngle = -90; // 从12点方向开始
    let colorIndex = 0;
    
    Object.entries(stats).forEach(([point, count]) => {
        const percentage = (count / total) * 100;
        const sliceAngle = (count / total) * 360;
        
        // 创建饼图扇形
        const slice = document.createElement('div');
        slice.className = 'pie-slice';
        slice.style.background = colors[colorIndex % colors.length];
        slice.style.transform = `rotate(${currentAngle}deg)`;
        slice.style.clipPath = `polygon(50% 50%, 50% 0%, ${50 + 50 * Math.cos(Math.PI * sliceAngle / 180)}% ${50 - 50 * Math.sin(Math.PI * sliceAngle / 180)}%)`;
        
        // 创建SVG扇形（更准确的方法）
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.style.position = 'absolute';
        svg.style.width = '100%';
        svg.style.height = '100%';
        svg.setAttribute('viewBox', '0 0 100 100');
        
        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        const startAngle = currentAngle * Math.PI / 180;
        const endAngle = (currentAngle + sliceAngle) * Math.PI / 180;
        
        const x1 = 50 + 40 * Math.cos(startAngle);
        const y1 = 50 + 40 * Math.sin(startAngle);
        const x2 = 50 + 40 * Math.cos(endAngle);
        const y2 = 50 + 40 * Math.sin(endAngle);
        
        const largeArcFlag = sliceAngle > 180 ? 1 : 0;
        
        const pathData = [
            `M 50 50`,
            `L ${x1} ${y1}`,
            `A 40 40 0 ${largeArcFlag} 1 ${x2} ${y2}`,
            `Z`
        ].join(' ');
        
        path.setAttribute('d', pathData);
        path.setAttribute('fill', colors[colorIndex % colors.length]);
        path.setAttribute('stroke', 'white');
        path.setAttribute('stroke-width', '1');
        
        svg.appendChild(path);
        pieChart.appendChild(svg);
        
        // 创建图例项
        const legendItem = document.createElement('div');
        legendItem.className = 'legend-item';
        legendItem.innerHTML = `
            <div class="legend-color" style="background: ${colors[colorIndex % colors.length]}"></div>
            <span class="legend-text">${point}</span>
            <span class="legend-percentage">${percentage.toFixed(1)}%</span>
        `;
        
        chartLegend.appendChild(legendItem);
        
        currentAngle += sliceAngle;
        colorIndex++;
    });
}

function updateChart() {
    if (shouldShowChart()) {
        const stats = calculateSellingPointStats();
        if (Object.keys(stats).length > 0) {
            generatePieChart(stats);
            chartContainer.classList.add('active');
        } else {
            chartContainer.classList.remove('active');
        }
    } else {
        chartContainer.classList.remove('active');
    }
}

function closeChart() {
    chartContainer.classList.remove('active');
}

// ==================== 卖点镜头与完整视频联动功能 ====================

// 预览完整视频
function previewCompleteVideo(videoId) {
    // 查找对应的完整视频数据
    const videoData = mockVideoData.find(video => video.id === videoId);
    if (!videoData) {
        alert('未找到对应的完整视频');
        return;
    }
    
    // 创建预览模态框
    const previewModal = document.createElement('div');
    previewModal.className = 'modal-overlay video-preview-modal';
    previewModal.innerHTML = `
        <div class="modal-content video-preview-content">
            <div class="modal-header">
                <h3>完整视频预览</h3>
                <button class="modal-close" onclick="closeVideoPreview()">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="modal-body">
                <div class="video-preview-player">
                    <video controls autoplay muted style="width: 100%; max-height: 400px;">
                        <source src="${videoData.videoUrl}" type="video/mp4">
                        您的浏览器不支持视频播放。
                    </video>
                </div>
                <div class="video-preview-info">
                    <h4>${videoData.title}</h4>
                    <div class="video-meta">
                        <span><i class="fas fa-tag"></i> ${videoData.productName}</span>
                        <span><i class="fas fa-calendar"></i> ${videoData.storageTime}</span>
                        <span><i class="fas fa-eye"></i> ${videoData.views?.toLocaleString() || 'N/A'} 播放</span>
                    </div>
                    <div class="video-selling-points">
                        <strong>视频卖点：</strong>
                        <div class="selling-points-list">
                            ${videoData.sellingPoints.map(point => 
                                `<span class="selling-point-tag">${point}</span>`
                            ).join('')}
                        </div>
                    </div>
                </div>
            </div>
            <div class="modal-footer">
                <button class="cancel-btn" onclick="closeVideoPreview()">关闭</button>
                <button class="primary-btn" onclick="jumpToCompleteAnalysis(${videoId}); closeVideoPreview();">
                    <i class="fas fa-arrow-right"></i>
                    查看完整解析
                </button>
            </div>
        </div>
    `;
    
    document.body.appendChild(previewModal);
    
    // 显示模态框
    setTimeout(() => {
        previewModal.classList.add('active');
    }, 10);
    
    // 点击外部关闭
    previewModal.addEventListener('click', (e) => {
        if (e.target === previewModal) {
            closeVideoPreview();
        }
    });
}

// 关闭视频预览
function closeVideoPreview() {
    const modal = document.querySelector('.video-preview-modal');
    if (modal) {
        modal.classList.remove('active');
        setTimeout(() => {
            document.body.removeChild(modal);
        }, 300);
    }
}

// 跳转到完整视频解析
function jumpToCompleteAnalysis(videoId) {
    // 切换到完整视频解析标签
    currentTab = 'complete';
    
    // 更新标签样式
    document.querySelectorAll('.tab-btn').forEach(tab => tab.classList.remove('active'));
    document.querySelector('.tab-btn[data-tab="complete"]').classList.add('active');
    
    // 重新渲染表格头部和视频列表
    renderTableHeader();
    
    // 获取筛选后的数据
    const filteredData = getFilteredVideos();
    renderVideoList(filteredData, true);
    
    // 高亮显示目标视频
    setTimeout(() => {
        const targetVideo = document.querySelector(`[data-video-id="${videoId}"]`);
        if (targetVideo) {
            targetVideo.scrollIntoView({ behavior: 'smooth', block: 'center' });
            targetVideo.classList.add('highlight-video');
            
            // 3秒后移除高亮
            setTimeout(() => {
                targetVideo.classList.remove('highlight-video');
            }, 3000);
        }
    }, 100);
    
    // 显示跳转成功提示
    showJumpNotification();
}

// 显示跳转成功通知
function showJumpNotification() {
    const notification = document.createElement('div');
    notification.className = 'jump-notification';
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-check-circle"></i>
            <span>已跳转到完整视频解析</span>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 2000);
}

// ==================== 上传视频功能 ====================

// 上传视频相关变量
let currentUploadTab = 'local';
let selectedFiles = [];
let isUploading = false;

// 全局解析状态变量
let globalAnalysisState = {
    isAnalyzing: false,
    currentVideo: 0,
    totalVideos: 0,
    currentVideoName: '',
    progress: 0,
    isMinimized: false
};

// 上传模态框函数
function openUploadModal() {
    const modal = document.getElementById('uploadVideoModal');
    modal.classList.add('active');
    resetUploadModal();
}

function closeUploadModal() {
    const modal = document.getElementById('uploadVideoModal');
    modal.classList.remove('active');
    resetUploadModal();
}

function resetUploadModal() {
    selectedFiles = [];
    isUploading = false;
    currentUploadTab = 'local';
    
    // 重置所有输入
    document.getElementById('fileInput').value = '';
    document.getElementById('videoUrls').value = '';
    document.getElementById('douyinUrls').value = '';
    document.getElementById('fileList').innerHTML = '';
    document.getElementById('uploadProgress').style.display = 'none';
    
    // 重置标签页
    document.querySelectorAll('.upload-tab').forEach(tab => tab.classList.remove('active'));
    document.querySelectorAll('.upload-panel').forEach(panel => panel.classList.remove('active'));
    document.querySelector('.upload-tab[data-tab="local"]').classList.add('active');
    document.getElementById('localUpload').classList.add('active');
    
    // 重置按钮状态
    const startBtn = document.getElementById('startAnalysisBtn');
    startBtn.disabled = false;
    startBtn.innerHTML = '<i class="fas fa-play"></i> 开始解析';
}

function switchUploadTab(tabName) {
    if (isUploading) return;
    
    currentUploadTab = tabName;
    
    // 更新标签页样式
    document.querySelectorAll('.upload-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    document.querySelector(`.upload-tab[data-tab="${tabName}"]`).classList.add('active');
    
    // 更新面板显示
    document.querySelectorAll('.upload-panel').forEach(panel => {
        panel.classList.remove('active');
    });
    document.getElementById(`${tabName}Upload`).classList.add('active');
}

// 文件选择处理
function handleFileSelect(event) {
    const files = Array.from(event.target.files);
    selectedFiles = [...selectedFiles, ...files];
    renderFileList();
}

function renderFileList() {
    const fileList = document.getElementById('fileList');
    fileList.innerHTML = '';
    
    selectedFiles.forEach((file, index) => {
        const fileItem = document.createElement('div');
        fileItem.className = 'file-item';
        fileItem.innerHTML = `
            <div class="file-info">
                <i class="fas fa-video"></i>
                <div>
                    <div class="file-name">${file.name}</div>
                    <div class="file-size">${formatFileSize(file.size)}</div>
                </div>
            </div>
            <button class="file-remove" onclick="removeFile(${index})">
                <i class="fas fa-times"></i>
            </button>
        `;
        fileList.appendChild(fileItem);
    });
}

function removeFile(index) {
    selectedFiles.splice(index, 1);
    renderFileList();
}

function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

// 拖拽上传处理
function setupDragAndDrop() {
    const uploadArea = document.querySelector('.upload-area');
    
    uploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadArea.classList.add('dragover');
    });
    
    uploadArea.addEventListener('dragleave', (e) => {
        e.preventDefault();
        uploadArea.classList.remove('dragover');
    });
    
    uploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadArea.classList.remove('dragover');
        
        const files = Array.from(e.dataTransfer.files).filter(file => 
            file.type.startsWith('video/'));
        
        selectedFiles = [...selectedFiles, ...files];
        renderFileList();
    });
}

// 开始视频解析
function startVideoAnalysis() {
    if (isUploading) return;
    
    let videoSources = [];
    
    // 根据当前标签页获取视频源
    switch (currentUploadTab) {
        case 'local':
            if (selectedFiles.length === 0) {
                alert('请选择要上传的视频文件');
                return;
            }
            videoSources = selectedFiles.map(file => ({
                type: 'file',
                source: file,
                name: file.name
            }));
            break;
            
        case 'url':
            const urls = document.getElementById('videoUrls').value.trim();
            if (!urls) {
                alert('请输入视频链接');
                return;
            }
            videoSources = urls.split('\n').filter(url => url.trim()).map((url, index) => ({
                type: 'url',
                source: url.trim(),
                name: `视频链接 ${index + 1}`
            }));
            break;
            
        case 'douyin':
            const douyinUrls = document.getElementById('douyinUrls').value.trim();
            if (!douyinUrls) {
                alert('请输入抖音链接');
                return;
            }
            videoSources = douyinUrls.split('\n').filter(url => url.trim()).map((url, index) => ({
                type: 'douyin',
                source: url.trim(),
                name: `抖音视频 ${index + 1}`
            }));
            break;
    }
    
    if (videoSources.length === 0) {
        alert('请提供要解析的视频');
        return;
    }
    
    // 开始解析流程
    performVideoAnalysis(videoSources);
    
    // 关闭上传模态框，显示全局解析状态
    setTimeout(() => {
        closeUploadModal();
        showGlobalAnalysisIndicator();
    }, 500);
}

// 执行视频解析
function performVideoAnalysis(videoSources) {
    isUploading = true;
    
    // 初始化全局解析状态
    globalAnalysisState = {
        isAnalyzing: true,
        currentVideo: 0,
        totalVideos: videoSources.length,
        currentVideoName: '',
        progress: 0,
        isMinimized: false
    };
    
    // 显示进度条（仅在模态框中）
    const progressContainer = document.getElementById('uploadProgress');
    const progressFill = document.getElementById('progressFill');
    const progressText = document.getElementById('progressText');
    const progressPercent = document.getElementById('progressPercent');
    const startBtn = document.getElementById('startAnalysisBtn');
    
    if (progressContainer) {
        progressContainer.style.display = 'block';
    }
    if (startBtn) {
        startBtn.disabled = true;
        startBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> 解析中...';
    }
    
    let currentIndex = 0;
    const totalVideos = videoSources.length;
    
    // 模拟解析过程
    const analyzeVideo = (index) => {
        if (index >= totalVideos) {
            // 解析完成
            setTimeout(() => {
                completeAnalysis(videoSources);
            }, 1000);
            return;
        }
        
        const video = videoSources[index];
        const progress = Math.round(((index + 1) / totalVideos) * 100);
        
        // 更新全局状态
        globalAnalysisState.currentVideo = index + 1;
        globalAnalysisState.currentVideoName = video.name;
        globalAnalysisState.progress = progress;
        
        // 更新全局状态指示器
        updateGlobalAnalysisIndicator();
        
        // 更新模态框进度条（如果还在显示）
        if (progressFill) progressFill.style.width = `${progress}%`;
        if (progressPercent) progressPercent.textContent = `${progress}%`;
        if (progressText) progressText.textContent = `正在解析 ${video.name}...`;
        
        // 模拟解析时间（2-4秒）
        const analyzeTime = 2000 + Math.random() * 2000;
        
        setTimeout(() => {
            analyzeVideo(index + 1);
        }, analyzeTime);
    };
    
    analyzeVideo(0);
}

// 完成解析
function completeAnalysis(videoSources) {
    const progressText = document.getElementById('progressText');
    const startBtn = document.getElementById('startAnalysisBtn');
    
    progressText.textContent = '解析完成！正在添加到视频库...';
    
    // 生成新的视频数据
    const newVideos = videoSources.map((source, index) => {
        const newId = Math.max(...mockVideoData.map(v => v.id), ...mockShotData.map(v => v.id)) + index + 1;
        
        return {
            id: newId,
            thumbnail: 'https://via.placeholder.com/200x112/2196f3/ffffff',
            videoUrl: source.type === 'file' ? URL.createObjectURL(source.source) : source.source,
            title: source.name,
            productName: `新解析商品 ${index + 1}`,
            category: '美妆个护 > 其他 > 新品',
            storageTime: new Date().toISOString().split('T')[0],
            category1: 'beauty',
            category2: 'other',
            category3: 'new',
            uploadTime: new Date().toISOString().split('T')[0],
            views: Math.floor(Math.random() * 100000) + 10000,
            engagement: Math.round((Math.random() * 5 + 5) * 10) / 10,
            sellingPoints: ['智能解析', '新品特色', '高质量'],
            sceneDescription: '通过AI智能解析生成的视频内容描述，包含场景、动作、产品展示等关键信息。',
            scriptStructure: ['开场吸引', '产品展示', '效果演示', '购买引导'],
            contentBreakdown: '基于AI分析生成的视频内容拆解，包含镜头语言、文案结构、转化要素等详细信息。'
        };
    });
    
    // 添加到数据源
    mockVideoData.push(...newVideos);
    mockShotData.push(...newVideos);
    
    // 重新计算卖点统计
    calculateSellingPointCounts();
    updateChart();
    
    // 刷新当前视频列表
    const filteredData = getFilteredVideos();
    renderVideoList(filteredData, true);
    
    // 隐藏全局解析状态指示器
    setTimeout(() => {
        hideGlobalAnalysisIndicator();
        
        // 显示成功提示
        showUploadSuccessNotification(videoSources.length);
        
        // 重置状态
        globalAnalysisState.isAnalyzing = false;
        isUploading = false;
    }, 1500);
}

// 显示上传成功通知
function showUploadSuccessNotification(count) {
    const notification = document.createElement('div');
    notification.className = 'upload-success-notification';
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-check-circle"></i>
            <span>成功解析 ${count} 个视频并添加到视频库</span>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// 初始化上传功能
function initializeUploadFeature() {
    setupDragAndDrop();
    
    // 绑定事件监听器
    document.getElementById('fileInput').addEventListener('change', handleFileSelect);
    
    // 上传标签页切换
    document.querySelectorAll('.upload-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            switchUploadTab(tab.dataset.tab);
        });
    });
    
    // 模态框关闭事件
    document.getElementById('uploadModalClose').addEventListener('click', closeUploadModal);
    document.getElementById('uploadCancelBtn').addEventListener('click', closeUploadModal);
    document.getElementById('startAnalysisBtn').addEventListener('click', startVideoAnalysis);
    
    // 点击模态框外部关闭
    document.getElementById('uploadVideoModal').addEventListener('click', (e) => {
        if (e.target.id === 'uploadVideoModal') {
            closeUploadModal();
        }
    });
}

// ==================== 全局解析状态管理 ====================

// 显示全局解析状态指示器
function showGlobalAnalysisIndicator() {
    const indicator = document.getElementById('globalAnalysisIndicator');
    const minimized = document.getElementById('minimizedAnalysisIndicator');
    
    if (globalAnalysisState.isMinimized) {
        minimized.classList.add('active');
        indicator.classList.remove('active');
    } else {
        indicator.classList.add('active');
        minimized.classList.remove('active');
    }
    
    updateGlobalAnalysisIndicator();
}

// 隐藏全局解析状态指示器
function hideGlobalAnalysisIndicator() {
    const indicator = document.getElementById('globalAnalysisIndicator');
    const minimized = document.getElementById('minimizedAnalysisIndicator');
    
    indicator.classList.remove('active');
    minimized.classList.remove('active');
}

// 更新全局解析状态指示器
function updateGlobalAnalysisIndicator() {
    const { currentVideo, totalVideos, currentVideoName, progress } = globalAnalysisState;
    
    // 更新详细状态指示器
    const analysisDetail = document.getElementById('analysisDetail');
    const globalProgressText = document.getElementById('globalProgressText');
    const globalProgressFill = document.getElementById('globalProgressFill');
    
    if (analysisDetail) {
        analysisDetail.textContent = `解析 ${currentVideo}/${totalVideos} 个视频 - ${currentVideoName}`;
    }
    
    if (globalProgressText) {
        globalProgressText.textContent = `${progress}%`;
    }
    
    if (globalProgressFill) {
        const degree = (progress / 100) * 360;
        globalProgressFill.style.background = `conic-gradient(#2196f3 ${degree}deg, #f0f0f0 ${degree}deg)`;
    }
    
    // 更新最小化状态指示器
    const miniProgressFill = document.getElementById('miniProgressFill');
    
    if (miniProgressFill) {
        const degree = (progress / 100) * 360;
        miniProgressFill.style.background = `conic-gradient(#2196f3 ${degree}deg, transparent ${degree}deg)`;
    }
}

// 最小化解析状态指示器
function minimizeAnalysisIndicator() {
    globalAnalysisState.isMinimized = true;
    
    const indicator = document.getElementById('globalAnalysisIndicator');
    const minimized = document.getElementById('minimizedAnalysisIndicator');
    
    indicator.classList.remove('active');
    
    setTimeout(() => {
        minimized.classList.add('active');
    }, 300);
}

// 展开解析状态指示器
function expandAnalysisIndicator() {
    globalAnalysisState.isMinimized = false;
    
    const indicator = document.getElementById('globalAnalysisIndicator');
    const minimized = document.getElementById('minimizedAnalysisIndicator');
    
    minimized.classList.remove('active');
    
    setTimeout(() => {
        indicator.classList.add('active');
    }, 300);
}
