# Maple English 🍁

在电脑上学加拿大生活英语、练听写、听新闻，还可以录下自己的发音，和示范逐句对比。**默认在本机朗读和评分，无需 API 密钥。**

## iPad 网页版

在 Safari 打开 [Maple English 网页版](https://clintsun1977.github.io/maple-english/)，输入名字，点「单词」即可听示范。点「显示答案」听例句，点「录音跟读」可检查发音，点「留白跟读」可不开麦自行练习。可在 Safari 里点分享，选择「添加到主屏幕」。无需电脑开机或 API 密钥。

- 默认美式女声 Bella，可在「设置」试听和切换六种美式、英式声音。电脑版和网页版共用 Kokoro-82M v1.0 及同一套英文读法。
- **第一次打开建议连 Wi-Fi。** 网页会自动在后台准备约 105 MB 的模型和运行文件，再保存约 24 MB 的课程示范。期间可以直接点播。首页和「设置 → 朗读设置」显示进度，看到「模型和课程示范已保存在这台设备」就配置好了。
- 同一浏览器再次打开会复用本机文件。1,030 条示范包括全部考场专栏的 Bella 词卡、例句和模拟对话。其他新句子或音色由设备现场合成，可能需要几秒，最近 80 条合成的教材音频会保留供复听。
- 打开网页仍需联网。清除网站数据、浏览器回收存储空间、使用无痕模式或更换设备时，可能需要重新配置。模型与课程示范按版本分别更新。
- **跟读评分单独准备。** 在「设置 → 录音跟读」点「提前下载跟读模型」，也可直接点例句下方的「录音跟读」。模型加载时只显示进度，不会打开录音面板或申请麦克风权限。就绪后再点一次开始录音。首次需额外下载约 450 MB，建议用 Wi-Fi。下载期间保持网页打开。中断后可重试，校验通过且已保存的分段会复用。只听示范时不会下载评分模型。
- 词卡例句、已学复习、听写答案和对话中自己的台词都可以录音。录音和识别留在当前设备。评分完成后会在后台准备反馈中可点读的词和短句，以及下一张卡的单词和例句。网页保留练习次数、得分和通过状态，关闭面板就清除录音。可选 Claude 讲解仍需电脑完整版。
- 首次加载以及长句分析需要一定时间，较旧平板可先关闭其他标签页。麦克风被禁用时，在 Safari 的网站设置中允许访问，再点「再读一次」。

## Windows 怎么开始

**第一次用，推荐只拿一个文件。** 在 [start.bat 页面](https://github.com/clintsun1977/maple-english/blob/main/start.bat) 点击「Download raw file」下载原文件，放在桌面，双击启动。也可以让家人直接把这个文件发给你。首次请保持联网，等程序自动安装到 `%LOCALAPPDATA%\Maple-English\app` 并打开学习页面。下次仍双击这一个文件。使用这种安装方式时，个人配置文件也放在该安装目录。

**网络慢或希望离线安装时，使用 Windows x64 完整包。**

1. 收到 `Maple-English-Windows-x64.zip` 后，右键选择 **全部解压**，把整个文件夹放到桌面。这个包已包含 Node.js、程序组件和语音模型。
2. 打开解压好的文件夹，**双击 `start.bat`**。如果只显示 `start`，请选择类型为「Windows 批处理文件」的那一项。
3. 等浏览器自动打开，输入名字开始学习。**练习时请保留启动窗口**，学完后关闭这个窗口，或在窗口内按 Ctrl+C。

两种方式都会在每次重新启动时检查 GitHub `main` 分支，准备好新版后自动切换。断网或更新失败时会尝试使用本机已装好的版本。程序还在运行时，重复双击只会重新打开页面。要立即检查更新，请先关闭启动窗口，再双击启动。

**没有收到 Windows 完整包？** 可以[下载最新源码 ZIP](https://github.com/clintsun1977/maple-english/archive/refs/heads/main.zip)，完整解压后按下表启动。源码包首次使用需要联网，启动脚本会自动准备组件、下载并校验约 543 MB 的语音模型。电脑上没有合适的 Node.js 时，脚本会在项目文件夹内下载便携版，不更改全局安装。

| 电脑 | 解压后如何启动 |
| --- | --- |
| Windows 10 / 11（x64 或 ARM64） | 双击 `start.bat` |
| Mac（Apple 芯片或 Intel） | 双击 `start.command`，也可以在项目目录运行 `bash start.sh` |
| Linux（x64 或 ARM64） | 在项目目录运行 `bash start.sh` |

### 启动或录音遇到问题

- 如果**没有自动打开页面**，请保留启动窗口，用新版 Chrome 访问 [http://localhost:8765/](http://localhost:8765/)。不要直接打开 `index.html`。浏览器负责显示页面和录音，本机程序负责合成与识别。服务异常时会提示重试，不会改用浏览器语音。
- **启动失败时**，请检查网络和磁盘空间，确认已完整解压到可写的文件夹。如果 Windows 提示语音引擎无法加载，请检查是否已安装 Microsoft Visual C++ 运行库。
- 如果**录不到声音**，请在浏览器和系统设置中允许使用麦克风。可在「设置 → 朗读设置」查看本机服务状态。
- 如果**找不到学习进度**，请用原来的浏览器、本机地址和名字登录。进度保存在当前浏览器中，更换电脑或浏览器前到「设置 → 数据 → 导出备份」，再到新设备「导入备份」。

## 怎样练发音

在「单词」里点「显示答案」，先听英文例句。轻点例句可重听，选「0.8× 慢听」可听清细节。想先自己练，点「留白跟读」，程序会示范、留时间给你读、再播放一遍，全程不打开麦克风。

1. 点 **录音跟读**，看到「正在录音」后读完整句。读完点「我读完了」，或停顿约 1.8 秒等它自动结束。每次最长 20 秒。
2. 看反馈里标出的单词和音标，点单词慢听，再用「听我的」和「原速示范」对比。一次只练一个音或一个停顿。
3. 点「再读一次」，比较这次和上次的结果。通过后点「完成」。已学复习、听写答案和口语对话中也能跟读。

「设置 → 朗读设置」可试听和切换音色。Bella（默认）和 Fenrir 偏日常美式口语，也有美式 Heart、Michael 和英式 Emma、George。词卡例句默认按 1× 原速播放，可改为跟随朗读语速。

### 怎样算通过

| 检查项 | 条件 |
| --- | --- |
| 音素 | 示范与录音的音素匹配至少 85%，没有明显的关键音混淆 |
| 词句 | 词句匹配至少 90%，且没有明显的漏读或多读 |
| 节奏 | 去掉首尾静音后，用时为示范的 75% 到 135%，句中半秒以上的停顿不多于示范 |

三项都满足才通过，句尾音调只作提示。同一次练习首次通过计入今日口语目标。

自动转写可能拼错单词，或把几个词听成一个词。程序会按顺序对照示范和录音中的发音，逐词复核。能从发音确认的词会计入词句分，页面会列出例子。想看识别器写下的文字，点「查看原始转写」。即使整句读全了，像 *three* 的 /θ/ 和 *tree* 的 /t/ 这样的关键音也会单独检查。

示范或音素信号不可靠时会提示「待复测」。如果转写和发音差异很大，又无法可靠定位到单词，本次词句暂不计分。可点「听我的」回听，再读一遍。模型会受口音、连读、专名及环境噪音影响，匹配分只用于跟读练习，不能衡量母语者水平。

## 学习内容

共有 6774 张单词卡、2015 条俗语、1004 句分级听写、100 段生活对话和 18 段考场模拟对话。「CBC 计划」提供新闻听力练习路线。

### 考官怎么问，学员怎么答

侧栏的 [枪牌](https://clintsun1977.github.io/maple-english/#firearms) 和 [CASI](https://clintsun1977.github.io/maple-english/#casi) 各有 9 个场景，每个场景 20 张词卡和 1 段 8 句的对话。专栏集中练习考官指令、追问和考生回答。原有课程术语与缩写仍可在「单词 → 我的词库」里查到。

1. 选一个场景，在「看词」模式中点英语例句，听带下划线的词在整句里怎么读。
2. 选「听整句」，先听懂要求，再点「显示答案」对照中文。展开「本组词句」可以搜索例句、逐句播放。
3. 点「模拟对话」，听考官提问，试着自己回答。点「示范」对照学员的回答，或选「整段播放」连续听。

在「单词」页选择专题即可集中练习，切回「综合练习」可继续复习各类单词。专题共用每天的新词目标，同形词的不同专题释义分别记录进度。「我的词库」支持按中英文或缩写全称搜索。

| 专题 | 词卡数 | 练习内容 |
| --- | ---: | --- |
| 加拿大枪牌 | 220 | [加拿大枪支安全课程](https://rcmp.ca/en/firearms/firearms-safety-training-transport-and-storage/safety-courses)基础词 40 张，另有考官口令、部件辨认、安全判断、保管与运输、确认与复述、[考前说明](https://clintsun1977.github.io/maple-english/#firearms/briefing)、看图比较、风险辨识、解释依据共 180 张 |
| 单板滑雪 · CASI | 240 | [CASI 一级教练课程](https://members.casi-acms.com/documents/LEVEL%201%20COURSE%20GUIDE_EN.pdf)基础词 60 张，另有示范指令、转弯细节、初学者试讲、地形与带队、观察纠错、[装备调整](https://clintsun1977.github.io/maple-english/#casi/equipment)、缆车动线、平衡示范、因材施教共 180 张 |
| 网络流行语 | 40 | 评论区、群聊和短视频里的表达与语气 |
| 网络缩写 | 40 | 英文全称、中文意思和聊天用法 |

考试专题使用原创英语例句，仅供语言学习，不含官方试题。

## 隐私与可选服务

默认使用 [Kokoro](https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX) 合成示范，用 [Wav2Vec2 英文识别](https://huggingface.co/Xenova/wav2vec2-base-960h) 核对词句，用 [Wav2Vec2 音素识别](https://huggingface.co/KXRM/wav2vec2-lv-60-espeak-cv-ft-onnx) 比较两段语音。网页版使用浏览器本机后台线程处理录音，电脑版只交给本机服务。重录或退出时释放录音，不写入学习档案。跟读历史记录练习次数、分数和是否通过。启动时会联网检查更新，安装或修复时会下载所需组件。

### 可选的 Claude 讲解

[Claude 模型 API](https://platform.claude.com/docs/en/models/overview) 提供文字建议。Claude 看不到录音，是否通过由本机判定。只在主动点击以下按钮时调用配置的 API，可能产生费用。

- 「发音提示 → 分析这句」发送英文原句，讲解重音、连读和语调。
- 「请 Claude 点评」还会发送本机识别文字、练习轮次、本次和上次词句匹配分、节奏数据及音素匹配结果，包含最多三处音素差异。

要启用时，参照 `.env.example` 在项目根目录的 `.env.local` 中填写 `ANTHROPIC_API_KEY`，保存后重启。默认使用 `claude-sonnet-5-6`，也可按账户权限设置 `ANTHROPIC_MODEL=claude-haiku-5-5`。自有网关可通过 `ANTHROPIC_MESSAGES_URL` 指定完整的 HTTPS 地址，需支持 Anthropic Messages、`x-api-key` 及[结构化输出](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)。

密钥仅供本机服务使用，不要添加 `VITE_` 前缀或将 `.env.local` 打包、提交或分享。同一台电脑上的不同学习档案共用这套接口和额度。

### 可选的外部朗读

默认 `TTS_PROVIDER=kokoro`。如需使用 Azure、ElevenLabs 或兼容的语音合成服务，参照 `.env.example` 配置 `.env.local` 并重启。每次打开页面后都要在设置里明确选用外部服务。启用后，服务方会收到朗读文本，包括自动播放的例句和自定义生词，可能产生费用。

## 开发与打包

开发环境使用 Node.js 22.12+ 和 npm，推荐 Node.js 24。请先停止占用 8765 端口的服务。在项目根目录运行以下命令，开发时使用本地源码。

```sh
npm ci
npm run setup:all
npm run dev
```

### 构建和验证网页版

运行 `npm run setup:all` 和 `npm run build:pages`，将静态页面、语音工作线程、运行库和校验后的同版模型输出到 `.packaging/pages/`。推送到 main 后由 `.github/workflows/pages.yml` 发布，不把模型本身提交到 Git。维护预合成示范时在 Mac 上运行 `node scripts/generate-web-clips.js`。电脑端直接从 `server/recordings/` 播放，录音评分仍使用原始 WAV。网页构建会另外生成按版本缓存的整套音频和索引。

运行 `node tests/pages-browser.js` 用 Chrome 测试构建结果，设置 `MAPLE_WEBKIT=1` 可用已安装的 Playwright WebKit 测试。测试会实际播放音频，检查新句合成、切换音色、复听以及刷新后模型和例句缓存是否命中。另用 `node tests/web-shadow-browser.js` 验证录音评分、错误示例、重试、权限和模型复用，输入使用课程音轨，不会调用真实麦克风。两项测试可追加网页正式地址验证线上发布。

### 在 Mac 上制作 Windows x64 完整包

```sh
python3 scripts/package-windows.py
```

生成 `portable/Maple-English-Windows-x64.zip` 后，把整个 ZIP 发给使用者。包内含 Windows 版 Node.js、运行依赖、已构建的界面和三套模型。收件人完整解压后双击 `start.bat` 即可。`portable/`、`.packaging/`、`.runtime/`、`.models/`、`.updates/`、`node_modules/` 和 `dist/` 均为本机生成文件，不提交到 Git。

| 命令 | 用途 |
| --- | --- |
| `npm start` | 运行正式启动流程，检查 `main`、准备组件、启动本机服务 |
| `npm run setup:all` | 下载缺失的模型并按固定版本、文件大小和 SHA-256 校验 |
| `npm run check` | 运行 ESLint、Node 单元测试和生产构建 |
| `npm run test:browser` | 使用本机 Chrome 和临时用户验证界面，使用合成音轨测试跟读，无需真实麦克风 |
| `node tests/shadow-calibration.js` | 用两种本机音色测试转写错误、漏读、重复、替换单词和读错句子的评分 |
| `npm run format` | 用 Prettier 格式化应用和工具代码 |
| `node build_pdf.js sample` | 生成样本 PDF，`full` 导出完整词库，`idioms` 导出俗语及来源 |

### 模块说明

| 路径 | 职责 |
| --- | --- |
| `start.bat`、`start.command`、`start.sh` | 选择或准备本机 Node.js，调用 `scripts/launch.js` |
| `scripts/update.js`、`scripts/install.js` | 检查 `main`，将更新放入 `.updates/`，准备成功后切换，保留随包源码 |
| `src/main.js`、`src/core/` | 入口、导航、用户档案、本地存储、布局和日期 |
| `src/features/` | 首页、登录、设置、听写、口语和词卡练习 |
| `src/features/vocabulary/` | 词库分组、间隔复习、词卡渲染、生词和已学列表 |
| `src/features/shadow/` | 麦克风、词句和音素对齐、节奏分析、反馈及重试 |
| `src/content/` | 词卡、俗语、听写和对话的独立数据模块及解析函数 |
| `src/views/`、`styles/` | 各页面的 HTML 片段和样式 |
| `src/speech/` | 朗读调度、播放和音频缓存 |
| `server/` | 本机页面服务、模型推理、音素定位及可选外部接口 |
| `tests/` | 单元测试和浏览器测试 |

新增专题时，在 `src/content/vocabulary/topics/` 新建词卡模块，按现有格式调用 `parseCards`，在 `src/content/topics.js` 添加分类名，并在 `src/content/vocabulary/index.js` 的 `cardSets` 中注册。专题 ID 和英文词面一起标识进度，改名时要考虑旧记录迁移。同步更新 `tests/content.test.js` 中的预期数量。
