# EnchantChinese · 中文小镇和职业中文

当前版本包含 161 节生活中文课、77 节职业中文课、63 个主题词汇单元。两个课程区分别保存进度。课程里的教学价格、汇率和车次均为练习示例。

## 本地预览

在项目根目录执行 `python -m http.server 8080 --directory dist`，访问 [小镇](http://localhost:8080/) 或 [职业中文](http://localhost:8080/career/index.html)。部署时用 dist 作为静态网站根目录。dist/laos 保留为旧版独立应用，当前入口使用 dist/career。

| 地点 | 入口 |
| --- | --- |
| 动物园和马戏团 | #27-01、#27-02 |
| 健身房 | #28-01 |
| 博物馆 | #29-01 |
| 商场里的电影售票处、爆米花柜台和影厅 | #08-09、#08-10、#08-11 |
| 导游中文 10 课、铁路中文 22 课 | career/index.html#C0、career/index.html#C4 |

首页提供 10 个拼音单元、47 段发音示范、80 条拼读练习和 22 个语法点。HSK 和中国文化保留栏目入口。展开小镇地图可前往 30 个课程地点和游乐园。水果店的课程下拉菜单提供 71 张水果词卡，职业中文的 IT 课程位于 career/index.html#C10。

职业中文含中老双语情景对话、行业词汇、教师中心和铁路实训，另可切换部分词汇的泰语、英语或法语释义。

在根目录执行 `node tools/qa-town.cjs`、`node tools/qa-map.cjs`、`node tools/qa-topics.cjs`、`node tools/qa-foundations.cjs` 和 `node tools/qa-career.cjs` 检查课程、图片、地图寻路及岗位实训。

---

## 早期版本记录


[早期演示](https://enchantchinese-language-town.estrella778521283.chatgpt.site/)　·　场景编辑与互动课程版　·　2026-12-28

本版整合了场景编辑器、开学第一天系列、主线新增的 5 节互动课和原有语音设置。运行当前版本请按下方说明启动，网页目录是 `dist/`。

## 运行

用浏览器打开 `dist/index.html`。也可以在仓库根目录运行以下命令，然后访问 [本地小镇](http://localhost:8000/)。

```sh
python -m http.server 8000 --directory dist
```

使用 HTML、CSS、JavaScript 和 Canvas，无需构建。请保留 dist 中的相对目录结构。

## 教学与探索

- 22 个地点，48 个场景，87 节课程。点击建筑、地点标签或小地图进入课程。点击空地自动行走，支持 WASD、方向键、缩放和视角旋转。点击头像可自定义角色。
- 采用春日街景，建筑使用正交投影，树木和人物采用插画风格。学校、操场和泳池相邻，河流位于山下，机场旁有塔台和飞机。
- 课程先展示目录，可分别进入词汇讲解、情景对话、练习和语言点总结。横屏画面左侧展示插画，右侧显示学习内容，拼音、中文、英文可独立隐藏。
- 点「音色」可用按角色、全女声、全男声三种模式，支持试听、单独指定角色声音和三档语速。帮助窗口有答题音效开关，地图选点仍在课程页。
- 保留 565 组原有录音，共 1,130 个 MP3。当前 837 条去重文本中 459 条匹配双声录音，378 条回退到设备普通话。设备未安装中文语音时，未收录的内容可能无法朗读。已有录音与当前课文通过文本匹配，未使用的旧录音仍保留。
- 参阅[课程配图索引](docs/SCENES.md)。网页沿用分层立绘、可编辑菜单和完整剧情插画。仓库仅新增网页需要的 WebP，高清原画单独归档。
- 在「挑水果」中打开「调整人物和物品」，选中水果店员，可切换四个全身角度或原有的拿苹果半身图。「保存本课」会将修改保存在当前浏览器。可在页面地址末尾加上 `#fruit` 或 `#office` 直接进入水果店或办公室。
- 咖啡店菜单可编辑中文与金额，自动匹配英文和拼音。菜单、角色及学习进度由浏览器本地保存，切换设备或域名不会自动同步。

## 文件导航

| 目录或文件 | 用途 |
| --- | --- |
| `dist/world.js`、`dist/spring.js`、`dist/spring.css` | 地点坐标、行走、选取、街景绘制和地图样式 |
| `dist/app.js`、`dist/curriculum.js`、`dist/vocabulary.js`、`dist/places.js`、`dist/staff.js` | 课程界面、对话和生词 |
| `dist/illustrations.js`、`dist/outdoors.js`、`dist/art/` | 场景、人物、道具和绘图逻辑 |
| [人物、道具和场景下载目录](03-图片素材/EC-Assets-Collection/) | 47 位角色与备用立绘、四位留学生高清图集、道具工坊、分层场景和剧情原画 |
| [学习用品素材库](dist/art/props/school/) | 24 张透明道具图、缩略图和中英双语教学索引，含拼音、量词与例句 |
| `dist/cafe-menu.js`、`dist/cafe-names.js`、`dist/vendor/` | 咖啡店菜单、饮品词库、拼音库及其许可 |
| `dist/speech.js`、`dist/audio/` | 普通话语音和练习提示音 |
| `docs/` | 课程配图索引与历史项目笔记 |

## 维护课程和朗读

使用 Node.js 在仓库根目录运行。清单读取与网页相同的课程改写和角色分配。补录前先检查 [缺少录音的文本](tools/tts_missing.json)。

```sh
node tools/collect_texts.js
node tools/check_assets.js
node tools/test_speech.js
```

沿用原项目的 `tools/generate_tts.py` 可联网补录，需安装 edge-tts。它会读取 `tools/tts_texts.json` 并更新索引。补录完成后请再次运行上述命令，刷新缺项清单并检查资源。若仅核对课程、图片与语音索引，可在检查命令后加 `--index-only` 跳过 MP3 文件大小检查。
