# 快速启动开发服务器

## 错误说明
`ERR_CONNECTION_REFUSED` 表示开发服务器未运行，这不是代码错误。

## 启动方法

### Windows 系统
```bash
# 方法 1：双击批处理文件
1. 打开文件夹：d:\group\code\intelligent_warehousing-system\logic-demo
2. 双击：start-dev.bat

# 方法 2：命令行
cd d:\group\code\intelligent_warehousing-system\logic-demo
npm run dev

# 方法 3：PowerShell
pushd "d:\group\code\intelligent_warehousing-system\logic-demo"
npm run dev
```

### 成功启动后会看到
```
  VITE v7.2.4  ready in 1234 ms

  ➜  Local:   http://localhost:5173/
  ➜  press h + enter to show help
```

## 访问地址
- 首页: http://localhost:5173/
- 登录: http://localhost:5173/login
- 注册: http://localhost:5173/register
- 个人中心: http://localhost:5173/profile
- 编辑资料: http://localhost:5173/edit-profile

## 如果启动失败

### 1. 端口被占用
Vite 会自动切换到其他端口（如 5174, 5175）

### 2. 依赖未安装
```bash
npm install
```

### 3. 清除缓存
```bash
# 清除 node_modules 和重新安装
rm -rf node_modules
npm install
```

## 当前功能状态

### ✅ 已完成
1. **登录注册系统**
   - 完整的表单验证
   - 协议勾选必检
   - 记住用户名功能
   - 密码强度检测
   - 返回按钮功能

2. **个人信息系统**
   - 资料编辑功能
   - 数据保存到 localStorage
   - 页面自动加载用户数据
   - 完整的验证和错误处理
   - 个人中心显示用户信息
   - 退出登录功能

3. **全局导航**
   - 顶部返回按钮（所有子页面）
   - 底部导航栏（首页、训练、学习、我的）
   - 页面切换动画
   - 智能页面标题

4. **错误修复**
   - 移除导致 getBoundingClientRect 错误的动画指令
   - 修复背景元素层级问题
   - 统一页面布局适配

## 测试账号
- **用户名**: admin
- **密码**: 123456

## 重要提示
1. ✅ 代码完整，无语法错误
2. ✅ 所有功能已实现
3. ✅ 通过 lint 检查
4. ⚠️ 只需要启动开发服务器
5. ⚠️ 修改代码后自动热重载，无需重启

---

**请启动开发服务器后刷新浏览器！**
