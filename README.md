# EnchantChinese · 中文小镇

[进入中文小镇](https://enchantchinese-language-town.estrella778521283.chatgpt.site/)　·　第 18 版　·　2026-12-26

本仓库保存线上小镇的独立源码快照。对应网站源码提交 `7c8b9c8ca67fc3b7b7cf916d32e927710fc9185f`。发布目录为 `dist/`，不含平台托管配置、凭据或个人学习记录。

## 运行

用浏览器打开 `dist/index.html`。也可以在仓库根目录运行以下命令，然后访问 [本地小镇](http://localhost:8000/)。

```sh
python -m http.server 8000 --directory dist
```

使用 HTML、CSS、JavaScript 和 Canvas，无需构建。请保留 dist 中的相对目录结构。

## 教学与探索

- 18 个地点，59 节课程。点击建筑、地点标签或小地图进入课程。点击空地自动行走，支持 WASD、方向键、缩放和视角旋转。点击头像可自定义角色。
- 第 18 版采用春日街景，建筑使用正交投影，树木和人物采用插画风格。学校、操场和泳池相邻，河流位于山下，机场旁有塔台和飞机。
- 课程先展示目录，可分别进入词汇讲解、情景对话、练习和语言点总结。横屏画面左侧展示插画，右侧显示学习内容，拼音、中文、英文可独立隐藏。
- 普通话朗读使用浏览器提供的语音，支持自动播放和重播。音色和可用性取决于设备。答错时有声音与动效提示。
- 语音调试分支（`voice-debug`）：内置离线神经网络男女声朗读包（`dist/audio/tts/`，565 条文本 × 男女两版），按角色自动分配男女声，可在课程页「🔊 音色」中切换按角色/全部女声/全部男声、语速、角色性别与试听；儿化音（如「一会儿」）与「的地得」轻声按标准普通话发音。音频可由 `tools/collect_texts.js` 与 `tools/generate_tts.py` 重新生成。
- 咖啡店菜单可编辑中文与金额，自动匹配英文和拼音。菜单、角色及学习进度由浏览器本地保存，切换设备或域名不会自动同步。

## 文件导航

| 目录或文件 | 用途 |
| --- | --- |
| `dist/world.js`、`dist/spring.js`、`dist/spring.css` | 地点坐标、行走、选取、街景绘制和地图样式 |
| `dist/app.js`、`dist/curriculum.js`、`dist/vocabulary.js` | 课程界面、对话和生词 |
| `dist/illustrations.js`、`dist/outdoors.js`、`dist/art/` | 场景、人物、道具和绘图逻辑 |
| `dist/cafe-menu.js`、`dist/cafe-names.js`、`dist/vendor/` | 咖啡店菜单、饮品词库、拼音库及其许可 |
| `dist/speech.js`、`dist/audio/` | 普通话语音和练习提示音 |
| `docs/` | 早期项目笔记，保留作历史参考 |
