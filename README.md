# 小蜜蜂衍生品信息平台

专业的香港资产管理平台，持有香港证监会9号牌照，提供LPF基金投资服务。

## 功能特点

### 首页
- 展示香港9号牌照信息
- 介绍LPF基金投资服务
- 服务介绍和公司资质展示
- 开户流程说明

### 开户系统
- 多步骤开户流程
- 支持上传以下文件：
  - 身份证
  - 护照
  - 住址证明
  - 资产证明
  - 境外银行卡信息
- 在线签署投资协议
- 电子签名功能

### 后台管理
- 客户开户记录管理
- 实时统计（总申请数、待审核、已通过、已完成）
- 客户资料审核
- 公司电子签名
- 申请状态管理（待审核、已通过、已拒绝、已完成）

## 技术栈

### 后端
- Node.js + Express
- Multer (文件上传)
- 内存数据库（可扩展为SQLite/MySQL）

### 前端
- 原生 HTML5 + CSS3 + JavaScript
- Canvas API (电子签名)
- 响应式设计

## 安装和运行

### 1. 安装依赖
```bash
npm install
```

### 2. 启动服务器
```bash
npm start
```

或使用开发模式（需要安装nodemon）：
```bash
npm run dev
```

### 3. 访问应用
- 首页: http://localhost:3000
- 开户页面: http://localhost:3000/open-account.html
- 后台管理: http://localhost:3000/admin.html

## 项目结构

```
optionsQ/
├── server.js                 # 后端服务器
├── package.json             # 项目配置
├── public/
│   ├── index.html           # 首页
│   ├── open-account.html    # 开户页面
│   ├── admin.html           # 后台管理页面
│   ├── css/
│   │   └── styles.css       # 样式文件
│   └── js/
│       ├── account.js       # 开户页面逻辑
│       └── admin.js         # 后台管理逻辑
└── uploads/                 # 上传文件存储目录（自动创建）
```

## API接口

### 客户开户
- `POST /api/submit-application` - 提交开户申请
- `POST /api/sign/:id` - 提交电子签名

### 后台管理
- `GET /api/applications` - 获取所有申请列表
- `GET /api/application/:id` - 获取申请详情
- `GET /api/signature/:id` - 获取签名信息
- `PUT /api/application/:id/status` - 更新申请状态

## 开户流程

1. **提交资料** - 客户填写个人信息并上传必需文件
2. **签署协议** - 客户在线签署投资协议
3. **公司审核** - 后台管理员审核客户资料
4. **公司签名** - 审核通过后，公司进行电子签名
5. **完成开户** - 申请归档存档，开户完成

## 注意事项

- 当前版本使用内存存储数据，服务器重启后数据会丢失
- 生产环境建议使用持久化数据库（如SQLite、MySQL、PostgreSQL）
- 文件上传限制为10MB，可在server.js中调整
- 建议添加用户认证和权限管理
- 建议添加数据备份机制

## 许可证

MIT License