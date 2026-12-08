// ==UserScript==
// @name         Kaggle 中文化插件
// @namespace    https://github.com/1cyberlangke1/kaggle-zh
// @description  中文化 Kaggle 界面的菜单及内容
// @version      0.1.0
// @author       1cyberlangke1
// @license      MIT
// @match        https://www.kaggle.com/*
// @run-at       document-start
// @grant        GM_addStyle
// @grant        GM_registerMenuCommand
// @grant        GM_unregisterMenuCommand
// @grant        GM_getValue
// @grant        GM_setValue
// @supportURL   https://github.com/1cyberlangke1/kaggle-zh/issues
// ==/UserScript==

(function (window, document, undefined) {
  "use strict";

  /* ========================================================================
   *  词库
   * ======================================================================== */
  const I18N = {};

  I18N.conf = {
    characterDataPages: [
      "home",
      "competitions",
      "competition-detail",
      "datasets",
      "dataset-detail",
      "code",
      "notebook-detail",
      "models",
      "model-detail",
      "discussions",
      "leaderboard",
      "profile",
    ],
    ignoreSelectors: {
      "*": [
        "pre",
        "code",
        ".markdown-body",
        ".notebook-content",
        "relative-time",
        ".google-symbols",
        ".MuiIcon-root",
        '[class*="google-symbols"]',
        '[class*="MuiIcon"]',
        '[data-testid="breadcrumb"]',
      ],
    },
  };

  I18N["zh-CN"] = {
    /*
     *  ===== 词库维护指南 =====
     *
     *  添加新翻译：
     *    在下面 public.static 里加一行：
     *      '英文原文':    '中文翻译',
     *    注意冒号对齐，缩进用 4 空格
     *
     *  正则翻译（public.regexp）：
     *    用于处理动态文本，如 "Updated 3 days ago"
     *    格式：[ /匹配正则/, '替换文本' ],
     *    $1/$2 引用正则里括号捕获的内容
     *
     *  选择器翻译（public.selector）：
     *    用于直接通过 CSS 选择器改元素文本
     *    格式：[ "CSS选择器", '替换文本' ],
     *
     *  标题翻译（public.title）：
     *    static 精确匹配页面标题
     *    regexp 正则匹配页面标题
     *
     *  注意事项：
     *    - 英文原文必须完全匹配页面上的文本（大小写敏感）
     *    - 键值一样的条目不需要加（如 'Kaggle': 'Kaggle'）
     *    - 数据标签（如 English、apache-2.0）不要翻译
     */

    public: {
      static: {
        // 导航栏 & 页头
        Home: "首页",
        Login: "登录",
        Competitions: "比赛",
        competitions: "比赛",
        Competition: "比赛",
        competition: "比赛",
        Datasets: "数据集",
        datasets: "数据集",
        Dataset: "数据集",
        dataset: "数据集",
        Models: "模型",
        models: "模型",
        Model: "模型",
        model: "模型",
        Notebooks: "笔记本",
        notebooks: "笔记本",
        Notebook: "笔记本",
        notebook: "笔记本",
        Blog: "博客",
        Community: "社区",
        Docs: "文档",
        Documentation: "文档",
        "Sign In": "登录",
        Register: "注册",
        "Register with Email": "邮箱注册",
        "Register with Google": "Google 注册",
        "Log In": "登录",
        "Sign Up": "注册",
        Search: "搜索",
        Explore: "探索",
        Learn: "学习",
        Courses: "课程",
        Course: "课程",
        More: "更多",
        "See All": "查看全部",
        "See all": "查看全部",
        "View All": "查看全部",
        "View all": "查看全部",
        "View All Competitions": "查看全部比赛",
        "View All Hackathons": "查看全部黑客松",
        "All Competitions": "全部比赛",
        "All datasets": "全部数据集",
        Featured: "精选",
        "Featured Competition": "精选比赛",
        "Featured Competitions": "精选比赛",
        "Featured Hackathons": "精选黑客松",
        Ongoing: "进行中",
        Recent: "最近",
        Filters: "筛选",
        Filter: "筛选",
        Updated: "已更新",
        "Trending Datasets": "热门数据集",
        "Explore all competitions": "浏览全部比赛",
        "Explore all public datasets": "浏览全部公开数据集",
        Leaderboard: "排行榜",
        leaderboard: "排行榜",
        Create: "创建",
        "Create your own": "自己创建",
        "New Dataset": "新数据集",
        "New Notebook": "新笔记本",
        "Host competitions": "主办比赛",
        "Host a Competition": "主办比赛",
        "Host a Hackathon": "主办黑客松",
        "Host a Community Hackathon": "主办社区黑客松",
        "Host hackathons": "主办黑客松",
        "Join hackathons": "参加黑客松",
        "Browse Ongoing Hackathons": "浏览进行中的黑客松",
        "Run hackathons": "运行黑客松",
        "Apply for a Grant": "申请资助",
        "Getting Started": "快速开始",
        "Getting Started Notebook": "快速入门笔记本",
        "Fun practice problems": "趣味练习",
        Playground: "练习场",
        "Playground Series": "练习场系列",
        APIs: "API",
        API: "API",
        Knowledge: "知识",
        Research: "研究",
        Resources: "资源",
        Organizations: "组织",
        Organization: "组织",
        Announcement: "公告",
        Announcements: "公告",
        "Solution write-ups": "方案解析",
        "Write-ups": "解析",
        "Key Features": "关键特性",
        Overview: "概览",
        Data: "数据",
        Rules: "规则",
        Timeline: "时间线",
        Team: "团队",
        Teams: "团队",
        Discussion: "讨论",
        Discussions: "讨论",
        Prize: "奖金",
        Evaluation: "评估",
        Metric: "指标",
        Leaderboards: "排行榜",
        Submit: "提交",
        "Submit Prediction": "提交预测",
        "Submit Predictions": "提交预测",
        "Submit Notebook": "提交笔记本",
        "Stop Session": "停止会话",
        "Open Logs in Viewer": "在查看器中打开日志",
        Edit: "编辑",
        Delete: "删除",
        Save: "保存",
        Cancel: "取消",
        Close: "关闭",
        Open: "打开",
        Download: "下载",
        Upload: "上传",
        Share: "分享",
        Copy: "复制",
        "Copy Link": "复制链接",
        Public: "公开",
        Private: "私有",
        Hidden: "隐藏",
        "Loading...": "加载中...",
        "Load More": "加载更多",
        "Show More": "显示更多",
        "View Details": "查看详情",
        Continue: "继续",
        Back: "返回",
        Yes: "是",
        No: "否",
        OK: "确定",
        Confirm: "确认",
        "Skip to": "跳转到",
        "Kaggle Benchmarks": "Kaggle 基准测试",
        "You're on a roll! Jump back in, or start something new.":
          "你势头正猛！继续之前的，或开启新的内容吧。",
        "a new record!": "一个新记录！",

        // 比赛详情页
        "Join Competition": "加入比赛",
        "Join the Competition": "加入比赛",
        "Join the Competition Here!": "在这里加入比赛！",
        "Check the Leaderboard": "查看排行榜",
        "Make a Submission": "提交结果",
        "Competition Host": "比赛主办方",
        Participants: "参与者",
        Participation: "参与",
        Entrants: "参赛者",
        Beginner: "入门",
        Benchmarks: "基准测试",
        Citation: "引用",
        Cite: "引用",
        "Frequently Asked Questions": "常见问题",
        "Improve Your Score": "提升你的分数",
        "Recommended Tutorial": "推荐教程",
        Goal: "目标",
        Description: "描述",
        "Data page": "数据页",
        "Get to Work": "开始工作",
        "Prizes & Awards": "奖品与奖项",
        "Binary Classification": "二分类",
        "Categorization Accuracy": "分类准确率",
        "Does not award Points or Medals": "不授予积分或奖牌",
        "For Competition Help:": "比赛帮助：",
        "How to Submit your Prediction to Kaggle": "如何在 Kaggle 提交预测",
        "How Kaggle's Competitions Work": "Kaggle 比赛如何运作",
        "How do I contact Support?": "如何联系支持",
        "How do I create and manage a team?": "如何创建和管理团队",
        "Kaggle Lingo Video": "Kaggle 术语视频",
        "A Last Word on Kaggle Notebooks": "关于 Kaggle 笔记本的最终说明",
        "Getting Started Prediction Competition": "入门预测比赛",
        "Game Arena": "游戏基准测试",
        "Introducing Hackathons": "介绍黑客松",
        "Tackle real-world AI challenges to sharpen your skills and build a standout portfolio":
          "应对真实世界的 AI 挑战，磨练技能并打造出众的作品集",

        // 数据集详情页
        "About Dataset": "关于数据集",
        "About this file": "关于此文件",
        "Activity Overview": "活动概览",
        "Data Card": "数据卡",
        "Data Explorer": "数据浏览器",
        "Data Cleaning": "数据清洗",
        "Data Visualization": "数据可视化",
        "Data type conversion": "数据类型转换",
        "Duplicate handling": "去重处理",
        "Data preparation steps include:": "数据准备步骤包括：",
        Collaborators: "协作者",
        Authors: "作者",
        Columns: "列",
        Column: "列",
        Count: "计数",
        Coverage: "覆盖率",
        Downloads: "下载量",
        Detail: "详情",
        "Detail View": "详情视图",
        Compact: "紧凑视图",
        Comments: "评论",
        Completed: "已完成",
        Cancelled: "已取消",
        "Current status of the order": "订单当前状态",
        "Date when the order was placed": "下单日期",
        "Clean data": "干净数据",
        "Business Intelligence dashboards": "商业智能仪表盘",
        "Customer behavior analysis": "客户行为分析",
        "Creating visual insights for business decisions": "为商业决策创建可视化洞察",
        "Data cleaning and preprocessing": "数据清洗与预处理",

        // 模型页
        "All Filters": "全部筛选",
        "All Models": "全部模型",
        Audio: "音频",
        "Audio Command Detection": "音频命令检测",
        "Audio Synthesis": "音频合成",
        "Built End-to-End. Built for the Edge.": "端到端构建。为边缘而构建",
        "Community Models": "社区模型",
        "Data Type": "数据类型",
        "Didn't find what you were looking for?": "没找到你要找的？",
        "Fine Tunable": "可微调",
        Framework: "框架",
        Image: "图像",
        "Image Segmentation": "图像分割",
        Language: "语言",
        "Last Updated": "最后更新",
        "Learn Guides": "学习指南",
        "View Learn Guides": "查看学习指南",
        "Learn how to use models": "学习如何使用模型",
        License: "许可证",
        "Linked from Hugging Face": "从 Hugging Face 链接",
        "Hugging Face Models": "Hugging Face 模型",
        Text: "文本",

        // 代码页
        "All notebooks": "全部笔记本",
        "Competition Notebooks": "比赛笔记本",
        "Explore all": "浏览全部",
        Package: "包",
        "Recently Viewed": "最近浏览",
        "Intro to Machine Learning": "机器学习入门",
        // 讨论页
        Accomplishments: "成就",
        "Advice and support on running your own competitions": "关于运营你自己比赛的建议和支持",
        "Announcements, resources, and interesting discussions": "公告、资源和有趣的讨论",
        "Competition Hosting": "比赛主办",
        "Discuss the Kaggle platform & machine learning topics - this includes sharing feedback, asking questions, and more.":
          "讨论 Kaggle 平台与机器学习主题——包括分享反馈、提问等",
        "Discussion from across Kaggle": "来自 Kaggle 各处的讨论",
        Forums: "论坛",
        General: "综合",
        Hotness: "热度",
        "More Filters": "更多筛选",
        "Machine Learning & Data Science Forum Discussions": "机器学习与数据科学论坛讨论",
        "Computer Vision": "计算机视觉",
        NLP: "自然语言处理",
        "Data Visualization": "数据可视化",
        "Computer Vision": "计算机视觉",
        // 搜索页
        "All Topics and Writeups": "全部主题与解析",
        "Benchmark Tasks": "基准测试任务",
        "Competition Solution": "比赛方案",
        "Discussion Comment": "讨论评论",
        "Filter by": "按此筛选",
        "How was your search?": "搜索体验如何？",
        "Last 90 days": "最近 90 天",
        "Let us know.": "请告诉我们。",
        Relevance: "相关性",
        "This week": "本周",
        Today: "今天",
        "Topic Type": "主题类型",
        "Write Up Type": "解析类型",
        "Skip to results": "跳到结果",
        Reply: "回复",
        Clear: "清除",
        "Comment on:": "评论：",
        "Total results": "总结果数",
        Others: "其他",
        You: "你",
        Tutorial: "教程",
        Tutorials: "教程",
        Writeups: "解析",
        Topics: "主题",
        Projects: "项目",
        "Hackathon Project": "黑客松项目",
        Notebook: "笔记本",

        // Notebook 详情页
        "Copy & Edit": "复制并编辑",
        "Course step": "课程步骤",
        Input: "输入",
        Output: "输出",
        Language: "语言",
        Logs: "日志",
        Runtime: "运行时",
        Version: "版本",
        "Learn Tutorial": "学习教程",
        "Continue exploring": "继续探索",
        "Bonus Lesson": "额外课程",
        "This Notebook has been released under the": "本笔记本已发布在以下许可下",
        "open source license.": "开源许可下。",
        "Copy & edit notebook": "复制并编辑笔记本",
        "View copies (": "查看副本 (",
        "View versions": "查看版本",
        "Copy API command": "复制 API 命令",
        "Open in Colab": "在 Colab 中打开",
        "Unfollow notebook": "取消关注笔记本",
        "Follow comments": "关注评论",
        "Download code": "下载代码",
        "Import new version": "导入新版本",
        "Delete Notebook": "删除笔记本",
        "Download Logs": "下载日志",
        Environment: "环境",
        Accelerator: "加速器",
        "Latest Container Image": "最新容器镜像",
        Time: "时间",
        "Log Message": "日志信息",

        // 公开个人主页
        Awards: "奖项",
        Badges: "徽章",
        Bio: "简介",
        Follow: "关注",
        Followers: "关注者",
        Following: "正在关注",
        Joined: "加入时间",
        Medals: "奖牌",
        Rank: "排名",
        "View More": "查看更多",
        "Kaggle Achievements": "Kaggle 成就",
        Expert: "专家",
        Grandmaster: "宗师",
        "Community Competition Host": "社区比赛主办",
        "Featured Competition Host": "精选比赛主办",
        "Kaggle Learn Course Instructor": "Kaggle Learn 课程讲师",
        "Notebooks Grandmaster": "笔记本宗师",
        "Discussions Legacy Expert": "讨论区传承专家",
        "Learn Guide Contributor": "学习指南贡献者",
        "Kaggle Staff Alumni": "Kaggle 前员工",
        LinkedIn: "领英",
        "Head of Kaggle Learn at Kaggle": "Kaggle Learn 负责人",
        "Check out some of our courses on": "查看我们的课程",

        // 模型详情页
        "About Variation": "关于变体",
        Access: "访问",
        "Base Model": "基础模型",
        "Benchmark Results": "基准测试结果",
        Benefits: "优势",
        Call: "调用",
        "Common Sense": "常识",
        "Context and Task Complexity": "上下文与任务复杂度",
        "DOI Citation": "DOI 引用",
        Variations: "变体",
        Params: "参数",
        // BFS 补充：通用/导航
        "All Benchmarks": "全部基准测试",
        "Benchmark Suite": "基准测试套件",
        "Open Benchmarks": "开放基准测试",
        "Search Benchmark": "搜索基准测试",
        "Multimodal Benchmark": "多模态基准测试",
        "Research Grants": "研究资助",
        "Past Events": "往期活动",
        "Top Features": "核心特性",
        "Table of Contents": "目录",
        "Expand All": "全部展开",
        "Collapse All": "全部折叠",
        "Clear All": "全部清除",
        "See Full Benchmark": "查看完整基准测试",
        "Download CSV": "下载 CSV",
        "Read Setup Guide": "阅读设置指南",
        "Apply here": "在此申请",
        Report: "举报",
        "Report issue": "举报问题",
        Help: "帮助",
        FAQ: "常见问题",
        FAQs: "常见问题",
        "Questions?": "有问题？",
        "Support/Contact": "支持/联系",
        "Privacy & Access": "隐私与访问",
        "Session State": "会话状态",
        Metadata: "元数据",
        Provenance: "来源",
        Limitations: "限制",
        Requirements: "要求",
        Processes: "流程",
        Tier: "层级",
        "Tracks & Rubrics": "赛道与评分标准",

        // 游戏/基准相关
        "All Games": "全部游戏",
        "Featured Games": "精选游戏",
        "Game Benchmarks": "游戏基准测试",
        "Gameplay Datasets": "游戏数据集",
        "Games Covered": "覆盖的游戏",
        "What is Game Arena?": "什么是游戏基准测试？",
        "What is Kaggle Benchmarks?": "什么是 Kaggle 基准测试？",

        // 比赛/黑客松
        "Accept Rules": "接受规则",
        "Create Hackathon": "创建黑客松",
        "Create a Community Hackathon": "创建社区黑客松",
        "Launch your Hackathon!": "启动你的黑客松！",
        "Have an account?": "已有账号？",
        "Forgot email?": "忘记邮箱？",
        "Create account": "创建账号",
        "Full Name": "全名",
        "Email or phone": "邮箱或手机",
        "Minimum of 7 characters": "至少 7 个字符",

        // 排行榜/排名
        "Code Rankings": "代码排名",
        "Competition Rankings": "比赛排名",
        "Dataset Rankings": "数据集排名",
        "Kaggle Rankings": "Kaggle 排名",
        "Matches Played": "已比赛数",
        Members: "成员",
        Entries: "参赛条目",
        Refresh: "刷新",
        "Raw Data": "原始数据",

        // 个人/成就
        Points: "积分",
        Grandmasters: "宗师们",
        Masters: "大师",
        Experts: "专家们",

        // 学习
        "Intro to Programming": "编程入门",
        "Intro to SQL": "SQL 入门",
        "Intro to Deep Learning": "深度学习入门",
        "Intermediate Machine Learning": "中级机器学习",
        "Time Series": "时间序列",
        "Feature Engineering": "特征工程",
        "Model Evaluation": "模型评估",
        "Machine Learning Explainability": "机器学习可解释性",
        "Geospatial Analysis": "地理空间分析",
        "Transfer Learning for Computer Vision": "计算机视觉迁移学习",

        // 其他
        "Terms of Service": "服务条款",
        "Managing Cookies in Your Browser": "在浏览器中管理 Cookie",
        "Types of Cookies Used by Kaggle": "Kaggle 使用的 Cookie 类型",
        // 登录/注册页
        "Login or Register": "登录或注册",
        "Welcome!": "欢迎！",
        "Sign in with Email": "使用邮箱登录",
        "Sign in with Facebook": "使用 Facebook 登录",
        "Sign in with Google": "使用 Google 登录",
        "Sign in with Yahoo": "使用 Yahoo 登录",
        "Don't have an account?": "还没有账号？",
        "Create one": "创建一个",
        "Contact Us / Support": "联系我们 / 支持",
        email: "邮箱",
        password: "密码",
        // 页面 & 板块标题
        "The World's AI Proving Ground": "全球 AI 试验场",
        "Who's on Kaggle?": "谁在 Kaggle 上？",
        "Kaggle Competitions": "Kaggle 比赛",
        "Find Open Datasets and Machine Learning Projects": "查找开放数据集与机器学习项目",
        "Premier challenges with prizes": "带奖金的顶级挑战",
        "Competitions & hackathons": "比赛与黑客松",
        "Competitions and Hackathons": "比赛与黑客松",
        Hackathons: "黑客松",
        HACKATHON: "黑客松",
        COMPETITION: "比赛",
        "Competitions created by other Kagglers using our no-cost, self-service platform.":
          "由其他 Kaggle 用户使用免费自助平台创建的比赛",
        "Competitions with approachable ML fundamentals.": "涵盖易懂机器学习基础知识的比赛",
        "Selected research and community competitions to explore.":
          "精选的科研与社区比赛，等你探索",
        "Recently Ended Competitions and Hackathons": "近期结束的比赛与黑客松",
        "More Community Competitions and Hackathons": "更多社区比赛与黑客松",
        "Private Hackathons": "私有黑客松",
        "Learn about Community Competitions": "了解社区比赛",
        "Data Hub": "数据中枢",
        "Community Guidelines": "社区准则",
        "Community Spotlight": "社区焦点",
        Benchmarks: "基准测试",
        "Benchmark datasets": "基准数据集",
        "Benchmarks SDK": "基准测试 SDK",
        "Grant program": "资助计划",
        "Benchmark Research Grants": "基准研究资助",
        "Key Features": "关键特性",

        // 页脚
        About: "关于",
        "Our Team": "我们的团队",
        Company: "公司",
        Product: "产品",
        Resources: "资源",
        Terms: "条款",
        "Privacy Policy": "隐私政策",
        "Contact Us": "联系我们",
        "Learn courses": "学习课程",
        Customers: "客户",
        Careers: "招聘",
        Press: "媒体",
        Event: "事件",

        // 登录后个人中心/工作台
        "Your Profile": "你的个人资料",
        "Your Work": "你的作品",
        "All of Your Work": "你的全部作品",
        "Edit your public profile": "编辑你的公开资料",
        "Quietly working away": "默默耕耘中",
        "No bio yet...": "还没有简介...",
        "View Active Events": "查看进行中的活动",
        Progression: "进度",
        "Tier progress": "等级进度",
        "Login streak": "连续登录",
        "Public activity": "公开动态",
        "Created by you": "你创建的",
        "Jump back In": "回到工作中",
        "Jump back in, or start something new.": "回到工作中，或开始新项目",
        "More things to do": "更多可做的事",
        "Help us make relevant suggestions for you": "帮助我们为你提供相关推荐",
        "Explore notebooks and upvote one that you find helpful": "探索笔记本，为有用的点赞",
        "Add Tags": "添加标签",
        "Add to Collection": "添加到收藏集",
        Bookmark: "书签",
        Bookmarks: "书签",
        Collaborations: "协作",
        Collections: "收藏集",
        Groups: "群组",
        Submissions: "提交记录",
        Responses: "回复",
        "Cast your first upvote": "投出你的第一个赞同",
        "Make a competition submission": "提交比赛结果",
        "Commit complete": "提交完成",
        "New Discussion": "新建讨论",
        "New Leaderboard": "新排行榜",
        "Show deprecated models": "显示已弃用模型",
        "Hide stats": "隐藏统计",
        "Recently Updated": "最近更新",
        "Community Pulse": "社区动态",
        "Inspire me": "给我灵感",
        "How to start: Choose a focus for today": "如何开始：选择今天的专注方向",
        "Explore Game Arena": "探索游戏基准测试",
        "Explore all benchmarks": "浏览全部基准测试",
        "Join Top AI Challenges": "加入顶级 AI 挑战",
        "Explore a rotation of featured benchmarks curated by the Kaggle team":
          "探索 Kaggle 团队精选的基准测试轮换",
        "in the past day": "在过去一天内",
        "of your content. To see what others see, visit": "查看他人可见内容的访问方式",

        // 学习课程页
        "Begin Course": "开始课程",
        "Bonus Lessons": "额外课程",
        Lessons: "课程",
        Exercise: "练习",
        Example: "示例",
        Instructor: "讲师",
        "Download .ipynb": "下载 .ipynb",
        "Download via": "通过以下方式下载",
        "Response will appear here": "回复将显示在这里",
        "Our courses are the fastest way to learn data science":
          "我们的课程是学习数据科学最快的途径",
        "No cost, like all Kaggle Learn Courses": "免费，像所有 Kaggle Learn 课程一样",
        "Hours to earn certificate": "获得证书所需小时数",
        "Dropout and Batch Normalization": "Dropout 与批归一化",
        "Overfitting and Underfitting": "过拟合与欠拟合",
        "Deep Neural Networks": "深度神经网络",
        "Stochastic Gradient Descent": "随机梯度下降",
        "Add hidden layers to your network to uncover complex relationships.":
          "为你的网络添加隐藏层以揭示复杂关系",
        "Add these special layers to prevent overfitting and stabilize training.":
          "添加这些特殊层以防过拟合并稳定训练",
        "Learn about linear units, the building blocks of deep learning.":
          "了解线性单元——深度学习的基本构建块",
        "These lessons aren't required for your certificate, but bridge the gap between courses and applying your new skills!":
          "这些课程对你的证书不是必需的，但能弥合课程与实际应用之间的差距！",
        "Apply what you've learned": "应用你所学",
        "Improve and test your skills": "提升并测试你的技能",
        "Get started": "开始",
        "Get started with Tensor Processing Units (TPUs)!": "开始使用张量处理单元（TPU）！",
        "Use Keras and Tensorflow to train your first neural network.":
          "使用 Keras 和 TensorFlow 训练你的第一个神经网络",
        "Use TensorFlow and Keras to build and train neural networks for structured data.":
          "使用 TensorFlow 和 Keras 构建并训练结构化数据的神经网络",
        "Build convolutional neural networks with TensorFlow and Keras.":
          "使用 TensorFlow 和 Keras 构建卷积神经网络",
        "Apply deep learning to another common task.": "将深度学习应用于另一个常见任务",
        "Improve performance with extra capacity or early stopping.":
          "通过额外容量或早停来提升性能",
        "Builds on": "基于",
        "Preparation for": "为...准备",
        "What do you want a model to do?": "你想让模型做什么？",
        "Last update": "最后更新",
        "Open Challenges": "开放挑战",
        "Everything, past & present": "过去与现在的一切",
        // 侧边栏 / 个人中心
        "Your Kaggle Quota": "你的 Kaggle 配额",
        "Learn to compete on Kaggle": "学习如何在 Kaggle 上参赛",
        "Your profile": "你的个人资料",
        "Resume editing": "继续编辑",
        "Your longest is": "你最长的是",
        Edited: "已编辑",
        Viewed: "已查看",
        active: "活跃",
        "Private view": "私有视图",
        "Your Work": "你的作品",
        "Your Profile": "你的个人资料",

        // 学习课程页
        Guides: "指南",
        "Learn more about courses.": "了解关于课程的更多内容",
        "Learn more about guides.": "了解关于指南的更多内容",
        "Kaggle Benchmarks Deep Dive": "Kaggle 基准测试深度解析",
        "Kaggle Competitions Guide": "Kaggle 比赛指南",
        "Intro to AI Ethics": "AI 伦理入门",
        "Intro to Game AI and Reinforcement Learning": "游戏 AI 与强化学习入门",
        "Introductory Natural Language Processing": "自然语言处理入门",
        "Intermediate Natural Language Processing": "中级自然语言处理",
        "Advanced Natural Language Processing": "高级自然语言处理",
        "Advanced SQL": "高级 SQL",
        "R Guide": "R 指南",
        "TensorFlow Guide": "TensorFlow 指南",
        "Apply machine learning to real-world forecasting tasks.": "将机器学习应用于真实预测任务",
        "Build your own video game bots, using classic and cutting-edge algorithms.":
          "用经典与前沿算法构建你自己的游戏机器人",
        "Create interactive maps, and discover patterns in geospatial data.":
          "创建交互式地图，发现地理空间数据的模式",
        "Dive deeper into advanced NLP techniques and applications.": "深入高级 NLP 技术及其应用",
        "Explore practical tools to guide the moral design of AI systems.":
          "探索指导 AI 系统伦理设计的实用工具",
        "Extract human-understandable insights from any model.": "从任何模型中提取人类可理解的洞察",
        "Gain the skills you need to do independent data science projects.":
          "获得独立完成数据科学项目所需的技能",
        "Get started with Python, if you have no coding experience.":
          "没有编程经验？从 Python 开始",
        "Handle missing values, non-numeric values, data leakage, and more.":
          "处理缺失值、非数值、数据泄露等",
        "Learn SQL for working with databases, using Google BigQuery.":
          "使用 Google BigQuery 学习 SQL 处理数据库",
        "Learn techniques and best practices for evaluating machine learning models.":
          "学习评估机器学习模型的技术与最佳实践",
        "Learn the core ideas in machine learning, and build your first models.":
          "学习机器学习核心思想，构建你的第一个模型",
        "Learn the most important language for data science.": "学习数据科学最重要的语言",
        "Make great data visualizations. A great way to see the power of coding!":
          "制作出色的数据可视化，体验编码威力的绝佳方式！",
        "Master efficient workflows for cleaning real-world, messy data.":
          "掌握清理真实杂数据的效率工作流",
        "Solve short hands-on challenges to perfect your data manipulation skills.":
          "通过短小的动手练习完善你的数据操作技能",
        "Start learning NLP with an approachable introduction.": "从易懂的入门开始学习 NLP",
        "Take your SQL skills to the next level.": "将你的 SQL 技能提升到新高度",
        "Take your natural language processing skills to the next level.":
          "将你的 NLP 技能提升到新高度",
        "TensorFlow is a library for developing and training machine learning models.":
          "TensorFlow 是用于开发和训练机器学习模型的库",
        "R is a programming language for statistical analysis and visualization.":
          "R 是用于统计分析和可视化的编程语言",
        "Transfer Learning is the practice of using a pre-trained model towards a new task.":
          "迁移学习是使用预训练模型解决新任务的实践",
        "5-Day AI Agents Intensive Course": "5 天 AI 智能体强化课程",
        "5-Day AI Agents: Vibe Coding Course": "5 天 AI 智能体：Vibe 编程课程",
        "5-Day Intensive Generative AI Course": "5 天生成式 AI 强化课程",
        "Kaggle Competitions are machine learning challenges, often with large prizes.":
          "Kaggle 比赛是机器学习挑战，通常设有大奖",

        // 首页 / 通用
        "New and Exciting": "新内容与精彩推荐",
        "New from Kagglers you follow": "你关注的 Kagglers 的新动态",
        "Next Steps": "下一步",
        "Open-ended explorations": "开放性探索",
        "Partner with us": "与我们合作",
        "Prize Pool": "奖池",
        "Top Hosts": "顶级主办方",
        Coding: "编程",
        "Created by fellow Kagglers": "由其他 Kaggle 用户创建",
        "Join a conversation": "加入对话",
        Simulations: "模拟",
        Swag: "周边",
        "Usability Rating:": "可用性评分：",
        Usability: "可用性",
        Type: "类型",
        Queued: "排队中",
        Generate: "生成",
        "Approachable ML fundamentals": "易懂的机器学习基础",
        "Kaggle's ecosystem": "Kaggle 生态",
        Logic: "逻辑",
        "Make your first comment! Visit the": "发表你的第一条评论！访问",
        "Learn to compete on Kaggle": "学习如何在 Kaggle 上参赛",

        // 比赛页卡片文案
        "Follow our guide to make your first submission to the": "按照我们的指南完成你的首次提交",
        "Build solutions to solve the industry's hardest AI problems and reveal the true state-of-the-art.":
          "构建解决行业最难 AI 问题的方案，展现真正的前沿水平",
        // 页面提示 / 引导文案（残留检测补充）
        "Explore and run machine learning code with Kaggle Notebooks. Find help in the":
          "使用 Kaggle Notebooks 探索并运行机器学习代码。在以下位置寻找帮助",
        "Join hackathons hosted by Kaggle community members and put your skills to the test.":
          "参加 Kaggle 社区成员主办的黑客松，检验你的技能",
        "New to Kaggle? Build your skills and learn by doing in our monthly low-stakes":
          "Kaggle 新手？通过我们每月的低门槛活动边做边学",
        "Apply for compute and infrastructure support for novel research benchmarks":
          "为新颖研究基准申请算力与基础设施支持",
        "Registration is now open for the 5-Day AI Agents: Intensive Vibecoding Course with Google":
          "与 Google 合作的 5 天 AI 智能体密集 Vibe 编程课程现已开放注册",
        "or explore discussions on": "或在以下板块探索讨论",
        "Follow our guide to make your first submission to the": "按照我们的指南完成你的首次提交到",
        "AI Benchmark Sandbox: Discover What Works": "AI 基准沙盒：发现有效方法",
        "Ready to scale this? ": "准备好扩大这个的规模了吗？",
        "Transform this sandbox into a repeatable, automated Benchmark, with hundreds of other Kagglers’ tasks at your fingertips.":
          "把这个沙盒转变为一个可重复、自动化的基准测试，让数百个其他 Kagglers 的任务触手可及。",
        "Create Benchmark Task": "创建基准测试任务",

        // 通用界面 / 按钮 / 状态（全页面扫描补充）
        Task: "任务",
        Tasks: "任务",
        "Discover and use thousands of machine learning models, including the most popular diffusion models and LLMs.":
          "发现并使用数千个机器学习模型，包括最流行的扩散模型和 LLM。",
        "Explore machine learning code authored by the Kaggle community.":
          "浏览 Kaggle 社区编写的机器学习代码。",
        "Explore models from organizations like Google Research, Deepmind, and more":
          "浏览来自 Google Research、Deepmind 等组织的模型",
        "Explore models shared by Kaggle community members including models finetuned for competitions using datasets.":
          "浏览 Kaggle 社区成员共享的模型，包括使用数据集为比赛微调的模型。",
        "For example, if you're working on a natural language processing task, explore text models":
          "例如，如果你正在处理自然语言处理任务，可浏览文本模型",
        "Learn how to work with pre-trained models with high-quality end-to-end examples.":
          "通过高质量端到端示例学习如何使用预训练模型。",
        "Model Finder": "模型查找器",
        "Models for Audio Data": "音频数据模型",
        "Models for Image Data": "图像数据模型",
        "Models for Text Data": "文本数据模型",
        "Models uploaded by the Kaggle community": "Kaggle 社区上传的模型",
        "What kind of problem are you trying to solve?": "你想解决什么类型的问题？",
        "Use models for classification, pitch detection, and automatic speech recognition, among other tasks.":
          "使用模型进行分类、音高检测和自动语音识别等任务。",
        "Use models for classification, segmentation, object detection, and pose detection, among other tasks.":
          "使用模型进行分类、分割、目标检测和姿态检测等任务。",
        "Use models for sentiment analysis, semantic textual similarity, and text to video retrieval, among other tasks.":
          "使用模型进行情感分析、语义文本相似度和文本到视频检索等任务。",
        "to share with the community and use the": "与社区分享并使用",
        "Usability Rating": "可用性评分",
        "Explore, analyze, and share quality data.": "探索、分析并分享优质数据。",
        "Recently Viewed Datasets": "最近浏览的数据集",
        "about data types, creating, and collaborating.": "关于数据类型、创建与协作。",
        "Pre-Trained Model": "预训练模型",
        Last: "最后一页",
        "Questions & Answers": "问答",
        People: "人员",
        Project: "项目",
        "topic Type": "主题类型",
        "viewed By You": "你查看过的",
        "write Up Type": "解析类型",
        "Entry Deadline": "提交截止",
        "Final Submission Deadline": "最终提交截止",
        "Team Merger Deadline": "组队合并截止",
        "Start Date": "开始日期",
        "Submission File": "提交文件",
        "Your Goal:": "你的目标：",
        "Please note:": "请注意：",
        Start: "开始",
        "Submissions are evaluated on": "提交将根据以下标准评估",
        "between the predicted probability and the observed target.": "在预测概率与观察目标之间",
        "in the test set, you must predict the probability for the target variable":
          "在测试集中，你必须预测目标变量的概率",
        "Playground Prediction Competition": "练习场预测比赛",
        "Synthetically-Generated Datasets": "合成生成的数据集",
        "Welcome to the 2024 Kaggle Playground Series!": "欢迎来到 2024 Kaggle 练习场系列！",
        "Apply for a Resource Grant": "申请资源资助",
        "Build a benchmark from your local dev environment": "从本地开发环境构建基准",
        "CLI command": "CLI 命令",
        "Community Benchmarks": "社区基准测试",
        Creators: "创建者",
        "Download our": "下载我们的",
        "Featured Benchmarks": "精选基准测试",
        Factuality: "事实性",
        Math: "数学",
        Reasoning: "推理",
        Multilinguality: "多语言",
        "Help us improve": "帮助我们改进",
        "Learn more about courses": "了解课程详情",
        "public notebooks": "公开笔记本",
        "[Private Datasource]": "[私有数据源]",
        "1st Place - Choice of Kaggle merchandise": "第 1 名 - 选择 Kaggle 周边",
        "2nd Place - Choice of Kaggle merchandise": "第 2 名 - 选择 Kaggle 周边",
        "3rd Place - Choice of Kaggle merchandise": "第 3 名 - 选择 Kaggle 周边",
        "Roc Auc Score": "ROC AUC 分数",
        "area under the ROC curve": "ROC 曲线下面积",
        Tags: "标签",
        ". The file should contain a header and have the following format:":
          "文件应包含表头并具有以下格式：",
        "Kaggle uses cookies from Google to deliver and enhance the quality of its services and to analyze traffic.":
          "Kaggle 使用来自 Google 的 Cookie 来交付和提升服务质量，并分析流量。",
        "on GitHub and let your AI agent guide you.": "在 GitHub 上并让你的 AI 智能体引导你",
        "showcases top AI models competing in popular games.": "展示参与热门游戏竞争的顶级 AI 模型",
        "Late Submission": "延迟提交",
        Prizes: "奖品",
        "Code Competition": "代码比赛",
        "Paper Track": "论文赛道",
        "About the Tabular Playground Series": "关于表格练习场系列",
        "Join the competition!": "加入比赛！",
        "Create a notebook": "创建笔记本",
        "New notebook": "新笔记本",
        "New Model": "新模型",
        "Download dataset as zip": "将数据集下载为 zip",
        "Export metadata as Croissant": "将元数据导出为 Croissant",
        "Make a model request": "提交模型请求",
        "View all community models": "查看全部社区模型",
        "View all organization models": "查看全部组织模型",
        "View less": "收起",
        "Recent Comments": "最新评论",
        Trending: "热门",
        "Trending Models": "热门模型",
        "Recently Viewed Models": "最近浏览的模型",
        "Your Activity": "你的动态",
        "Your Discussions": "你的讨论",
        "Not Viewed": "未查看",
        "Viewed By You": "你查看过",
        "Top Contributors": "顶尖贡献者",
        "Help us improve Kaggle": "帮助我们改进 Kaggle",
        "Take our Survey": "参与我们的调查",
        "Take Survey": "参与调查",
        "Tell us what you love, hate, and wish for": "告诉我们你喜欢、讨厌和期待什么",
        "Something missing?": "有遗漏吗？",
        "How do you use this dataset?": "你如何使用这个数据集？",
        "What have you used this dataset for?": "你把这个数据集用于什么？",
        "How would you describe this dataset?": "你会如何描述这个数据集？",
        "Data source:": "数据来源：",
        "See what others are saying about this dataset": "看看其他人对这个数据集的评价",
        "Suggest Edits": "建议编辑",
        "Request Access": "请求访问",
        "No data": "无数据",
        "No Thanks": "不用了，谢谢",
        Never: "从不",
        "Last month": "上个月",
        "in the last 30 days": "在过去 30 天",
        "The first stop for new Kagglers": "新 Kaggle 用户的第一站",
        "Learn how": "学习如何",
        "Learn Courses": "学习课程",
        "Take a course with Kaggle Notebooks": "使用 Kaggle Notebooks 学习课程",
        "Your first lines of code": "你的第一行代码",
        "Your first machine learning model": "你的第一个机器学习模型",

        // 比赛详情页 UI
        "What Data Will I Use in This Competition?": "我将在本次比赛中使用什么数据？",
        "What is a Getting Started competition?": "什么是入门比赛？",
        "Why did my team disappear from the leaderboard?": "为什么我的队伍从排行榜消失了？",
        "This competition runs indefinitely with a rolling leaderboard.":
          "本比赛无限期进行，排行榜滚动更新",
        "Submission File Format": "提交文件格式",
        "The file should have exactly 2 columns:": "文件应恰好包含 2 列：",
        "Read more": "阅读更多",
        "Check out the": "查看",
        "Once you're ready to make a submission and get on the leaderboard:":
          "准备好提交并登上排行榜后：",
        "See how your model ranks against other Kagglers on our leaderboard.":
          "看看你的模型在排行榜上相对其他 Kaggle 用户的排名",
        "Upload a CSV file in the submission file format. You're able to submit 10 submissions a day.":
          "以提交文件格式上传 CSV 文件，每天可提交 10 次",
        "Upload your prediction as a submission on Kaggle and receive an accuracy score.":
          "在 Kaggle 上传你的预测作为提交，获得准确率分数",

        // 数据集 / 模型详情栏目
        Classification: "分类",
        "Data Preprocessing": "数据预处理",
        "Handling missing values": "处理缺失值",
        "Removing invalid records": "移除无效记录",
        "Feature creation (Sales calculation)": "特征创建（销售额计算）",
        "Identifying trends and patterns": "识别趋势与模式",
        "Input:": "输入：",
        "Output:": "输出：",
        Name: "名称",
        Category: "类别",
        Status: "状态",
        Version: "版本",
        Versions: "版本",
        Size: "大小",
        Type: "类型",
        Language: "语言",
        License: "许可证",
        Owner: "拥有者",
        Publisher: "发布者",
        "Author Name": "作者名",
        "Citation Type": "引用类型",
        BibTeX: "BibTeX",
        APA: "APA",
        "DOI (Digital Object Identifier)": "DOI（数字对象标识符）",
        "Example Use": "示例用法",
        "Model Card": "模型卡",
        "Model Data": "模型数据",
        "Model Details": "模型详情",
        "Model Variations": "模型变体",
        "Model Information": "模型信息",
        "Model Page": "模型页面",
        "Implementation Information": "实现信息",
        "Intended Usage": "预期用途",
        "Usage and Limitations": "用途与限制",
        "Training Data": "训练数据",
        "Training Dataset": "训练数据集",
        "Ethics and Safety": "伦理与安全",
        "Ethical Considerations and Risks": "伦理考量与风险",
        "Misinformation and Misuse": "虚假信息与滥用",
        "Bias and Fairness": "偏见与公平",
        "Evaluation Approach": "评估方法",
        "Evaluation Results": "评估结果",
        "Resources and Technical Documentation": "资源与技术文档",
        "Research and Education": "研究与教育",
        "Transparency and Accountability:": "透明度与问责：",
        "To access": "要访问",
        "on Kaggle, you need to first request access.": "在 Kaggle 上，你需要先请求访问",
        "Model evaluation metrics and results.": "模型评估指标与结果",
        "Data used for model training and how the data was processed.":
          "用于模型训练的数据及其处理方式",
        "Details about the model internals.": "关于模型内部的细节",

        // 讨论页 UI
        Posted: "已发布",
        "Recent topics by": "最新主题作者",
        "Online Communities": "在线社区",
        "Technical advice from other data scientists": "来自其他数据科学家的技术建议",
        "Celebrate success, share achievements!": "庆祝成功，分享成就！",
        "Q&A": "问答",
        "Product Announcements": "产品公告",
        "Product Feedback": "产品反馈",
        "New product features & updates from the Kaggle Team": "来自 Kaggle 团队的新功能与更新",
        "New to Kaggle API? Here's how to": "Kaggle API 新手？这里教你如何",
        "New to Kaggle CLI? Here's how to": "Kaggle CLI 新手？这里教你如何",
        // 侧边栏 / 账户 / placeholder（补充）
        Code: "代码",
        "Educator Resources": "教育资源",
        Privacy: "隐私",
        "Your Groups": "你的群组",
        "Your API tokens": "你的 API 令牌",
        "Sign Out": "退出登录",
        "AI quota applies to Kaggle Benchmarks": "AI 配额适用于 Kaggle 基准测试",
        GPU: "GPU",
        TPU: "TPU",
        AI: "AI",
        "Search benchmarks": "搜索基准测试",
        "Discover open, rigorous benchmarks and leaderboards from top AI labs, researchers and the Kaggle community in one place. View":
          "在一个地方发现来自顶级 AI 实验室、研究者和 Kaggle 社区的开放、严格的基准测试与排行榜。查看",
        // 通用按钮 & 状态
        "See All": "查看全部",
        "View all": "查看全部",
        "Learn more": "了解更多",
        "OK, Got it.": "好的，知道了",
        add: "添加",
        close: "关闭",
        open: "打开",
        settings: "设置",
        account: "账户",
        notifications: "通知",
        "Your notebook finished": "你的笔记本已完成",
        TASK: "任务",
        LANGUAGE: "语言",
        OTHER: "其他",
        "Gemma on Kaggle": "在 Kaggle 上的 Gemma",
        "Gemma on Vertex Model Garden": "Vertex Model Garden 上的 Gemma",
        forums: "论坛",
        "PUBLISHED ON": "发布于",
        "posted a dataset": "发布了一个数据集",
        "Your notifications": "你的通知",
        Settings: "设置",
        "Go beyond vibe checks. See responses to your prompt from two frontier models, then turn it into a repeatable Benchmark in":
          "超越直觉检查。查看两个前沿模型对你的提示词的响应，然后将其转化为可重复的基准测试，在",
        "The newsfeed is now in an experimental state! Now you will see new content from only users you follow, and announcements from Kaggle.":
          "新闻源现处于实验状态！现在你将只看到你关注用户的新内容以及 Kaggle 的公告。",
        "AI quota applies to": "AI 配额适用于",
        "total created": "总创建数",
        PROMPT: "提示词",
        "total joined": "总加入数",
        "total posted": "总发布数",
        "total completed": "总完成数",
        "Kaggle's ecosystem": "Kaggle 生态系统",
        Exited: "已退出",
        "For each": "对于每个",
        "Playground Series - Season 4, Episode 1": "练习场系列 - 第 4 季，第 1 集",
        "Same as the Final Submission Deadline": "与最终提交截止相同",
        "- Same as the Final Submission Deadline": "- 与最终提交截止相同",
        Generate: "生成",
        Use: "使用",
        Software: "软件",
        Hardware: "硬件",
        Average: "平均值",
        Editor: "编辑",
        Admin: "管理员",
        Owner: "所有者",
        Citations: "引用",
        Sources: "来源",
        Summary: "摘要",
        Views: "浏览量",
        "Select all": "全选",
        "Related Notebooks": "相关笔记本",
        "Load via": "通过以下方式加载",
        "Tools used:": "使用的工具：",
        "Expected Update Frequency": "预期更新频率",
        "Temporal Coverage Start Date": "时间覆盖开始日期",
        "Temporal Coverage End Date": "时间覆盖结束日期",
        "Geospatial Coverage": "地理空间覆盖",
        "Collection Methodology": "收集方法",
        "High-quality notebooks": "高质量笔记本",
        "downloads per view": "每次浏览的下载量",
        "Text Generation": "文本生成",
        "Text-To-Text Generation": "文本到文本生成",
        "Inputs and outputs": "输入与输出",
        "Content Creation and Communication": "内容创作与沟通",
        "Open in Vertex AI": "在 Vertex AI 中打开",
        "Responsible Generative AI Toolkit": "负责任生成式 AI 工具包",
        "Factual Accuracy": "事实准确性",
        "Gemma Model Card": "Gemma 模型卡",
        "on Kaggle": "在 Kaggle 上",
        "On Kaggle": "在 Kaggle 上",
        "Discuss the Kaggle platform & machine learning topics – this includes sharing feedback, asking questions, and more.":
          "讨论 Kaggle 平台与机器学习主题——包括分享反馈、提问等",

        // ===== /settings 账户设置页 =====
        "API Tokens": "API 令牌",
        Account: "账户",
        "Active logins": "活跃登录",
        "Automatic Upvote when forking a Notebook": "复刻笔记本时自动点赞",
        "Change email": "更改邮箱",
        "Daily AI Models": "每日 AI 模型",
        "Delete Kaggle account": "删除 Kaggle 账户",
        "Delete account": "删除账户",
        "Google email": "Google 邮箱",
        "Identity verification": "身份验证",
        "Kaggle GPU": "Kaggle GPU",
        "Kaggle TPU": "Kaggle TPU",
        "Learn More": "了解更多",
        "Learn more about progression": "了解更多关于等级提升",
        "Light theme": "浅色主题",
        "Monthly AI Models": "每月 AI 模型",
        Notifications: "通知",
        "Open Upload Notebook": "打开上传笔记本",
        "Permanently delete your Kaggle account": "永久删除你的 Kaggle 账户",
        "Phone verification": "手机验证",
        "Private Datasets": "私有数据集",
        "Private Models": "私有模型",
        Quotas: "配额",
        "Remove data from Persona": "从 Persona 中移除数据",
        Theme: "主题",
        Verified: "已验证",
        "Your account number": "你的账户编号",
        "Your email address": "你的邮箱地址",
        "Your linked accounts": "你的关联账户",
        "Your username": "你的用户名",
        "visit the Google Cloud Platform page": "访问 Google Cloud Platform 页面",

        // ===== /settings/api API 设置页 =====
        "API tokens are supported by the": "API 令牌受",
        "Create Legacy API Key": "创建旧版 API 密钥",
        "Creation Time": "创建时间",
        "Expire All Tokens": "使所有令牌过期",
        "Expire Legacy API Key": "使旧版 API 密钥过期",
        "Generate New Token": "生成新令牌",
        "Kaggle SDK": "Kaggle SDK",
        "Last Use Time": "最后使用时间",
        "Legacy API Credentials": "旧版 API 凭据",
        "Refresh token": "刷新令牌",
        "Requested By": "请求者",
        "Token Name": "令牌名称",
        "kaggle CLI": "kaggle CLI",

        // ===== /settings/notifications 通知设置页 =====
        "@mentions by Kaggle users you don't follow": "来自你未关注 Kaggle 用户的 @提及",
        "@mentions by Kaggle users you follow": "来自你关注 Kaggle 用户的 @提及",
        "Alerts About Your Work": "关于你作品的提醒",
        "Allow news and tips emails": "允许新闻和提示邮件",
        "Allow site and email notifications": "允许站点和邮件通知",
        "Benchmarks you follow": "你关注的基准测试",
        "Comments and Topics": "评论和主题",
        "Comments on topics you've commented on": "你评论过的主题的新评论",
        "Competition teams you join": "你加入的比赛队伍",
        "Competitions you join": "你加入的比赛",
        "Content you follow": "你关注的内容",
        "Datasets you own": "你拥有的数据集",
        "Direct Messages from Kaggle users": "来自 Kaggle 用户的私信",
        "Discussions with Kaggle users": "与 Kaggle 用户的讨论",
        Email: "邮件",
        "Email, Site": "邮件，站点",
        "Mentions of you by Kaggle users": "Kaggle 用户对你的提及",
        "New Follower": "新关注者",
        "New model suggestions for your benchmarks": "为你基准测试的新模型建议",
        "New replies in a topic I'm following": "我关注主题的新回复",
        "New topics in a forum I'm following": "我关注论坛的新主题",
        "Notebooks you own": "你拥有的笔记本",
        "Notifications when someone starts following you": "有人开始关注你时通知",
        "Organizations you own": "你拥有的组织",
        "Resources shared with you": "与你共享的资源",
        "Status Alerts": "状态提醒",
        "Suggestions you own": "你拥有的建议",
        "Upvotes on one of my topics": "我某个主题的赞同",
        "Your Kaggle Achievements": "你的 Kaggle 成就",
        "Your email": "你的邮箱",

        // ===== 其他页面残留 UI =====
        Benchmark: "基准测试",
        "Fine-Tunable": "可微调",
        Team: "团队",
        Variation: "变体",
        "foundation models": "基础模型",
        "internal policies": "内部政策",
        "our policies": "我们的政策",
        "partial score": "部分得分",
        "· Published On": "· 发布于",
        Apply: "申请",
        "Expected update frequency": "预期更新频率",
        "You May Also Like": "你可能还喜欢",
        "set up your API keys": "设置你的 API 密钥",
        "· Updated": "· 已更新",
        "Best single-model score": "最佳单模型得分",
        "Kaggle’s ecosystem": "Kaggle 生态系统",

        // ===== tooltip / title 属性 =====
        "Clear prompt": "清除提示词",
        Collapse: "折叠",
        "Collapse AI Benchmark Sandbox": "折叠 AI 基准测试沙盒",
        "Collapse Edited": "折叠已编辑",
        "Collapse Viewed": "折叠已查看",
        "Competition Options": "比赛选项",
        "Data Hub": "数据中枢",
        Expand: "展开",
        "Game Arena": "游戏基准测试",
        "Navigation menu": "导航菜单",
        "Your Work": "你的作品",

        // ===== /settings/notifications 通知页 & 设置页描述文本 =====
        "No Active Events": "无进行中的事件",
        "Keep track of competition submissions, benchmark runs, dataset uploads, scheduled notebooks, and running notebooks here.":
          "在这里跟踪比赛提交、基准测试运行、数据集上传、计划笔记本和正在运行的笔记本。",
        "New Benchmark Task": "新基准测试任务",
        "Control over your Kaggle account and all communications": "控制你的 Kaggle 账户和所有通信",
        "Allows creating multiple tokens and managing them individually. Creating a new token doesn't expire any existing tokens or legacy API credentials (see section below).":
          "允许创建多个令牌并单独管理。创建新令牌不会使任何现有令牌或旧版 API 凭据过期（见下文）。",

        // ===== /settings/api API 页描述文本（Playwright 实测残留）=====
        "Expires any existing legacy keys and downloads a kaggle.json file with your new credentials. This does not expire any existing API tokens (see above).":
          "使所有现有旧版密钥过期，并下载一个包含你新凭据的 kaggle.json 文件。这不会使任何现有 API 令牌过期（见上文）。",
        "does not expire any existing API tokens (see above).":
          "不会使任何现有 API 令牌过期（见上文）。",
        "We recommend using API tokens (see section above) rather than legacy API credentials":
          "我们建议使用 API 令牌（见上文）而不是旧版 API 凭据",

        // ===== 头像下拉菜单：配额显示片段（Playwright 实测被拆分的节点）=====
        "Daily:": "每日：",
        "Monthly:": "每月：",
        "New Badge Received": "收到新徽章",

        // ===== 模型详情页 / 数据集详情页 GUI 描述（Playwright 实测残留）=====
        "Terms of Use": "使用条款",
        "Well-documented": "文档完善",
        "Well-maintained": "维护良好",
        "Risks identified and mitigations:": "已识别的风险与缓解措施：",
        "The project focuses on:": "项目聚焦于：",
        "This final dataset is ready for:": "此最终数据集适用于：",

        // ===== 拆分节点词条：React 把短语拆成多个文本节点（Playwright 实测）=====
        days: "天",
        to: "至",

        // ===== /settings 身份验证 / 主题 / 成就公开显示 描述文本 =====
        "You've verified your identity using Persona, and can join competitions that require identity verification. If you remove this data from Persona, you'll need to verify again to join those competitions.":
          "你已使用 Persona 验证身份，可以参加需要身份验证的比赛。如果从 Persona 中移除这些数据，你需要重新验证才能参加这些比赛。",
        "Choose your Kaggle UI theme below.": "在下方选择你的 Kaggle UI 主题。",
        "We recognize user achievements through the systems of Tiers, Medals, and Rankings. If you prefer not to have these displayed publicly on your profile and elsewhere, you can opt out.":
          "我们通过等级、奖牌和排名系统认可用户成就。如果你不想在个人资料及其他地方公开显示这些，可以选择退出。",

        // ===== /settings/notifications 通知偏好描述文本 =====
        "Updates from Kaggle like new competitions, courses and features":
          "来自 Kaggle 的更新，如新比赛、课程和功能",
        "Updates on your work or things you follow": "关于你作品或你关注内容的更新",

        // ===== 排行榜页描述文本 =====
        "This live leaderboard shows the absolute best data scientists on Kaggle. Each category on Kaggle has its own leaderboard and point system. A Kaggler must be an Expert tier or higher to be ranked for that category":
          "这个实时排行榜展示 Kaggle 上最顶尖的数据科学家。Kaggle 的每个类别都有自己的排行榜和积分系统。Kaggler 必须达到专家或更高等级才能在该类别中排名。",

        // ===== /settings 账户页：成就公开显示 / 关联账户描述（Playwright 实测残留）=====
        "Display your Kaggle Tier, Medals and Ranking publicly":
          "公开显示你的 Kaggle 等级、奖牌和排名",
        "Linked accounts allow you to access Google Cloud and GitHub services in Notebooks.":
          "关联账户允许你在笔记本中访问 Google Cloud 和 GitHub 服务。",
        "You can link your GitHub account from the Kaggle notebook editor. Click on File":
          "你可以从 Kaggle 笔记本编辑器关联你的 GitHub 账户。点击文件",
        'GitHub. Then, you can check the "Include Private Repositories" checkbox to link your GitHub account.':
          'GitHub。然后，勾选"包含私有仓库"复选框以关联你的 GitHub 账户。',
        "If you do not have Google Cloud services enabled for your Google account, please":
          "如果你的 Google 账户未启用 Google Cloud 服务，请",
        "to get help setting it up.": "以获取设置帮助。",
        "Google Cloud Services under the top menu. Then, follow the instructions in the modal to link your Google Cloud account to Kaggle.":
          "顶部菜单下的 Google Cloud 服务。然后，按照弹窗中的说明将你的 Google Cloud 账户关联到 Kaggle。",
        "To get started with Google Cloud Services, open a Kaggle notebook in the editor and click on Add-ons":
          "要开始使用 Google Cloud 服务，请在编辑器中打开 Kaggle 笔记本并点击附加组件",

        // ===== /settings 账户页：笔记本编辑偏好描述 =====
        "Upvote a Notebook when you copy and edit": "复制和编辑时赞同笔记本",
        "See upvote reminders when you copy and edit a Notebook": "复制和编辑笔记本时显示赞同提醒",
        "When you copy and edit someone else's Notebook, if you haven't already upvoted the Notebook, it will be upvoted automatically. When an upvote is given this way, we will remind you the first time you edit your copied version of the Notebook.":
          "当你复制和编辑他人的笔记本时，如果你尚未赞同该笔记本，它会自动被赞同。当以这种方式给出赞同后，我们会在你第一次编辑副本时提醒你。",

        // ===== /settings/api API 页：令牌推荐 / 版本描述 =====
        "API Tokens (Recommended)": "API 令牌（推荐）",
        "(>= 1.8.0) or": "（>= 1.8.0）或",
        "file with your new credentials. This": "包含你新凭据的文件。这",

        // ===== /settings/notifications 通知页：剩余开关描述 =====
        "Allow Kaggle users to email me via profile link":
          "允许 Kaggle 用户通过个人资料链接给我发邮件",
        "Notifications when someone invites you to join a group": "有人邀请你加入群组时通知",
        "Notifications when you receive a medal, receive a badge or are promoted on Kaggle's progression system.":
          "当你获得奖牌、徽章或在 Kaggle 的晋级系统中晋升时通知。",

        // ===== /leaderboard 排行榜页：404 提示（Playwright 实测残留）=====
        "We can't find that page.": "我们找不到该页面。",
        "You can search Kaggle above or": "你可以搜索上方的 Kaggle 或",
        "visit our homepage": "访问我们的首页",

        // ===== 全站扫描：数据集建议 / API 提示 / 课程描述 / 比赛横幅 / 用户主页（Playwright 实测残留）=====
        "Suggestions (0)": "建议（0）",
        "set up your API keys.": "设置你的 API 密钥。",
        "We pare down complex topics to their key practical components, so you gain usable skills in a few hours (instead of weeks or months).":
          "我们将复杂主题精简为关键实用组件，让你在几小时（而非数周或数月）内掌握可用技能。",
        "The world's most important AI problems, open to anyone. Compete alongside millions of builders and researchers to advance the state of the art. Find help in the":
          "世界上最重要的 AI 问题，向所有人开放。与数百万建设者和研究者一起竞赛，推动技术前沿。在以下位置寻找帮助",
        "· last seen": "· 最后在线",
        "8.00 or higher": "8.00 或更高",
        "9.00 or higher": "9.00 或更高",
        "Scientific and scholarly challenges": "科学与学术挑战",

        // ===== 侧边栏/导航：menu 标签（Playwright 实测残留）=====
        menu: "菜单",

        // ===== 竞技场 /game-arena 页 GUI 描述（Playwright 实测残留）=====
        "Analyze in Full View": "全视图分析",
        "Last updated": "最后更新",
        "Read Our Blog": "阅读我们的博客",
        "YouTube Playlist": "YouTube 播放列表",
        "added to Game Arena": "已添加到游戏竞技场",
        "Models ranked according to performance metrics like Elo.": "模型按 Elo 等性能指标排名。",
        "Measuring the frontier of model capabilities through dynamic game environments.":
          "通过动态游戏环境衡量模型能力的边界。",
        "The UI that displays model gameplay adapted to each specific game.":
          "显示每个特定游戏模型对局的 UI。",
        "The specific game objective, rules, and state management for models and agents to interact with.":
          "供模型和智能体交互的特定游戏目标、规则和状态管理。",
        "Defines the information a model receives as input and how its outputs are handled, e.g., what does the model “see” and how are its decisions constrained?":
          "定义模型接收的输入信息及其输出的处理方式，例如模型“看到”什么以及其决策如何被约束？",
        "Kaggle Game Arena benchmark designed to evaluate LLMs’ communication, collaboration, and persuasion-based skills":
          "Kaggle 游戏竞技场基准，旨在评估 LLM 的沟通、协作和说服技能",
        "Kaggle Game Arena benchmark designed to evaluate LLMs’ probabilistic reasoning with imperfect information":
          "Kaggle 游戏竞技场基准，旨在评估 LLM 在不完美信息下的概率推理能力",
        "Kaggle Game Arena benchmark designed to evaluate and compare the strategic reasoning of today’s LLMs":
          "Kaggle 游戏竞技场基准，旨在评估和比较当今 LLM 的策略推理能力",

        // ===== 学习中心 /learn 页 GUI 描述（Playwright 实测残留）=====
        "A comprehensive deep dive into Kaggle Benchmarks.": "深入了解 Kaggle 基准测试。",
        "A self-paced guide to agent foundations, architecture, and development with Google.":
          "与 Google 合作的智能体基础、架构和开发自学指南。",
        "A self-paced guide to building and deploying AI agents in partnership with Google.":
          "与 Google 合作构建和部署 AI 智能体的自学指南。",
        "A self-paced guide to the fundamentals of Generative AI in partnership with Google.":
          "与 Google 合作学习生成式 AI 基础的自学指南。",
        "Better features make better models. Discover how to get the most out of your data.":
          "更好的特征造就更好的模型。了解如何充分利用你的数据。",
        "Explore these curated collections of high-quality learning resources authored by the Kaggle community.":
          "探索由 Kaggle 社区创作的精选高质量学习资源合集。",

        // ===== 等级进度 /progression 页 GUI 描述（Playwright 实测残留）=====
        "Badges. Keep going!": "徽章。继续加油！",
        "Explore all Badges": "探索所有徽章",
        "Learn how to earn": "了解如何获得",
        "Medals to expert": "通往专家的奖牌",
        "On path to Expert": "通往专家之路",
        "Tracking Your Progress on Kaggle": "跟踪你在 Kaggle 上的进度",
        "You've achieved these": "你已获得这些",
        "bronze or above": "铜级或以上",
        "medals →": "奖牌 →",
        "The Progression system on Kaggle offers ways to track your progress and stay motivated no matter what your goals are. You can also explore the progress of other Kagglers and find inspiration for your next steps.":
          "Kaggle 的等级系统提供跟踪进度和保持动力的方式，无论你的目标是什么。你也可以查看其他 Kagglers 的进度，为你的下一步寻找灵感。",

        // ===== 我的作品 /work 页 GUI 描述（Playwright 实测残留）=====
        "0 selected": "已选择 0 项",
        "private view": "私有视图",
        "No results found": "未找到结果",
        "We couldn't find any relevant content on Kaggle.": "我们在 Kaggle 上找不到任何相关内容。",
        "Latest Launch Date": "最新发布日期",
        "Profile visibility": "个人资料可见性",
        "Post type": "帖子类型",
        "Search Your Work": "搜索你的作品",
        // ===== /competitions 输入框提示（Playwright 实测残留）=====
        "Search competitions": "搜索比赛",
        "Filter is added": "已添加筛选",
        "Scroll right": "向右滚动",
        "Train bots to navigate environments": "训练机器人导航环境",
        documentation: "文档",
        "Introducing Community Hackathons": "介绍社区黑客松",
        "Competition Options": "比赛选项",
        Kudos: "赞赏",
        // ===== /community-guidelines 页 GUI 词条（Playwright 实测标题/按钮/链接）=====
        "Kaggle Community Guidelines": "Kaggle 社区指南",
        "General Guidelines": "一般指南",
        "Unacceptable Conduct": "不可接受的行为",
        "Enforcement and Reporting": "执行与举报",
        Recommendations: "建议",
        "Self Promotion": "自我推广",
        "Synthetic Dataset Etiquette": "合成数据集礼仪",
        "Discussion Posts": "讨论帖",
        "Competition Solution Writeups or Guides": "比赛解决方案解析或指南",
        "Models, Datasets and Notebooks": "模型、数据集和笔记本",
        "AI-generated content": "AI 生成内容",
        Ban: "封禁",
        Suspension: "停用",
        Warning: "警告",
        "Previous Version": "上一版本",
        "contact page": "联系页面",
        "report it": "举报它",
        "reporting inappropriate content": "举报不当内容",
        "Learn more about the European Union’s DSA": "了解更多关于欧盟 DSA",
        // ===== /community-guidelines 正文条文（Playwright 实测残留）=====
        // 一般准则
        "Be patient. Be friendly.": "保持耐心，友善待人。",
        "Bigotry is not allowed.": "不允许偏执行为。",
        "Harassment and threats are unacceptable.": "骚扰和威胁是不可接受的。",
        "Discuss and respect ideas. Don’t make it personal.": "讨论并尊重观点，不要针对个人。",
        "Keep it professional.": "保持专业。",
        "Don’t try to manipulate the progression system.": "不要试图操纵等级系统。",
        // 发帖准则
        "Aligns with the purpose of the forum you are posting in": "符合你发帖所在论坛的目的",
        "Is not plagiarized and includes citations to any references used":
          "不是抄袭的，并包含对所使用参考的引用",
        "Is written and assembled by you": "由你编写和整理",
        "Is on-topic and offers genuine value to other Kagglers (i.e. spam of any kind is not allowed)":
          "主题相关并对其他 Kaggle 用户有真正的价值（即不允许任何形式的垃圾信息）",
        "Is not highly similar to an existing post": "与现有帖子不高度相似",
        "Guidelines for on-topic and relevant content": "关于主题相关内容的准则",
        "It is appropriate to share lists, articles, how-tos, industry advice, etc. in the forums, so long as your post:":
          "在论坛中分享列表、文章、操作指南、行业建议等是合适的，只要你的帖子：",
        "In any other way violate the Community Guidelines": "以任何其他方式违反社区准则",
        // 自我推广
        "Creating a public portfolio of one’s own work": "创建自己作品的公开作品集",
        "Publishing assets associated with a research publication": "发布与研究出版物相关的资产",
        "Serving as educational content for data science, AI, and ML learners":
          "作为数据科学、AI 和 ML 学习者的教育内容",
        "Sharing new and innovative works for the community to explore and use":
          "分享新颖创新的作品供社区探索和使用",
        "Spelling and grammar checks and/or edits": "拼写和语法检查及/或编辑",
        "Translating original content to another language": "将原始内容翻译成另一种语言",
        "Posts in the Accomplishments forums": "成就论坛中的帖子",
        "There are a few exceptions where linking to your own content is allowed:":
          "有少数例外允许链接到自己的内容：",
        // 讨论帖 / 模型数据集笔记本
        "Attaching unused and/or unrelated datasets or models to your notebook is not allowed.":
          "不允许在笔记本中附加未使用和/或不相关的数据集或模型。",
        "Contain spam of any kind": "包含任何形式的垃圾信息",
        "Misrepresent or violate the license or other terms of use of their source":
          "歪曲或违反其来源的许可或其他使用条款",
        "Models, datasets, and notebooks shared on Kaggle should not:":
          "在 Kaggle 上共享的模型、数据集和笔记本不应该：",
        "If a model, dataset, or notebook doesn’t meet at least one of these criteria, it may not be on-topic.":
          "如果模型、数据集或笔记本不满足这些标准中的至少一项，就可能不相关。",
        "Be plagiarized": "被抄袭",
        // 执行与举报
        "Each user may submit one report per issue. Duplicate or repeat reports will be rejected.":
          "每个问题每位用户可提交一份举报。重复举报将被拒绝。",
        "If you find content that you think violates applicable local law,":
          "如果你发现你认为违反适用当地法律的内容，",
        "Remove or limit the visibility of the material": "删除或限制该材料的可见性",
        "Report illegal materials to appropriate law enforcement authorities":
          "向相应的执法机构举报非法材料",
        "Temporarily or permanently suspend your access to Kaggle.com":
          "暂时或永久暂停你对 Kaggle.com 的访问",
        "Have a question? Reach out to Kaggle through the": "有疑问？通过以下方式联系 Kaggle",
        "These guidelines apply to all user communication on": "这些准则适用于所有用户的沟通，",
        // 建议
        "We display dataset and model recommendations to help you find quality resources for your next real-world ML project. Kaggle selects these recommendations based":
          "我们展示数据集和模型推荐，帮助您为下一个真实世界的 ML 项目找到优质资源。Kaggle 根据以下条件选择这些推荐",
        "Recommendations are built on the simple principle of reflecting community interest in a particular dataset or model. In general, we analyze in a certain moment":
          "推荐建立在反映社区对特定数据集或模型兴趣的简单原则之上。一般来说，我们在某个时刻分析",
        // 其他
        "Discord community": "Discord 社区",
        "Updated March 4, 2026 |": "更新于 2026 年 3 月 4 日 |",
        "Instead of ...": "而不是 ...",
        "Try ...": "尝试 ...",
        "Follows the AI-generated content guidelines below:": "遵循下面的 AI 生成内容指南：",
        "Building solutions to Competitions using libraries and tools designed for modeling, data processing, and coding tasks respectively":
          "分别使用建模、数据处理和编码任务设计的库和工具构建比赛解决方案",
        // ===== /community-guidelines 长段落正文（Playwright 实测完整文本节点）=====
        // 引言
        "Kaggle’s community is made up of data scientists and machine learners from all over the world with a variety of skills and backgrounds. We strongly believe that our community and the future of the field are brighter when we embrace differences.":
          "Kaggle 社区由来自世界各地的数据科学家和机器学习者组成，拥有各种技能和背景。我们坚信，拥抱差异能让我们的社区和领域拥有更光明的未来。",
        "To help ensure that anyone in the world who loves working with data feels equally welcome to participate, we have created the community guidelines below. Our expectation is that all members of the Kaggle community will uphold these guidelines and contribute to their enforcement by":
          "为确保世界上任何热爱处理数据的人都能同样受欢迎地参与，我们制定了以下社区准则。我们期望所有 Kaggle 社区成员都遵守这些准则，并协助执行",
        ", including Discussions, Notebooks, Datasets, etc. whether private or public.":
          "，包括讨论、笔记本、数据集等，无论私有还是公开。",
        // 一般准则
        "Nuance is easily lost when communicating online especially when many people are not using their first language. Instead of making assumptions, stay calm and ask clarifying questions. If you feel you can’t be patient or friendly, take a step back and respond later.":
          "在线交流时细微差别很容易丢失，尤其是当许多人不用母语时。与其妄下结论，不如保持冷静并提出澄清性问题。如果你感到无法保持耐心或友善，先退一步，稍后再回应。",
        "We’re all here to learn and share ideas. When you have critical feedback, focus on the ideas that others are sharing, not the person.":
          "我们相聚于此，是为了学习和分享想法。当你提出批评性反馈时，请关注他人分享的想法，而非针对个人。",
        "Low-level harassment is still harassment. Even minor or subtle put downs set a negative tone in our community that will alienate others.":
          "低级别的骚扰也是骚扰。即使是轻微或隐晦的贬低，也会在我们的社区中营造负面氛围，使他人疏远。",
        "We strive to be a community that welcomes and supports people of all backgrounds and identities. This includes, but is not limited to, members of any race, ethnicity, culture, national origin, color, immigration status, social and economic class, educational level, sex, sexual orientation, gender identity and expression, age, size, family status, political belief, religion, and mental and physical ability.":
          "我们致力于成为一个欢迎并支持所有背景和身份人士的社区。这包括但不限于任何种族、族裔、文化、国籍、肤色、移民身份、社会经济阶层、教育水平、性别、性取向、性别认同与表达、年龄、体型、家庭状况、政治信仰、宗教以及身心能力。",
        "Kaggle is a professional community of data scientists and machine learners; NSFW and other inappropriate content does not have a home here and will be removed. This includes spam and deceptive content or practices, misinformation, sensitive and/or sexually explicit content, violent or dangerous content or practices, and content that violates the intellectual property rights of Kaggle or others.":
          "Kaggle 是数据科学家和机器学习者的专业社区；NSFW 及其他不当内容在此没有立足之地，将被移除。这包括垃圾信息和欺骗性内容或行为、虚假信息、敏感和/或色情内容、暴力或危险内容或行为，以及侵犯 Kaggle 或他人知识产权的行为。",
        "Progression manipulation includes any behaviors that intend to game Kaggle’s reputation system. They harm the fairness and quality of the community and are forbidden on our platform. Off-topic self promotion, upvote collusion, plagiarism, and cheating are some (but not all) examples of progression manipulation.":
          "等级操纵包括任何意图操纵 Kaggle 声誉系统的行为。它们损害社区的公平性和质量，在我们的平台上是被禁止的。与主题无关的自我推广、投票串通、抄袭和作弊是等级操纵的一些（但并非全部）例子。",
        // 自我推广
        "Self promotion on Kaggle refers to linking to your own work (profile, notebooks, datasets, models, etc.) as well as asking users to visit or upvote your work. Self promotion is considered a type of spam and is generally not allowed on Kaggle. Sharing self-promoting posts in forums or in comments may result in the removal of that content and a warning may be issued to the author.":
          "Kaggle 上的自我推广指链接到自己的作品（个人资料、笔记本、数据集、模型等）以及请用户访问或投票你的作品。自我推广被视为一种垃圾信息，通常不允许在 Kaggle 上进行。在论坛或评论中分享自我推广帖可能导致该内容被移除，并可能对作者发出警告。",
        "Places where the content is clearly on-topic (examples include: a direct response to a user asking a question that your notebook solves, a product feedback post about an issue, etc.)":
          "内容明确相关的地方（示例包括：直接回应用户提出你笔记本能解决的问题、关于某个问题的产品反馈帖等）",
        "Requesting upvotes or suggesting that other users should view or “check out” your work when posted as a comment or off-topic post is not allowed. Comments or posts of this nature may be removed and a warning may be issued to the author.":
          "以评论或与主题无关的帖子形式请求投票或建议其他用户查看或“看看”你的作品是不允许的。此类评论或帖子可能被移除，并可能对作者发出警告。",
        // 讨论帖 / AI 内容
        "Does not include job inquiries or resumes (if you’re looking for a data science job, we recommend joining our official":
          "不包括求职询问或简历（如果你在找数据科学工作，我们建议加入我们的官方",
        ", which features two channels dedicated to job leads)":
          "，其中有两个专门用于求职线索的频道）",
        "The discussion forums are primarily a place for our community to connect, learn from each other, and get answers to specific questions. When AI tools are used to create content that is incorrect, off topic or spammy, it harms our community and makes our discussion forums a less useful place for everyone. In order to preserve the purpose of our community, we must insist that generative models and other AI tools only be used for discussion posts and comments in the following capacities:":
          "讨论论坛主要是我们社区联系、相互学习并获得具体问题解答的地方。当 AI 工具被用于创建不正确、离题或垃圾信息内容时，会损害我们的社区，使我们的讨论论坛对每个人都不再那么有用。为了维护我们社区的目的，我们必须坚持生成式模型和其他 AI 工具仅用于以下用途的讨论帖和评论：",
        // 模型 / 数据集 / 笔记本
        "Kaggle provides a platform for the community to do and share work related to data science, AI, and machine learning. Models, datasets, and notebooks publicly shared on Kaggle should be primarily useful in this context for:":
          "Kaggle 为社区提供了一个从事和分享数据科学、AI 和机器学习相关工作的平台。在 Kaggle 上公开共享的模型、数据集和笔记本应主要对以下方面有用：",
        "Transparency is essential when sharing artificially generated data. When uploading partially or fully synthetic data to Kaggle, users should apply the “Synthetic” tag. Failure to tag synthetic datasets may result in content removal and a formal warning may be issued to the author.":
          "分享人工生成数据时透明至关重要。向 Kaggle 上传部分或全合成数据时，用户应应用“合成”标签。未对合成数据集打标签可能导致内容被移除，并可能对作者发出正式警告。",
        "Unless they contain significant additions of your own work, notebooks that have been forked or copied from another user should not be shared publicly, as this constitutes plagiarism. Any plagiarized notebooks should be reported.":
          "除非包含你自己作品的重大补充，否则从其他用户分叉或复制的笔记本不应公开共享，因为这会构成抄袭。任何抄袭的笔记本都应被举报。",
        "Users who perform unsolicited additions of collaborators to notebooks, datasets, or models may be issued a warning and the content may be removed. If you wish to add another user as a collaborator on your notebook, dataset, or model please only do so with their permission.":
          "未经请求向笔记本、数据集或模型添加协作者的用户可能被发出警告，内容可能被移除。如果你想在笔记本、数据集或模型上添加其他用户为协作者，请仅在其许可下进行。",
        // 执行与举报
        "These Community Guidelines describe our policies around acceptable use of Kaggle, and outline what type of content isn’t allowed on kaggle.com. The Guidelines are designed to ensure a safe and positive experience for our users, and abide by applicable laws.This section provides additional information on how we identify problematic content and enforce these guidelines.":
          "这些社区准则描述了我们对 Kaggle 可接受使用的政策，并概述了 kaggle.com 上不允许的内容类型。这些准则旨在确保我们用户安全积极的体验，并遵守适用法律。本节提供有关我们如何识别问题内容并执行这些准则的更多信息。",
        "We use a combination of people and machine learning to detect and review problematic content. The Kaggle community also plays an important role in reporting content they think is inappropriate.":
          "我们结合人力和机器学习来检测和审查问题内容。Kaggle 社区在举报他们认为不当的内容方面也发挥着重要作用。",
        "If you see something that you feel violates these guidelines please bring it to our attention using the report option on comment and discussion topics, user profiles, datasets, models or notebooks.":
          "如果你看到认为违反这些准则的内容，请通过评论和讨论主题、用户资料、数据集、模型或笔记本上的举报选项让我们注意。",
        "We consider various information when determining whether content violates our Community Guidelines, such as the content itself, information about the author (including past history of policy violations), and other information provided through reporting mechanisms. Machine learning systems also help us identify and remove spam automatically.":
          "在确定内容是否违反我们的社区准则时，我们会考虑各种信息，例如内容本身、作者信息（包括过去的违规历史）以及通过举报机制提供的其他信息。机器学习系统也帮助我们自动识别和移除垃圾信息。",
        "We take action on content that violates our policies and is harmful to the Kaggle community. If your account or content are found to be in violation, we may:":
          "我们对违反政策且对 Kaggle 社区有害的内容采取行动。如果发现你的账户或内容违规，我们可能会：",
        "If content is removed or restricted from Kaggle, it is removed or restricted globally by default. Egregious violations of our policies may result in more significant enforcement repercussions, including but not limited to an immediate ban and escalation to law enforcement authorities.":
          "如果内容从 Kaggle 被移除或限制，默认情况下会在全球范围内移除或限制。严重违反我们的政策可能导致更重大的执行后果，包括但不限于立即封禁和升级至执法机构。",
        "If your content or account was actioned against, you will receive a notification about the type of enforcement and the reasoning for the enforcement action. The notification will also contain information about steps you can take to appeal our decision if you believe it was a mistake. If you submit an appeal, we’ll ask you to identify what you would like to appeal and why. We encourage you to provide information to support your appeal. Each user may submit one appeal per issue. Duplicate or repeat appeals will be rejected. Once we’ve reviewed your appeal, we’ll communicate the outcome to you. If we agree with your appeal, we’ll take appropriate action to reverse our prior decision.":
          "如果你的内容或账户受到处理，你将收到一封通知，说明执行类型和执行行动的理由。通知还将包含如果你认为我们是误判时可以采取的申诉步骤信息。如果你提交申诉，我们会要求你说明你想申诉什么以及原因。我们鼓励你提供支持申诉的信息。每个问题每位用户可提交一次申诉。重复申诉将被拒绝。一旦我们审查了你的申诉，我们会将结果告知你。如果我们同意你的申诉，我们会采取适当行动撤销之前决定。",
        "Appeals may not be available in all circumstances (e.g., certain court ordered removals). You should receive more information about your appeals options in the notification we send to you about your content or account. You can also find information about our appeals process by visiting our":
          "申诉并非在所有情况下都可用（例如某些法院命令的移除）。你应在我们发送给你的关于内容或账户的通知中收到有关申诉选项的更多信息。你也可以通过访问我们的",
        "The Kaggle team determines whether content is appropriate and we will make a decision internally. We take repeat violations of our policies seriously and continue to expand a strike system for repeat offenders. If we’ve found a violation of our community guidelines, repercussions may include (but are not limited to):":
          "Kaggle 团队决定内容是否适当，我们将内部做出决定。我们严肃对待屡次违规，并继续扩大针对惯犯的记分系统。如果我们发现违反社区准则，后果可能包括（但不限于）：",
        // 警告 / 停用 / 封禁
        "A warning will be issued as a courtesy to any user who violates Kaggle's community guidelines and may be supplemented with the removal of content associated with the violation. Examples of behavior warranting a warning include but are not limited to upvote begging, spam posting, plagiarism and attempts to manipulate Kaggle's progression system.":
          "警告将作为善意发给任何违反 Kaggle 社区准则的用户，并可能伴随移除违规相关内容。应予警告的行为示例包括但不限于乞求投票、垃圾发帖、抄袭和试图操纵 Kaggle 等级系统。",
        "If more than one warning is issued for the same behavior, your account may be suspended. A user's access to Kaggle will be revoked for a predetermined period of time, depending on the offense. Please note: we reserve the right to suspend your account without warning in more severe cases.":
          "如果同一行为被发出多次警告，你的账户可能被停用。用户对 Kaggle 的访问将被撤销一段预设时间，具体取决于违规程度。请注意：在更严重的情况下，我们保留不经警告停用你账户的权利。",
        "Bans may be issued in cases where a user continues to participate in a behavior for which they have previously been issued a suspension. For example, if your account is suspended for upvote begging, and you continue to request upvotes from other users once the suspension has been lifted, you may be banned. Additionally, immediate account bans may be issued to those who create duplicate accounts, share NSFW content, have usernames containing offensive language, post excessive spam or abuse kernel resources such as free storage.":
          "在用户持续参与此前已受停用处罚的行为时，可能会发出封禁。例如，如果你的账户因乞求投票而被停用，而你在停用解除后继续向其他用户请求投票，你可能会被封禁。此外，对于创建重复账户、分享 NSFW 内容、用户名含攻击性语言、发布过多垃圾信息或滥用免费存储等内核资源的用户，可能立即发出账户封禁。",
        // DSA
        "If you’re covered by the European Union’s Digital Services Act (“DSA”), the option to refer your complaint to a certified out-of-court dispute settlement body may also be available to you.":
          "如果你受欧盟《数字服务法》（“DSA”）保护，你可能还可以选择将投诉提交给经认证的庭外争议解决机构。",
        ". If you have legal questions or wish to examine other remedies that may be available to you, including the option of referring this matter to a court, you may wish to speak to your own lawyer.":
          "。如果你有法律问题或希望了解可能可用的其他救济措施，包括将此事项提交法院的选项，你可能想咨询自己的律师。",
        // 建议
        "We display dataset and model recommendations to help you find quality resources for your next real-world ML project. Kaggle selects these recommendations based on several indicia of popularity (e.g., date of upload, number of downloads). To determine what’s trending, we analyze aggregated signals such as clicks and downloads of a particular dataset or model. These signals do not personally identify our users. Based on these signals we are able to display the general interest in a dataset or model. These recommendations are not personalized to our users.":
          "我们展示数据集和模型推荐，帮助你为下一个真实世界的机器学习项目找到优质资源。Kaggle 根据若干受欢迎指标（例如上传日期、下载次数）来选择这些推荐。为确定热门内容，我们分析特定数据集或模型的点击和下载等聚合信号。这些信号不会识别我们的用户个人身份。基于这些信号，我们能够展示对数据集或模型的普遍兴趣。这些推荐并非针对我们的用户个性化。",
        "Recommendations are built on the simple principle of reflecting community interest in a particular dataset or model. In general, we analyze in a certain moment in time primarily the datasets’ and models’ recency and popularity to make recommendations. Recommendations are not a guarantee of quality or suitability to your particular situation–you should always perform your own evaluation of datasets and models for your project.":
          "推荐建立在反映社区对特定数据集或模型兴趣的简单原则之上。一般来说，我们在某个时间点主要分析数据集和模型的新近度和受欢迎程度来做出推荐。推荐并不保证质量或适合你的特定情况——你应该始终为你的项目自行评估数据集和模型。",
        // ===== /edu 页官方 GUI/文案（Playwright 实测，用户生成内容不翻）=====
        "Anyone can now create course content leveraging Kaggle resources and Colab's editor.":
          "现在任何人都可以利用 Kaggle 资源和 Colab 编辑器创建课程内容。",
        "Classroom competitions": "课堂比赛",
        "Classroom groups": "课堂群组",
        "Colab Notebooks": "Colab 笔记本",
        "Colab benefits:": "Colab 优势：",
        "Colab offers a no-cost, cloud-based Jupyter notebook environment, easy sharing via Google Drive, and access to compute at no cost.":
          "Colab 提供免费、基于云的 Jupyter 笔记本环境，可通过 Google Drive 轻松共享，并可免费使用计算资源。",
        "Combined benefit:": "综合优势：",
        "Community Competition": "社区比赛",
        "Create competition": "创建比赛",
        "Create course content using Kaggle and Colab": "使用 Kaggle 和 Colab 创建课程内容",
        "Create flexible, notebook-based assignments for an engaging learning experience.":
          "创建灵活的、基于笔记本的作业，带来引人入胜的学习体验。",
        "Create group": "创建群组",
        "Create notebook": "创建笔记本",
        "Dataset Hosting": "数据集托管",
        "Discussion Forums": "讨论论坛",
        "Easily manage your classroom group on Kaggle and invite students to the platform. Sharing content with your class is seamless.":
          "轻松管理 Kaggle 上的课堂群组并邀请学生加入平台。与你的班级共享内容无缝衔接。",
        "Educators can create engaging and practical learning experiences that prepare students for real-world data science challenges. Students can use Colab to develop and test their models on Kaggle datasets, participate in competitions, and share their work with the community.":
          "教育工作者可以创建引人入胜且实用的学习体验，为真实世界的数据科学挑战做好准备。学生可以使用 Colab 在 Kaggle 数据集上开发和测试模型、参加比赛，并与社区分享作品。",
        "Engage students with assignments leveraging Kaggle's powerful competitions platform.":
          "利用 Kaggle 强大的比赛平台，通过作业吸引学生参与。",
        "Example Course Content": "示例课程内容",
        "Flexible Content Options": "灵活的内容选项",
        "Group Management": "群组管理",
        "How can I use Colab for interactive lectures?": "我该如何使用 Colab 进行交互式授课？",
        "How can I use Kaggle Datasets in my curriculum?": "我该如何在课程中使用 Kaggle 数据集？",
        "How can I use Kaggle Notebooks for teaching": "我该如何使用 Kaggle 笔记本进行教学",
        "How do I create a class competition on Kaggle?": "我该如何在 Kaggle 上创建课堂比赛？",
        "How do I share Colab notebooks with my students?": "我该如何与学生共享 Colab 笔记本？",
        "Integrate Kaggle datasets into your curriculum by selecting relevant data, designing engaging assignments like EDA and modeling, and providing structure with starter notebooks and clear criteria. Kaggle is home to nearly half a million public datasets, so it's easy to find useful data on nearly any topic.":
          "通过选择相关数据、设计像 EDA 和建模这样引人入胜的作业、提供入门笔记本和清晰标准的结构，将 Kaggle 数据集整合到你的课程中。Kaggle 拥有近 50 万个公共数据集，因此很容易找到几乎任何主题的有用数据。",
        "Integrate Kaggle's datasets and competitions with Colab's interactive coding environment for data-rich educational experiences.":
          "将 Kaggle 的数据集和比赛与 Colab 的交互式编码环境结合，带来数据丰富的教育体验。",
        "Kaggle Course Content Features": "Kaggle 课程内容特性",
        "Kaggle benefits:": "Kaggle 优势：",
        "Kaggle provides access to real world datasets and models, collaboration and community support. Kaggle Community competition is a great way to host classroom assignments which offers custom evaluation metrics, real time submission scoring, leaderboard, and more, all at no cost .":
          "Kaggle 提供真实世界数据集和模型的访问、协作和社区支持。Kaggle 社区比赛是托管课堂作业的绝佳方式，提供自定义评估指标、实时提交评分、排行榜等，而且全部免费。",
        "Kaggle's Public Resources": "Kaggle 的公共资源",
        "Learn how to use our self-service platform and explore the options available to you":
          "了解如何使用我们的自助平台并探索可用的选项",
        "Model Hosting": "模型托管",
        "No Cost": "免费",
        "Notebook assignments": "笔记本作业",
        "Reproducable Results": "可复现结果",
        "See example course content": "查看示例课程内容",
        "Select and build your course content using Kaggle's extensive library of public datasets, models, and notebooks, or upload your own materials.":
          "使用 Kaggle 丰富的公共数据集、模型和笔记本库选择和构建课程内容，或上传你自己的材料。",
        "Self-Service Setup": "自助设置",
        "Set up a private competition on Kaggle, upload data, configure evaluation, and invite students via a unique URL. Monitor the leaderboard and discussions, and after the competition, discuss solutions and provide feedback.":
          "在 Kaggle 上设置私人比赛、上传数据、配置评估，并通过唯一 URL 邀请学生。监控排行榜和讨论，比赛结束后讨论解决方案并提供反馈。",
        "Simple Course Creation & Sharing": "简单的课程创建与共享",
        "To create a class competition on Kaggle, define the problem, choose/create a dataset, determine the evaluation metric, and write a clear description.":
          "要在 Kaggle 上创建课堂比赛，需定义问题、选择/创建数据集、确定评估指标，并编写清晰的描述。",
        "What are some resources for getting started?": "有哪些入门资源？",
        "Why create course content on Kaggle?": "为什么要在 Kaggle 上创建课程内容？",
        "Why should educators use Kaggle and Colab?": "为什么教育工作者应该使用 Kaggle 和 Colab？",
        "You can share Colab notebooks via a link just like any other document in Google Drive, granting students edit access directly (with caution), or granting them viewing permission so that they can make their own copy. Alternatively, share with specific individuals or groups by email for more controlled permissions. These methods facilitate distribution and collaboration in your classroom.":
          "你可以像共享 Google 驱动器中的任何其他文档一样通过链接共享 Colab 笔记本，直接授予学生编辑权限（需谨慎），或授予他们查看权限以便他们可以制作自己的副本。或者，通过电子邮件与特定个人或群组共享，以获得更可控的权限。这些方法便于在你的课堂上分发和协作。",
        "· Kaggle Documentation:": "· Kaggle 文档：",
        "· Kaggle Learn:": "· Kaggle 学习：",
        "· Teaching with Colab:": "· 使用 Colab 教学：",
        "Control access to your course content and simplify sharing with students on Kaggle.":
          "控制课程内容的访问权限，并简化与 Kaggle 学生的共享。",
        "Kaggle Notebooks offer a no-cost, web-based platform for coding and data analysis, ideal for classroom use as they require no installation and provide computational resources. Instructors can create stable and reproducible interactive learning materials, assign coding exercises and data projects with readily available datasets, and facilitate collaboration among students. This environment streamlines coursework, promotes hands-on learning, and exposes students to real-world data science practices.":
          "Kaggle 笔记本提供免费、基于网页的编码和数据分析平台，非常适合课堂使用，因为它们无需安装并提供计算资源。教师可以创建稳定、可复现的互动学习材料，分配编码练习和数据项目，并利用现成的数据集促进学生协作。这个环境简化了课程作业，促进动手学习，并让学生接触真实世界的数据科学实践。",
        "Colab allows you to create, share, and present interactive lectures featuring rich markdown and html formatting interleaved with interactive coding blocks, enabling rich, self-documenting material that enables live coding and experimentation during lectures. You can present concepts, run code examples, and have students actively participate by modifying and executing code within the notebook. And you can do all of this without any setup or hardware requirements for you or your students.":
          "Colab 允许你创建、分享和展示交互式课程，其特点是丰富的 markdown 和 html 格式与交互式代码块交错，实现丰富、自文档化的材料，便于课堂上的实时编码和实验。你可以展示概念、运行代码示例，并让学生通过在笔记本内修改和执行代码积极参与。而且这一切都无需你或学生进行任何设置或硬件要求。",
        // ===== /research-grants 页官方 GUI/文案（Playwright 实测，用户生成内容不翻）=====
        "A clearly scoped prediction problem": "明确界定的预测问题",
        "A non-public dataset you are willing to publish": "你愿意发布的非公开数据集",
        "Allow the winners of your competition to publish their solutions under an open-source license.":
          "允许你的比赛获胜者以开源许可证发布他们的解决方案。",
        "Application Due Date": "申请截止日期",
        "Application Open": "申请开放",
        "Application Round": "申请轮次",
        "Application Timeline": "申请时间线",
        "Applications submitted after the deadline will be considered in the next round. We":
          "截止日期后提交的申请将在下一轮考虑。我们",
        "Before applying, confirm you meet all eligibility criteria for the Benchmark Resource Grant Program or the Competition Grant Program.":
          "申请前，请确认你符合基准资源资助计划或比赛资助计划的所有资格标准。",
        "Belong to a research institution, university, lab or non-profit organization.":
          "属于研究机构、大学、实验室或非营利组织。",
        "Benchmarks Application Form": "基准测试申请表",
        "Benchmarks Resource Grant Program": "基准测试资源资助计划",
        "Benefit to the Kaggle community.": "对 Kaggle 社区有益。",
        "Clearly scoped definition of the intelligence capability you want to measure":
          "清晰界定你想测量的智能能力",
        "Commit to open-source publication": "承诺开源发布",
        "Competitions Application Form": "比赛申请表",
        "Competitions Research Grant Program": "比赛研究资助计划",
        "Complexity of the competition or benchmark.": "比赛或基准测试的复杂度。",
        "Complimentary compute quota": "免费计算配额",
        "Designed for research teams looking to host an AI competition or hackathon on Kaggle who need prize funding support. Apply to a competition grant in one of these formats:":
          "专为希望在 Kaggle 上举办 AI 比赛或黑客松、需要奖金资助支持的研究团队设计。以以下格式之一申请比赛资助：",
        "Designed for researchers building novel benchmarks who need compute power and infrastructure.":
          "专为构建新颖基准测试、需要计算能力和基础设施的研究人员设计。",
        "Direct access to Kaggle's product/engineering teams": "直接访问 Kaggle 的产品/工程团队",
        "Dissemination of machine learning knowledge.": "机器学习知识的传播。",
        "Domain-specific criteria for what a successful evaluation looks like":
          "成功评估的领域特定标准",
        "Eligibility and Selection Criteria": "资格与选择标准",
        "For institutions hosting AI competitions": "面向举办 AI 比赛的机构",
        "For researchers working on novel benchmarks": "面向研究新颖基准测试的研究人员",
        "Ground truth labels for evaluating submitted models": "用于评估提交模型的真实标签",
        "Have a clear problem statement.": "有清晰的问题陈述。",
        "Have a competition topic and dataset. (NA for hackathons)":
          "有比赛主题和数据集。（黑客松不适用）",
        "Have a data licensing agreement that allows for open/any use/academic use.":
          "有允许开放/任何使用/学术使用的数据许可协议。",
        "Have the evaluation metric available.": "有可用的评估指标。",
        "Have the full dataset ready for review.": "有完整的待审数据集。",
        "How to apply?": "如何申请？",
        "If you have:": "如果你拥有：",
        "Impact on the broader machine learning industry.": "对更广泛的机器学习行业的影响。",
        "Infrastructure support": "基础设施支持",
        "Kaggle Benchmarks SDK": "Kaggle 基准测试 SDK",
        "Kaggle Research Grant Program": "Kaggle 研究资助计划",
        "Kaggle Writeups": "Kaggle 解析文章",
        "Kaggle partners with academic institutions, research organizations, and nonprofits to advance state-of-the-art AI research. Our Research Grant program gives research teams essential resources to push the boundaries of what works and what doesn":
          "Kaggle 与学术机构、研究组织和非营利组织合作，推进最先进的 AI 研究。我们的研究资助计划为研究团队提供关键资源，以突破可行与不可行的边界。",
        "Licensing of the data and winning model.": "数据和获胜模型的许可。",
        "Measuring progress toward AGI - Cognitive abilities": "衡量通往 AGI 的进展——认知能力",
        "Must implement using the": "必须使用以下工具实现",
        "Notification Date": "通知日期",
        "Novelty of the topic.": "主题的新颖性。",
        "Participants build models using Kaggle Notebooks (9 hours CPU runtime), scored on accuracy and ranked on a public leaderboard.":
          "参与者使用 Kaggle 笔记本（9 小时 CPU 运行时长）构建模型，按准确率评分并在公共排行榜上排名。",
        "Participants implement benchmarks using the": "参与者使用以下工具实现基准测试",
        "Prediction Competition": "预测比赛",
        "Previous examples:": "此前示例：",
        "Raw or partially-curated dataset as the benchmark foundation (Optional)":
          "作为基准测试基础的原始或部分整理数据集（可选）",
        "Specifically for benchmark hackathons:": "特别针对基准测试黑客松：",
        "Two programs are available.": "提供两个计划。",
        "We look forward to hearing from you!": "我们期待你的消息！",
        "What are the eligibility criteria?": "资格标准是什么？",
        "What are the selection criteria?": "选择标准是什么？",
        "What you receive": "你将获得",
        "Willing to implement your benchmark with the Kaggle Benchmarks SDK.":
          "愿意使用 Kaggle 基准测试 SDK 实现你的基准测试。",
        "and document methodology via": "并通过以下方式记录方法论",
        "ll contact you with selection results and next steps after reviewing your application.":
          "将在审核你的申请后与你联系，告知选择结果和后续步骤。",

        // ===== 组织页 GUI 描述（Playwright 实测残留）=====
        "The world's largest ML community": "全球最大的机器学习社区",
        "The world's largest community of data scientists. Join us to compete, collaborate, learn, and share your work.":
          "全球最大的数据科学家社区。加入我们，一起竞赛、协作、学习和分享你的作品。",
        "Benchmarks (25)": "基准测试（25）",
        "Models (25)": "模型（25）",
        "1 Variation": "1 个变体",
        "A benchmark for measuring the ability of agents on tasks that benefit from browsing the web.":
          "用于衡量智能体在受益于浏览网页的任务上能力的基准。",
        "A benchmark from OpenAI designed to evaluate short-form factuality in large language models.":
          "OpenAI 设计的基准，用于评估大型语言模型的短篇事实准确性。",
        "OpenAI is an AI research and deployment company": "OpenAI 是一家 AI 研究和部署公司",
        "Benchmarks (2)": "基准测试（2）",
        "Bringing the world together through Pokémon": "通过宝可梦将世界凝聚在一起",

        // ===== 基准-游戏 /benchmarks/kaggle/game-arena 页 GUI 描述（Playwright 实测残留）=====
        "Game Arena FAQ": "游戏竞技场常见问题",
        "Kaggle Game Arena FAQ": "Kaggle 游戏竞技场常见问题",
        "Collaborators (3)": "协作者（3）",

        // ===== 拆分节点词条：React 把 "0 Active Events" 拆成 "0" + "Active Events"（Playwright 实测）=====
        "Active Events": "进行中的事件",

        // ===== 拆分节点词条：React 把 "0 Active Events" 进一步拆成 "0" + " Active" + "Events" 三个节点（主人实测）=====
        // " Active" trim 后是 "Active"，"Events" 是独立节点
        Active: "进行中的",
        Events: "事件",

        // ===== /cookies Cookie 政策页 GUI 描述（Playwright 实测残留）=====
        "Another feature of Google Chrome is its": "Google Chrome 的另一个特性是它的",
        "Category of Use": "使用类别",
        "How Kaggle Uses Cookies": "Kaggle 如何使用 Cookie",
        "Learn more about Google Analytics cookies and privacy information":
          "了解有关 Google Analytics Cookie 和隐私信息的更多内容",
        "Some people prefer not to allow cookies, which is why most browsers give you the ability to manage cookies to suit you.":
          "有些人不希望允许 Cookie，这也是大多数浏览器允许你按需管理 Cookie 的原因。",
        "We use cookies for many purposes. For example, we use cookies to ensure proper navigation between pages on kaggle.com. Our":
          "我们将 Cookie 用于多种用途。例如，我们使用 Cookie 确保 kaggle.com 页面之间的正常导航。我们的",
        "We use security cookies to authenticate users, prevent fraudulent use of login credentials, and protect user data from unauthorized parties.":
          "我们使用安全 Cookie 来验证用户身份、防止登录凭据被欺诈使用，并保护用户数据免受未经授权的访问。",
        "We use various domains to set cookies used by Kaggle, including the following domains:":
          "我们使用多个域名来设置 Kaggle 使用的 Cookie，包括以下域名：",
        "explains how we protect your privacy in our use of cookies and other information.":
          "说明我们如何在使用 Cookie 和其他信息时保护你的隐私。",
        "incognito mode": "无痕模式",
        "instructions for managing cookies in Chrome": "在 Chrome 中管理 Cookie 的说明",

        // ===== /blog 博客页 GUI 描述（Playwright 实测残留）=====
        "23 Comments": "23 条评论",
        "4 appreciation comments": "4 条赞赏评论",
        "Looking to Host a Competition Instead?": "想举办比赛吗？",
        "Have questions? Explore Kaggle Benchmarks at": "有疑问？在以下位置探索 Kaggle 基准测试",
        "Keep up with Kaggle news and updates.": "了解 Kaggle 新闻和更新。",
        "Kaggle Blog": "Kaggle 博客",

        // ===== /docs 文档页 GUI 框架词条（Playwright 实测残留）=====
        "Create a new competition or competition metric": "创建新比赛或比赛指标",
        "Create re-usable code packages": "创建可复用的代码包",
        "Efficient GPU Usage Tips": "高效 GPU 使用技巧",
        "Explore and run machine learning code with Kaggle Notebooks, a cloud computational environment that enables reproducible and collaborative analysis":
          "使用 Kaggle Notebooks 探索和运行机器学习代码，这是一个支持可复现和协作分析的云端计算环境",
        "Explore, analyze, and share quality data": "探索、分析和分享优质数据",
        "Find challenges for every interest level": "为每个兴趣层级寻找挑战",
        "How To Use Kaggle": "如何使用 Kaggle",
        "How to create and use groups on Kaggle": "如何在 Kaggle 上创建和使用群组",
        "How to create, use, and manage organization profiles": "如何创建、使用和管理组织资料",
        "How to use Kaggle Benchmarks as your home for trustworthy AI benchmarking":
          "如何将 Kaggle 基准测试作为可信 AI 基准测试的家园",
        "Interacting programmatically with Kaggle": "以编程方式与 Kaggle 交互",
        "MCP Server": "MCP 服务器",
        "Power up your Agents and streamline development workflows using Kaggle's resources.":
          "使用 Kaggle 的资源强化你的智能体并简化开发工作流。",
        "Public API": "公共 API",
        "Tensor Processing Units (TPUs)": "张量处理单元（TPU）",
        "Use and share pre-trained models": "使用和分享预训练模型",
        "Previous examples include": "之前的示例包括",
        "👉 Apply Here:": "👉 在此申请：",
        "👉 Apply here:": "👉 在此申请：",

        // ===== /models/keras/gemma 模型页 GUI 描述（Playwright 实测残留）=====
        "Gemma API Documentation": "Gemma API 文档",
        "Gemma Quickstart Notebook": "Gemma 快速入门笔记本",
        "Keras Getting Started": "Keras 入门",
        "KerasHub Beginner Guide": "KerasHub 初学者指南",
        "KerasHub Model Publishing Guide": "KerasHub 模型发布指南",
        "Preset name": "预设名称",
        "Apache 2 License": "Apache 2.0 许可证",

        // ===== 比赛详情页 GUI 框架词条（Playwright 实测残留，非内容）=====
        "Awards Points & Medals": "奖项积分与奖牌",
        "Code Competition FAQ": "代码比赛常见问题",
        "Merger & Entry": "合并与参赛",
        "Featured Code Competition": "精选代码比赛",
        "Research Code Competition": "研究代码比赛",
        "This is a Code Competition": "这是一个代码比赛",
        "Winners announcement": "获奖者公告",
        "What you need to know:": "你需要知道：",
        "Quota usage": "配额使用情况",
        "IMPORTANT:": "重要：",
        "NOTE:": "注意：",
        "Working Note Awards": "工作笔记奖",
        "Working Note Judging Criteria": "工作笔记评审标准",
        "Public leaderboard": "公开排行榜",
        "Private leaderboard": "私有排行榜",
        // ===== /work 系列页：侧边栏导航 & 菜单 =====
        Analysis: "分析",
        Benchmarks: "基准测试",
        Privacy: "隐私",
        Terms: "条款",
        "Data Hub": "数据中枢",
        "Educator Resources": "教育资源",
        "Game Arena": "游戏基准测试",
        "Kaggle Learn": "Kaggle 学习",
        "Kaggle Rankings": "Kaggle 排名",
        "More on Kaggle": "Kaggle 更多",
        "Host a Competition": "举办比赛",
        "Research Grants": "研究资助",
        "Community Guidelines": "社区指南",
        "Support/Contact": "支持/联系",
        Progression: "进度",
        "Your Work": "你的作品",
        "Your Collections": "你的收藏集",
        "Your Notebooks": "你的笔记本",
        "Your Datasets": "你的数据集",
        "Your Models": "你的模型",
        "Your Competitions": "你的比赛",
        "Your Writeups": "你的解析",
        "Your Benchmarks": "你的基准测试",
        "Your Bookmarks": "你的书签",
        Collections: "收藏集",
        Collection: "收藏集",
        Writeups: "解析",
        Bookmarks: "书签",
        "Main Kaggle page navigation": "Kaggle 主页面导航",
        "Main menu, search and your account": "主菜单、搜索和你的账户",
        "Navigation menu": "导航菜单",
        "Open Active Events dialog": "打开进行中的事件对话框",
        "Return to Kaggle home page": "返回 Kaggle 首页",
        "New on Kaggle: Private Hackathons!": "Kaggle 新动态：私人黑客马拉松！",
        Collapse: "折叠",
        "Collapse Edited": "折叠已编辑",
        "Collapse Viewed": "折叠已查看",
        "Collapse Your Work": "折叠你的作品",
        Created: "已创建",
        Recently: "最近",
        "Recently Created": "最近创建",
        "Recently Run": "最近运行",
        "Recently Updated": "最近更新",
        "Search Your Collections": "搜索你的收藏集",
        "Select all items on the page": "选择页面上的所有项目",
        "Select item": "选择项目",
        "Add selected items to collections": "将选中项目添加到收藏集",
        "Delete selected items": "删除选中项目",
        "More options": "更多选项",
        Upvote: "赞同",
        Run: "运行",
        Open: "打开",
        "All Filters": "全部筛选器",
        "Create Collection": "创建收藏集",
        // ===== /work 系列页：筛选器标签 =====
        Language: "语言",
        Tags: "标签",
        Owner: "所有者",
        Type: "类型",
        Size: "大小",
        License: "许可证",
        Status: "状态",
        Role: "角色",
        "Profile visibility": "个人资料可见性",
        Visible: "可见",
        Any: "任意",
        Classification: "分类",
        "Computer Science": "计算机科学",
        "Computer Vision": "计算机视觉",
        "Data Visualization": "数据可视化",
        Education: "教育",
        NLP: "自然语言处理",
        Science: "科学",
        "Pre-Trained Model": "预训练模型",
        Solution: "解决方案",
        Hackathon: "黑客马拉松",
        // ===== /work 系列页：语言列表 =====
        Arabic: "阿拉伯语",
        Bengali: "孟加拉语",
        Chinese: "中文",
        English: "英语",
        Estonian: "爱沙尼亚语",
        French: "法语",
        German: "德语",
        Hindi: "印地语",
        Indonesian: "印度尼西亚语",
        Italian: "意大利语",
        Japanese: "日语",
        Multilingual: "多语言",
        Persian: "波斯语",
        Portuguese: "葡萄牙语",
        Russian: "俄语",
        Spanish: "西班牙语",
        Turkish: "土耳其语",
        Ukrainian: "乌克兰语",
        Urdu: "乌尔都语",
        Vietnamese: "越南语",
      },
      regexp: [
        // 动态时间：X ago / X to go / 缩写时间
        // 精确时间单位（必须先于宽泛 ago/to go 规则）
        [/^(\d+) days ago$/, "$1 天前"],
        [/^(\d+) days$/, "$1 天"],
        [/^你最长的是 (\d+) days$/, "你最长的是 $1 天"],
        [/^PUBLISHED ON (.+)$/, "发布于 $1"],
        [/^(\d+) hours ago$/, "$1 小时前"],
        [/^(\d+) months ago$/, "$1 个月前"],
        [/^(\d+) years ago$/, "$1 年前"],
        [/^A month ago$/, "1 个月前"],
        [/^An hour ago$/, "1 小时前"],
        [/^A day ago$/, "1 天前"],
        [/^(\d+) days to go$/, "剩余 $1 天"],
        [/^(\d+) hours to go$/, "剩余 $1 小时"],
        [/^(\d+) months to go$/, "剩余 $1 个月"],
        [/^(\d+) years to go$/, "剩余 $1 年"],
        [/^A month to go$/, "剩余 1 个月"],
        [/^An hour to go$/, "剩余 1 小时"],
        [/^A day to go$/, "剩余 1 天"],
        [/^Updated (.+) ago$/, "更新于 $1 前"],
        [/^a month ago$/i, "1 个月前"],
        [/^a year ago$/i, "1 年前"],
        [/^an hour ago$/i, "1 小时前"],
        [/^-? ?January (\d{1,2}), (\d{4})$/, "$2年1月$1日"],
        [/^-? ?February (\d{1,2}), (\d{4})$/, "$2年2月$1日"],
        [/^-? ?March (\d{1,2}), (\d{4})$/, "$2年3月$1日"],
        [/^-? ?April (\d{1,2}), (\d{4})$/, "$2年4月$1日"],
        [/^-? ?May (\d{1,2}), (\d{4})$/, "$2年5月$1日"],
        [/^-? ?June (\d{1,2}), (\d{4})$/, "$2年6月$1日"],
        [/^-? ?July (\d{1,2}), (\d{4})$/, "$2年7月$1日"],
        [/^-? ?August (\d{1,2}), (\d{4})$/, "$2年8月$1日"],
        [/^-? ?September (\d{1,2}), (\d{4})$/, "$2年9月$1日"],
        [/^-? ?October (\d{1,2}), (\d{4})$/, "$2年10月$1日"],
        [/^-? ?November (\d{1,2}), (\d{4})$/, "$2年11月$1日"],
        [/^-? ?December (\d{1,2}), (\d{4})$/, "$2年12月$1日"],
        [/^-? ?Jan (\d{1,2}), (\d{4})$/, "$2年1月$1日"],
        [/^-? ?Feb (\d{1,2}), (\d{4})$/, "$2年2月$1日"],
        [/^-? ?Mar (\d{1,2}), (\d{4})$/, "$2年3月$1日"],
        [/^-? ?Apr (\d{1,2}), (\d{4})$/, "$2年4月$1日"],
        [/^-? ?May (\d{1,2}), (\d{4})$/, "$2年5月$1日"],
        [/^-? ?Jun (\d{1,2}), (\d{4})$/, "$2年6月$1日"],
        [/^-? ?Jul (\d{1,2}), (\d{4})$/, "$2年7月$1日"],
        [/^-? ?Aug (\d{1,2}), (\d{4})$/, "$2年8月$1日"],
        [/^-? ?Sep (\d{1,2}), (\d{4})$/, "$2年9月$1日"],
        [/^-? ?Oct (\d{1,2}), (\d{4})$/, "$2年10月$1日"],
        [/^-? ?Nov (\d{1,2}), (\d{4})$/, "$2年11月$1日"],
        [/^-? ?Dec (\d{1,2}), (\d{4})$/, "$2年12月$1日"],
        [/^(.+) ago$/, "$1 前"],
        [/^(.+) to go$/, "剩余 $1"],
        [/^(.+) to complete$/, "需完成 $1"],
        [/^(\d+(?:\.\d+)?) second run - successful$/, "$1 秒运行成功"],
        [/^(\d+)h (\d+)m (\d+)s$/, "$1 小时 $2 分 $3 秒"],
        [/^(\d+)m (\d+)s$/, "$1 分 $2 秒"],
        [/^(\d+)h ago$/, "$1 小时前"],
        [/^(\d+)m ago$/, "$1 分钟前"],
        [/^(\d+)d ago$/, "$1 天前"],
        [/^(\d+)mo ago$/, "$1 个月前"],
        [/^(\d+)y ago$/, "$1 年前"],
        [/^(\d+)h$/, "$1 小时"],
        [/^(\d+)m$/, "$1 分钟"],
        [/^(\d+)d$/, "$1 天"],
        [/^(\d+)mo$/, "$1 个月"],
        [/^(\d+)m 前$/, "$1 分钟前"],
        [/^(\d+)h 前$/, "$1 小时前"],
        [/^(\d+)d 前$/, "$1 天前"],
        [/^(\d+)mo 前$/, "$1 个月前"],
        [/^(\d+)y 前$/, "$1 年前"],
        // 数量统计：评论 / 赞同 / 团队 / 文件 / 模型
        [/^(\d+) replies$/, "$1 条回复"],
        [/^by (.+)$/, "作者：$1"],
        [/^(\d+) Notebooks?$/, "$1 个笔记本"],
        [/^Updated (.+) ago · (\d+) Variations?$/, "更新于 $1 前 · $2 个变体"],
        [/^(\d+) Variations? · (\d+) Notebooks?$/, "$1 个变体 · $2 个笔记本"],
        [/^(\d+(?:,\d+)*) comments$/, "$1 条评论"],
        [/^(\d+(?:,\d+)*) comment$/, "$1 条评论"],
        [/^(\d+(?:,\d+)*) upvotes$/, "$1 个赞同"],
        [/^(\d+(?:,\d+)*) upvote$/, "$1 个赞同"],
        [/^(\d+(?:,\d+)*) Teams$/, "$1 支队伍"],
        [/^(\d+(?:,\d+)*) Team$/, "$1 支队伍"],
        [/^(\d+(?:,\d+)*) models$/, "$1 个模型"],
        [/^(\d+(?:,\d+)*) model$/, "$1 个模型"],
        [/^(\d+(?:,\d+)*) files$/, "$1 个文件"],
        [/^(\d+(?:,\d+)*) file$/, "$1 个文件"],
        [/^(\d+(?:,\d+)*) Files? \(([^)]+)\)$/, "$1 个文件（$2）"],
        // 文件大小
        [/^(\d+(?:\.\d+)?) (B|kB|MB|GB|TB)$/, "$1 $2"],
        // 数据集 / 模型统计
        [/^(\d+(?:\.\d+)?)K$/, "$1K"],
        [/^(\d+(?:\.\d+)?)B Params$/, "$1B 参数"],
        [/^(\d+) Variations$/, "$1 个变体"],
        [/^(\d+) Variation · (\d+) Notebooks$/, "$1 个变体 · $2 个笔记本"],
        // 进度 / 排名
        [/^Current top 3 \(of (\d+)\)$/, "当前前 3（共 $1）"],
        [/^(\d+) of (\d+)$/, "$1 / $2"],
        [/^See all \((\d+)\)$/, "查看全部（$1）"],
        // 分类计数：社区 / 研究
        [/^Community \((\d+(?:,\d+)*) tasks\)$/, "社区（$1 个任务）"],
        [/^Research \((\d+(?:,\d+)*) benchmarks\)$/, "研究（$1 个基准）"],
        [/^Research \((\d+(?:,\d+)*) tasks\)$/, "研究（$1 个任务）"],
        // 页面计数
        [/^Members \((\d+(?:,\d+)*)\)$/, "成员（$1）"],
        [/^Comments \((\d+(?:,\d+)*)\)$/, "评论（$1）"],
        [/^Discussion \((\d+(?:,\d+)*)\)$/, "讨论（$1）"],
        [/^Code \((\d+(?:,\d+)*)\)$/, "代码（$1）"],
        [/^Notebooks \((\d+(?:,\d+)*)\)$/, "笔记本（$1）"],
        [/^Followers \((\d+(?:,\d+)*)\)$/, "关注者（$1）"],
        [/^Following \((\d+(?:,\d+)*)\)$/, "正在关注（$1）"],
        [/^Competitions \((\d+(?:,\d+)*)\)$/, "比赛（$1）"],
        [/^Datasets \((\d+(?:,\d+)*)\)$/, "数据集（$1）"],
        // 搜索
        [/^(\d+(?:,\d+)*) total results$/, "共 $1 条结果"],
        [/^(\d+(?:,\d+)*) Results$/, "$1 条结果"],
        [/^See all \(([\d,]+)\)$/, "查看全部（$1）"],
        [/^Other \((\d+(?:,\d+)*)\)$/, "其他（$1）"],
        [/^a day 前$/, "1 天前"],
        [/^a month 前$/, "1 个月前"],
        [/^a year 前$/, "1 年前"],
        [/^· Last Updated$/, "· 最后更新"],
        // 欢迎语（带用户名）
        [/^Welcome, (.+)!$/, "欢迎，$1！"],
        // 估算时间
        [/^Estimated time: (.+) hours$/, "预计时间：$1 小时"],
        // 其他动态
        [/^Join (\d+)K monthly users$/, "加入 $1K 月度用户"],
        [/^Research \((\d+(?:,\d+)*) task\)$/, "研究（$1 个任务）"],
        [/^a day ago$/i, "1 天前"],
        [/^Part (\d+): (.+)$/, "第 $1 部分：$2"],
        // 侧边栏配额动态
        [/^(\d+)h available of (\d+)h$/, "$1 小时可用，共 $2 小时"],
        [/^(\d+)h (\d+)m available of (\d+)h$/, "共 $3 小时，剩余 $1 小时 $2 分钟"],
        [/^Daily: \$([\d.]+) available of \$([\d.]+)$/, "每日：$1 可用，共 $2"],
        [/^Monthly: \$([\d.]+) available of \$([\d.]+)$/, "每月：$1 可用，共 $2"],
        [/^Loaded (\d+) featured challenges$/, "已加载 $1 个精选挑战"],
        [/^Loaded (\d+) recent community updates\.$/, "已加载 $1 条近期社区更新"],
        // 动态时间：完整单词单位（minutes/seconds/hours）+ 中文"前"后缀
        [/^(\d+) minutes 前$/, "$1 分钟前"],
        [/^(\d+) minutes? ago$/i, "$1 分钟前"],
        [/^(\d+) minutes?$/, "$1 分钟"],
        [/^(\d+) seconds? ago$/i, "$1 秒前"],
        [/^(\d+) seconds?$/, "$1 秒"],
        [/^(\d+) hours? 前$/, "$1 小时前"],
        // 动态时间：缩写单位（s/h/m/d 等）+ 中文"前"后缀
        [/^(\d+)s 前$/, "$1 秒前"],
        [/^(\d+)s ago$/i, "$1 秒前"],
        [/^(\d+)s$/, "$1 秒"],
        // 动态等级进度：百分比 + to + 等级词
        [/^(\d+)% to (.+)$/, "$1% 至 $2"],
        // 动态笔记本 @ 提及
        [/^Successfully ran in ([\d.]+)s$/, "成功运行，耗时 $1 秒"],
        [/^notebook, @(.+)!$/, "笔记本，@$1！"],
        // 动态 tooltip 时间戳：Thu Aug 27 2026 08:49:55 GMT+0800 (中国标准时间)
        [
          /^[A-Z][a-z]{2} [A-Z][a-z]{2} (\d{1,2}) (\d{4}) (\d{2}:\d{2}:\d{2}) GMT([+-]\d{4})/,
          "$2年 $1日 $3 GMT$4",
        ],
        // 动态事件计数：0 Active Events / 1 Active Events
        [/^(\d+) Active Events$/, "$1 个进行中的事件"],
        // 动态博客帖子计数：Blog posts (23)
        [/^Blog posts \((\d+)\)$/, "博客文章（$1）"],
        // 配额金额片段：$10.00 available of $10.00（拆分节点），保留 $ 符号
        [/^(\$[\d.]+) available of (\$[\d.]+)$/, "$1 可用，共 $2"],
        // ===== /work 系列页：侧边栏计数 X, N of M =====
        [
          /^(.+), (\d+) of (\d+)$/,
          (m, p1, p2, p3) => (transText(p1) || p1) + "，" + p2 + " / " + p3,
        ],
        // /work 系列页：aria-label 的 X List Item（内容不翻，只翻 List Item 后缀）
        [/^(.+) List Item$/, (m, p1) => (transText(p1) || p1) + " 列表项"],
        // /work 系列页：组合框提示 Select combobox. X currently selected.
        [
          /^Select combobox\. (.+) currently selected\.$/,
          (m, p1) => "选择组合框。当前选中：" + (transText(p1) || p1),
        ],
        // /work 系列页：票数 N votes / N vote
        [/^(\d+) votes?$/, "$1 票"],
        [
          /^(January|February|March|April|May|June|July|August|September|October|November|December) (\d{1,2})$/,
          (m, mon, day) => {
            const map = {
              January: "1月",
              February: "2月",
              March: "3月",
              April: "4月",
              May: "5月",
              June: "6月",
              July: "7月",
              August: "8月",
              September: "9月",
              October: "10月",
              November: "11月",
              December: "12月",
            };
            return map[mon] + day + "日";
          },
        ],
      ],
      selector: [],
      title: {
        static: {
          "Kaggle: The World's AI Proving Ground": "Kaggle：全球 AI 试验场",
          "Kaggle Competitions": "Kaggle 比赛",
        },
        regexp: [
          [/^Kaggle: The World's AI Proving Ground$/, "Kaggle：全球 AI 试验场"],
          [/^(.*) \| Kaggle$/, "$1 | Kaggle"],
        ],
      },
    },
  };

  /* ========================================================================
   *  配置
   * ======================================================================== */
  const CONFIG = {
    LANG: "zh-CN",
    PAGE_PATTERNS: [
      ["home", /^\/$/, /^\/(\?.*)?$/],
      ["competitions", /^\/competitions\/?$/, /^\/competitions(\?.*)?$/],
      ["competition-detail", /^\/competitions\/[^/]+/, /^\/c\/[^/]+/],
      ["datasets", /^\/datasets\/?$/, /^\/datasets(\?.*)?$/],
      ["dataset-detail", /^\/datasets\/[^/]+\/[^/]+/, /^\/datasets\//],
      ["code", /^\/code\/?$/, /^\/code(\?.*)?$/],
      ["notebook-detail", /^\/code\/[^/]+\/[^/]+/, /^\/code\//],
      ["models", /^\/models\/?$/, /^\/models(\?.*)?$/],
      ["model-detail", /^\/models\/[^/]+\/[^/]+/, /^\/models\//],
      ["discussions", /^\/discussions/, /^\/discussions/],
      ["leaderboard", /leaderboard/, /leaderboard/],
      ["profile", /^\/[^/]+$/, /^\/[^/]+$/],
    ],
  };

  const State = {
    currentURL: window.location.href,
    pageConfig: null,
    observer: null,
    features: {
      enableRegExp: true,
      enableTransAttr: true,
    },
  };

  /* ========================================================================
   *  工具函数
   * ======================================================================== */
  // 安全包装：捕获异常，避免单个错误中断整个脚本
  function safe(fn, label) {
    return function (...args) {
      try {
        return fn.apply(this, args);
      } catch (err) {
        console.error(`[Kaggle-zh] ${label} 出错:`, err);
      }
    };
  }

  /* ========================================================================
   *  启动
   * ======================================================================== */
  function init() {
    setupMenuCommands();
    setupUrlDetection();
    setupInitTrans();
  }

  // 初始化翻译：等待 body 就绪后开始监听 DOM
  function setupInitTrans() {
    function doInit() {
      setupMutationObserver();
      traverseNode(document.body);
      transBySelector();
      transTitle();
      if (_reTranslateTimer) clearInterval(_reTranslateTimer);
      _reTranslateTimer = setInterval(() => {
        if (document.body) traverseNode(document.body);
      }, 3000);
    }
    const waitBody = () => {
      if (document.body) {
        doInit();
      } else {
        setTimeout(waitBody, 100);
      }
    };
    waitBody();
  }

  /* ========================================================================
   *  菜单命令
   * ======================================================================== */
  let _reTranslateTimer = null;
  let menuIds = [];
  function setupMenuCommands() {
    menuIds.forEach((id) => GM_unregisterMenuCommand(id));
    menuIds = [
      GM_registerMenuCommand(`${State.features.enableRegExp ? "禁用" : "启用"} 正则翻译`, () => {
        State.features.enableRegExp = !State.features.enableRegExp;
        setupMenuCommands();
      }),
      GM_registerMenuCommand(`${State.features.enableTransAttr ? "禁用" : "启用"} 属性翻译`, () => {
        State.features.enableTransAttr = !State.features.enableTransAttr;
        setupMenuCommands();
      }),
    ];
  }

  /* ========================================================================
   *  URL 路由检测（SPA）
   * ======================================================================== */
  let _lastURL = window.location.href;
  function setupUrlDetection() {
    const origPush = history.pushState;
    const origReplace = history.replaceState;
    history.pushState = function (...args) {
      const result = origPush.apply(this, args);
      handleURLChange();
      return result;
    };
    history.replaceState = function (...args) {
      const result = origReplace.apply(this, args);
      handleURLChange();
      return result;
    };
    window.addEventListener("popstate", handleURLChange);
  }

  function handleURLChange() {
    const url = window.location.href;
    if (url !== _lastURL) {
      _lastURL = url;
      State.currentURL = url;
      updatePageConfig();
      setupMutationObserver();
      traverseNode(document.body);
      transBySelector();
      transTitle();
      if (_reTranslateTimer) clearInterval(_reTranslateTimer);
      _reTranslateTimer = setInterval(() => {
        if (document.body) traverseNode(document.body);
      }, 3000);
    }
  }

  // 根据 URL 路径判断页面类型
  function detectPageType() {
    const pathname = window.location.pathname;
    for (const [type, ...patterns] of CONFIG.PAGE_PATTERNS) {
      for (const pattern of patterns) {
        if (pattern.test(pathname)) return type;
      }
    }
    return "public";
  }

  // 构建当前页面的翻译配置
  function buildPageConfig(pageType) {
    const lang = I18N[CONFIG.LANG];
    const page = lang[pageType] || {};
    return {
      staticDict: {
        ...(lang.public?.static || {}),
        ...(page.static || {}),
      },
      regexpRules: [...(lang.public?.regexp || []), ...(page.regexp || [])],
      transSelectors: [...(lang.public?.selector || []), ...(page.selector || [])],
      titleStatic: {
        ...(lang.public?.title?.static || {}),
        ...(page.title?.static || {}),
      },
      titleRegexp: [...(lang.public?.title?.regexp || []), ...(page.title?.regexp || [])],
      ignoreSelectors: [
        ...(I18N.conf?.ignoreSelectors?.["*"] || []),
        ...(I18N.conf?.ignoreSelectors?.[pageType] || []),
      ],
      characterData: I18N.conf?.characterDataPages?.includes(pageType) || false,
    };
  }

  function updatePageConfig() {
    const newType = detectPageType();
    State.pageType = newType;
    State.pageConfig = buildPageConfig(newType);
  }

  /* ========================================================================
   *  MutationObserver（监听 DOM 变化）
   * ======================================================================== */
  function setupMutationObserver() {
    if (State.observer) State.observer.disconnect();
    State.observer = new MutationObserver(
      safe((mutations) => {
        const cur = window.location.href;
        if (cur !== State.currentURL) return;
        processMutations(mutations);
      }, "MutationObserver"),
    );
    State.observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: State.pageConfig?.characterData || false,
      attributes: true,
      attributeFilter: ["placeholder", "title", "aria-label", "value"],
    });
  }

  // 处理批量 DOM 变更，提取需要翻译的顶层节点
  function processMutations(mutations) {
    const targets = new Set();
    for (const { target, addedNodes, type } of mutations) {
      if (type === "childList") {
        for (const node of addedNodes) {
          const parent = node.nodeType === Node.ELEMENT_NODE ? node : node.parentElement;
          if (parent) targets.add(parent);
        }
      } else if (type === "attributes") {
        targets.add(target);
      } else if (type === "characterData" && State.pageConfig?.characterData) {
        const parent = target?.parentElement;
        if (parent) targets.add(parent);
      }
    }
    const topNodes = [];
    for (const node of targets) {
      let ancestor = node.parentElement,
        isChild = false;
      while (ancestor) {
        if (targets.has(ancestor)) {
          isChild = true;
          break;
        }
        ancestor = ancestor.parentElement;
      }
      if (!isChild) topNodes.push(node);
    }
    for (const node of topNodes) traverseNode(node);
  }

  // 遍历节点，翻译文本节点和元素属性
  function traverseNode(root) {
    const ignore = (el) => {
      for (const sel of State.pageConfig?.ignoreSelectors || []) {
        try {
          if (el.matches(sel) || el.closest(sel)) return true;
        } catch (_) {}
      }
      return false;
    };
    if (ignore(root)) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (node.nodeType === Node.ELEMENT_NODE) {
          return ignore(node) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
        }
        return NodeFilter.FILTER_ACCEPT;
      },
    });
    let node;
    while ((node = walker.nextNode())) {
      if (node.nodeType === Node.ELEMENT_NODE) handleElementNode(node);
      else if (node.nodeType === Node.TEXT_NODE) handleTextNode(node);
    }
  }

  function handleTextNode(node) {
    if (node.length > 3000) return;
    const result = transText(node.textContent);
    if (result) node.textContent = result;
  }

  function handleElementNode(node) {
    const tag = node.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA") {
      if (["button", "submit", "reset"].includes(node.type)) transElementAttr(node, "value");
      else transElementAttr(node, "placeholder");
      return;
    }
    if (tag === "BUTTON") {
      transElementAttr(node, "title");
      return;
    }
    if (tag === "A" || tag === "SPAN") transElementAttr(node, "title");
    if (node.hasAttribute("aria-label")) transElementAttr(node, "aria-label");
  }

  /* ========================================================================
   *  翻译
   * ======================================================================== */
  function transText(text) {
    if (!text || typeof text !== "string") return false;
    if (/^[\s0-9]*$/.test(text) || /^[一-龥　-〿＀-￯]+$/.test(text) || !/[a-zA-Z]/.test(text))
      return false;
    const trimmed = text.trim();
    const cleaned = trimmed.replace(/[\s\xa0]+/g, " ");
    const result = fetchTransResult(cleaned);
    if (result && result !== cleaned) return text.replace(trimmed, result);
    return false;
  }

  function fetchTransResult(text) {
    if (!State.pageConfig) {
      console.log("[Kaggle-zh] 无 pageConfig");
      return false;
    }
    const staticHit = State.pageConfig.staticDict[text];
    if (typeof staticHit === "string") return staticHit;
    if (State.features.enableRegExp) {
      for (const [pattern, replacement] of State.pageConfig.regexpRules) {
        const result = text.replace(pattern, replacement);
        if (result !== text) return result;
      }
    }
    return false;
  }

  function transElementAttr(target, attr) {
    if (!State.features.enableTransAttr) return;
    const text = target[attr];
    if (!text) return;
    const result = transText(text);
    if (result) target[attr] = result;
  }

  function transBySelector() {
    if (!State.pageConfig?.transSelectors) return;
    for (const [selector, result] of State.pageConfig.transSelectors) {
      try {
        const el = document.querySelector(selector);
        if (el && el.textContent !== result) el.textContent = result;
      } catch (_) {}
    }
  }

  function transTitle() {
    if (!State.pageConfig) return;
    const title = document.title;
    const staticHit = State.pageConfig.titleStatic[title];
    if (staticHit) {
      document.title = staticHit;
      return;
    }
    if (State.features.enableRegExp) {
      for (const [pattern, replacement] of State.pageConfig.titleRegexp) {
        const result = title.replace(pattern, replacement);
        if (result !== title) {
          document.title = result;
          return;
        }
      }
    }
  }

  /* ========================================================================
   *  启动
   * ======================================================================== */
  updatePageConfig();
  init();
})(window, document);
