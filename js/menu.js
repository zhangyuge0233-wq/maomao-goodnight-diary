(function () {
  "use strict";

  const MENU_CONFIG = {
    // 1. 在这里修改游戏标题
    title: "毛毛的晚安日记",

    // 2. 在这里添加/替换背景序列帧图片路径
    // framePath 可以写成 "assets/menu_bg/frame_{index}.png"
    // {index} 会自动替换为 0001、0002、0003 ...
    background: {
      frameCount: 6,
      frameRate: 2,
      framePath: "assets/menu_bg/frame_{index}.png",
      startIndex: 1,
      indexPadding: 4,
    },

    // 3. 在这里修改按钮文字
    buttons: {
      start: "开始游戏",
      settings: "设置",
      exit: "退出游戏",
    },

    // 选项按钮文案在这里修改，素材仍然用 choice-a / choice-b / choice-c / choice-d
    choices: {
      a: "再睡五分钟",
      b: "立刻起床",
      c: "选项 C",
      d: "选项 D",
    },

    scene2Choices: {
      step05: {
        a: "留下加班",
        b: "准点下班",
      },
    },

    scene3Choices: {
      step05: {
        a: "继续干活",
        b: "当没看见",
      },
    },

    // 选项点击后的结果弹窗内容在这里修改：
    // text：结果弹窗文案
    // changes：四个状态变化数值，正数会显示 +，负数会显示 -
    // illustration：这个选项结果弹窗上方插图
    // nextScene：点击“确定”后跳转的下一场景图片/GIF地址，留空则走 scenes.nextScene
    choiceResults: {
      a: {
        text: "毛毛把闹钟按掉，重新缩回被窝。被子很暖，窗外的光也很轻。她真的只是想再睡五分钟。可五分钟之后，又过了五分钟。等她猛地睁开眼，手机屏幕上已经堆满了未读消息。“毛毛人呢？”“评审已经开始了。”“客户在线上等。”",
        illustration: "assets/ui/story/result-scene-2-b.png?v=20260701-1746",
        changes: {
          stamina: 10,
          money: 0,
          mood: 5,
          inspiration: -5,
        },
        nextScene: "",
        ending: "sleepLate",
      },
      b: {
        text: "毛毛艰难地从被窝里爬起来。虽然整只猫还没完全开机，但她成功赶上了今天的第一场战斗。",
        illustration: "assets/ui/story/result-scene-2-a.png?v=20260701-1746",
        changes: {
          stamina: -5,
          money: 0,
          mood: -5,
          inspiration: 5,
        },
        nextScene: "",
        continues: true,
      },
      c: {
        text: "这个选择还没有写结果，可以在 MENU_CONFIG.choiceResults.c 里补上。",
        changes: {
          stamina: 0,
          money: 0,
          mood: 0,
          inspiration: 0,
        },
        nextScene: "",
        ending: "earlyEnd",
      },
      d: {
        text: "这个选择还没有写结果，可以在 MENU_CONFIG.choiceResults.d 里补上。",
        changes: {
          stamina: 0,
          money: 0,
          mood: 0,
          inspiration: 0,
        },
        nextScene: "",
        ending: "earlyEnd",
      },
    },

    // 场景2选项点击后的结果弹窗内容在这里修改
    scene2ChoiceResults: {
      a: {
        text: "毛毛重新打开设计文件。她把零散的意见一条条整理出来，把互相冲突的需求标上备注，再把页面从头到尾改了一遍。窗外天色慢慢暗下来。办公室的人越来越少，只有毛毛的屏幕还亮着。方案终于发出去了。但毛毛的电量，也快见底了。",
        illustration: "assets/ui/story/result-scene-3-a.png?v=20260701-1746",
        changes: {
          stamina: -25,
          money: 100,
          mood: -15,
          inspiration: 10,
        },
        nextScene: "",
        continues: true,
      },
      b: {
        text: "毛毛合上电脑，背起包。她第一次在天还没完全黑的时候离开公司。晚风吹过来，她忽然觉得自己像一只重新属于自己的猫。路边的灯亮起来，便利店里飘出热关东煮的味道。毛毛想，也许今天早点回家，并不是一件坏事。",
        illustration: "assets/ui/story/result-scene-3-b.png?v=20260701-1746",
        changes: {
          stamina: 15,
          money: -400,
          mood: 20,
          inspiration: -5,
        },
        nextScene: "",
        ending: "earlyEnd",
      },
    },

    // 场景3选项点击后的结果弹窗内容在这里修改
    scene3ChoiceResults: {
      a: {
        text: "毛毛重新打开电脑。房间里的灯很暖，但屏幕光还是冷冷的。她把按钮位置调好，把说明文案改短，把页面状态重新导出。凌晨，文件终于发出去了。毛毛趴在桌上，尾巴都不想动了。她看着发送成功的提示，感觉自己也像一个被导出过很多次的文件。",
        illustration: "assets/ui/story/result-scene-3-a.png?v=20260701-1746",
        changes: {
          stamina: 0,
          money: 0,
          mood: 0,
          inspiration: 0,
        },
        nextScene: "",
        continues: true,
        ending: "final",
      },
      b: {
        text: "毛毛把手机扣在桌上。她去洗了一个热水澡，吃了点热乎的东西。那一晚，她没有打开电脑，没有导出文件，也没有再看工作群。",
        illustration: "assets/ui/story/result-scene-3-b.png?v=20260701-1746",
        changes: {
          stamina: 0,
          money: 0,
          mood: 0,
          inspiration: 0,
        },
        nextScene: "",
        ending: "scene3End",
      },
    },

    // UI 图片素材位置：
    // 标题图片：assets/ui/title-logo.png
    // 开始游戏：assets/ui/start-button.png
    // 设置：assets/ui/settings-button.png
    // 退出游戏：assets/ui/exit-button.png
    uiImages: {
      title: "assets/ui/title-logo.png",
      buttons: {
        start: "assets/ui/start-button.png",
        settings: "assets/ui/settings-button.png?v=20260630-settings",
        exit: "assets/ui/exit-button.png",
      },
      // 点击“退出游戏”后弹出的照片放这里
      exitPhoto: "assets/ui/exit-photo.png?v=20260701-1849",
      story: {
        dialogueBox: "assets/ui/story/dialogue-box.png?v=20260630-dialogue",
        speakerPortrait: "assets/ui/story/speaker-portrait.png?v=20260630-dialogue",
        speakerName: "assets/ui/story/speaker-name.png?v=20260630-dialogue",
        diary: "assets/ui/story/action-diary.png",
        settings: "assets/ui/story/action-settings.png?v=20260630-settings",
        musicOn: "assets/ui/story/action-music-on.png?v=20260630-2320",
        musicOff: "assets/ui/story/action-music-off.png?v=20260630-2320",
        diaryPopup: "assets/ui/story/diary-popup.png?v=20260630-diary",
        diaryClose: "assets/ui/story/diary-close.png",
        choiceA: "assets/ui/story/choice-a.png?v=20260630-choice-2",
        choiceB: "assets/ui/story/choice-b.png?v=20260630-choice-2",
        choiceC: "assets/ui/story/choice-c.png",
        choiceD: "assets/ui/story/choice-d.png",
        // 选择结果弹窗素材放这里：
        // 弹窗底框：assets/ui/story/result-panel.png
        // 默认长文案上方插画：assets/ui/story/result-illustration.png
        // B选项插画：assets/ui/story/result-illustration-b.png
        // 状态变化底板：assets/ui/story/result-stat-panel.png
        // 确定按钮底图：assets/ui/story/result-confirm.png
        resultPanel: "assets/ui/story/result-panel.png?v=20260630-2256",
        resultIllustration: "assets/ui/story/result-illustration.png?v=20260630-2305",
        resultStatPanel: "assets/ui/story/result-stat-panel.png",
        resultConfirm: "assets/ui/story/result-confirm.png?v=20260630-2239",
      },
      narration: {
        // 前面分镜旁白框统一使用这个素材
        box: "assets/ui/story/dialogue-box.png?v=20260630-dialogue",
      },
      endings: {
        // 结局全屏图片素材放这里：assets/endings/
        normal: "assets/endings/ending-normal.png?v=20260701-1806",
        final: "assets/endings/ending-final.png?v=20260701-1806",
        restartButton: "assets/endings/restart-button.png?v=20260701-1822",
      },
      status: {
        // 用户状态栏素材放这里：assets/ui/status/
        panel: "assets/ui/status/status-panel.png?v=20260630-status",
        stamina: {
          label: "体力",
          value: 80,
          max: 100,
          icon: "assets/ui/status/status-stamina-icon.png?v=20260630-status",
          color: "#8aaa57",
        },
        money: {
          label: "金钱",
          value: 1200,
          max: 2000,
          icon: "assets/ui/status/status-money-icon.png?v=20260630-status",
          color: "#d99a38",
        },
        mood: {
          label: "心情",
          value: 75,
          max: 100,
          icon: "assets/ui/status/status-mood-icon.png?v=20260630-status",
          color: "#d46f55",
        },
        inspiration: {
          label: "灵感",
          value: 60,
          max: 100,
          icon: "assets/ui/status/status-inspiration-icon.png?v=20260630-status",
          color: "#73a6bf",
        },
      },
    },

    // 背景音乐位置：assets/audio/Moonlit Window Song.mp3
    audio: {
      bgmPath: "assets/audio/Moonlit Window Song.mp3?v=20260629-2153",
      volume: 0.45,
      // 场景2背景音乐位置：assets/audio/scene-2-bgm.mp3
      scene2BgmPath: "assets/audio/scene-2-bgm.mp3?v=20260701-1312",
      scene2Volume: 0.45,
      // 场景3背景音乐位置：assets/audio/scene-3-bgm.mp3
      scene3BgmPath: "assets/audio/scene-3-bgm.mp3?v=20260701-1755",
      scene3Volume: 0.45,
      // 结局背景音乐位置：assets/audio/ending-bgm.mp3，两个结局都使用这一首
      endingBgmPath: "assets/audio/ending-bgm.mp3?v=20260701-1843",
      endingVolume: 0.45,
      // 分镜4闹铃响起时，背景音乐压低到原音量的 50%
      scene04BgmVolumeScale: 0.5,
      // 分镜4闹铃音效位置：assets/audio/alarm-clock.mp3
      alarmPath: "assets/audio/alarm-clock.mp3?v=20260701-1250",
      // 闹铃音量，0.8 表示原音量的 80%
      alarmVolume: 0.8,
      iconOn: "assets/ui/music-on.png",
      iconOff: "assets/ui/music-off.png",
    },

    scenes: {
      scene02: "assets/scenes/scene-02/scene.gif",
      scene03: "assets/scenes/scene-03/scene.gif",
      scene04: "assets/scenes/scene-04/scene.gif",
      // 场景2分镜素材放这里
      scene2Step01: "assets/scenes/scene-2-01/scene.gif?v=20260701-1317",
      scene2Step02: "assets/scenes/scene-2-02/scene.gif?v=20260701-1336",
      scene2Step03: "assets/scenes/scene-2-03/scene.gif?v=20260701-1341",
      scene2Step04: "assets/scenes/scene-2-04/scene.gif?v=20260701-1346",
      scene2Step05: "assets/scenes/scene-2-05/scene.gif?v=20260701-1421",
      // 场景3分镜素材放这里
      scene3Step01: "assets/scenes/scene-3-01/scene.gif?v=20260701-1509",
      scene3Step02: "assets/scenes/scene-3-02/scene.gif?v=20260701-1516",
      scene3Step03: "assets/scenes/scene-3-03/scene.gif?v=20260701-1520",
      scene3Step04: "assets/scenes/scene-3-04/scene.gif?v=20260701-1524",
      scene3Step05: "assets/scenes/scene-3-05/scene.gif?v=20260701-1531",
      // 点击结果弹窗“确定”后的下一场景素材地址放这里
      nextScene: "assets/scenes/scene-2-01/scene.gif?v=20260701-1317",
      scene2Step01DurationMs: 3000,
      scene2StepDurationMs: 3000,
      scene3Step01DurationMs: 3000,
      scene3StepDurationMs: 3000,
    },

    narration: {
      autoAdvanceMs: 3000,
      steps: [
        {
          scene: null,
          text: "夜深了，整座城市都睡着了，毛毛家的小阁楼灯还亮着～",
        },
        {
          scene: "scene02",
          text: "毛毛正对着电脑忙碌着什么，仿佛今晚永远没有下班～",
        },
        {
          scene: "scene03",
          text: "窗外的风吹进来，天色一点点变亮，闹钟轻轻响起，新的一天开始了～",
        },
      ],
    },

    endings: {
      normal: {
        text: "毛毛因工作态度不够积极，重要需求不再分配给她，会议里也很少被提及，即便依旧照常做设计改页面，她也清楚自己渐渐被团队边缘化，最后丢了工作，离职当天收拾好随身物品慢慢走出公司，这座承载她无数加班日夜的城市依旧灯火通明，毛毛回望后低头继续往前走。",
      },
      final: {
        text: "凌晨毛毛发完终版文件，页面顺利上线，老板回复辛苦了效果不错，她本该开心，却只剩满身疲惫，此后她依旧每日早起开会改需求，夜里回家还要处理工作，收入略有上涨，身心却日渐耗竭，灵感沦为被工作压榨后的残存本能，某天清晨她通勤途中收到加急改稿消息，正要回复时眼前一黑晕倒在路上，工作群难得安静了片刻。",
      },
    },

    scene2Narration: {
      step01: "清晨的阳光爬进浴室，毛毛一边刷牙一边发呆，脑子里已经开始排今天的需求清单。",
      step02: "她背起装满电脑和草稿本的小包，沿着熟悉的屋顶小路，慢慢走向新一天的工作。",
      step03: "猫猫公司的大楼在阳光里闪闪发亮，毛毛深吸一口气，告诉自己：今天也要努力不被需求打倒。",
      step04: "早会开始了，毛毛认真讲着自己的设计方案，虽然肚子还没吃饱，但思路已经被迫营业。",
      step05:
        "上午评审后页面一堆修改需求，各种矛盾要求让毛毛倍感疲惫。到六点下班时间，方案却还没改完，她纠结要不要留下来加班。",
    },

    scene3Narration: {
      step01: "晚上十点，猫猫公司终于熄了一半的灯，毛毛拖着小包走出来，感觉自己也快没电了。",
      step02: "回家的路安静得只剩下风声，毛毛慢慢走着，连尾巴都懒得再晃一下。",
      step03: "推开家门，毛毛抬头看了看屋里的暖光，心里想着：终于可以休息了吧。",
      step04: "可刚坐到电脑前，她还是下意识打开了文件，屏幕上的待办清单像小山一样排着队。",
      step05:
        "深夜到家，洗漱床铺都已备好，刚放下包就收到加班改稿的消息，她只想无视，却明白一开电脑又要熬夜。",
    },
  };

  const state = {
    currentFrame: 0,
    timerId: null,
    activeFrameIndex: 0,
    animationEnabled: true,
    sequenceAvailable: true,
    framePaths: [],
    frameElements: [],
    loadToken: 0,
    musicEnabled: true,
    storyTimerIds: [],
    activeStoryIndex: 0,
    storySequenceTimerId: null,
    storySequenceFrame: 0,
    storySequenceFrames: [],
    narrationIndex: 0,
    narrationTimerId: null,
    pendingChoiceResult: null,
    activeBgm: "scene1",
    scene2TimerId: null,
    scene3TimerId: null,
    currentInteractiveScene: null,
  };

  const titleEl = document.querySelector("#gameTitle");
  const titleImageEl = document.querySelector("#gameTitleImage");
  const menuScene = document.querySelector(".menu-scene");
  const menuContent = document.querySelector(".menu-content");
  const sequenceBackground = document.querySelector(".sequence-background");
  const storySceneImages = document.querySelectorAll(".story-scene-image");
  const storyScenePoster = document.querySelector("#storyScenePoster");
  const storyUi = document.querySelector("#storyUi");
  const narrationUi = document.querySelector("#narrationUi");
  const narrationText = document.querySelector("#narrationText");
  const narrationBox = document.querySelector(".narration-box");
  const narrationBoxImage = document.querySelector("#narrationBoxImage");
  const dialogueText = document.querySelector("#dialogueText");
  const choicePanel = document.querySelector(".choice-panel");
  const choiceButtons = document.querySelectorAll(".choice-button");
  const choiceResultPanel = document.querySelector("#choiceResultPanel");
  const choiceResultCard = document.querySelector(".choice-result-card");
  const choiceResultPanelImage = document.querySelector("#choiceResultPanelImage");
  const choiceResultIllustration = document.querySelector("#choiceResultIllustration");
  const choiceResultText = document.querySelector("#choiceResultText");
  const choiceResultStats = document.querySelector("#choiceResultStats");
  const choiceResultConfirm = document.querySelector("#choiceResultConfirm");
  const choiceResultConfirmImage = document.querySelector("#choiceResultConfirmImage");
  const storySettingsButton = document.querySelector("[data-story-settings]");
  const storySettingsMenu = document.querySelector("#storySettingsMenu");
  const storySettingsMenuButtons = document.querySelectorAll("[data-story-setting-action]");
  const statusItems = document.querySelectorAll(".status-item");
  const dialogueBox = document.querySelector(".dialogue-box");
  const dialogueBoxImage = document.querySelector("#dialogueBoxImage");
  const speakerPortraitImage = document.querySelector("#speakerPortraitImage");
  const speakerName = document.querySelector(".speaker-name");
  const speakerNameImage = document.querySelector("#speakerNameImage");
  const settingsPanel = document.querySelector("#settingsPanel");
  const closeSettingsButton = document.querySelector("#closeSettings");
  const diaryButton = document.querySelector(".story-diary-top");
  const diaryPanel = document.querySelector("#diaryPanel");
  const closeDiaryButton = document.querySelector("#closeDiary");
  const diaryPopupImage = document.querySelector("#diaryPopupImage");
  const diaryCloseImage = document.querySelector("#diaryCloseImage");
  const exitPhotoPanel = document.querySelector("#exitPhotoPanel");
  const exitPhotoButton = document.querySelector("#exitPhotoButton");
  const exitPhotoImage = document.querySelector("#exitPhotoImage");
  const animationToggle = document.querySelector("#animationToggle");
  const warmLightToggle = document.querySelector("#warmLightToggle");
  const musicSettingToggle = document.querySelector("#musicSettingToggle");
  const exitMessage = document.querySelector("#exitMessage");
  const menuBgm = document.querySelector("#menuBgm");
  const alarmSfx = document.querySelector("#alarmSfx");
  const scene2Bgm = document.querySelector("#scene2Bgm");
  const scene3Bgm = document.querySelector("#scene3Bgm");
  const endingBgm = document.querySelector("#endingBgm");
  const musicToggle = document.querySelector("#musicToggle");
  const musicToggleImage = document.querySelector("#musicToggleImage");
  const endingScene = document.querySelector("#endingScene");
  const endingImage = document.querySelector("#endingImage");
  const endingText = document.querySelector("#endingText");
  const endingRestart = document.querySelector("#endingRestart");
  const endingRestartImage = document.querySelector("#endingRestartImage");
  const endingRestartText = document.querySelector(".ending-restart-text");
  const buttons = document.querySelectorAll(".paper-button");

  function setupMenuText() {
    titleEl.querySelector(".title-text").textContent = MENU_CONFIG.title;
    titleImageEl.alt = MENU_CONFIG.title;
    useImageIfAvailable(titleImageEl, MENU_CONFIG.uiImages.title, () => {
      titleEl.classList.add("has-image");
    });

    buttons.forEach((button) => {
      const action = button.dataset.action;
      if (MENU_CONFIG.buttons[action]) {
        const buttonText = button.querySelector(".button-text");
        const buttonImage = button.querySelector(".button-image");

        buttonText.textContent = MENU_CONFIG.buttons[action];
        button.setAttribute("aria-label", MENU_CONFIG.buttons[action]);

        useImageIfAvailable(buttonImage, MENU_CONFIG.uiImages.buttons[action], () => {
          button.classList.add("has-image");
        });
      }
    });

    useImageIfAvailable(exitPhotoImage, MENU_CONFIG.uiImages.exitPhoto, () => {
      exitPhotoButton.classList.add("has-image");
    });

    useImageIfAvailable(endingRestartImage, MENU_CONFIG.uiImages.endings.restartButton, () => {
      endingRestart.classList.add("has-image");
    });
  }

  function setupStoryUiImages() {
    const storyImages = MENU_CONFIG.uiImages.story;

    useImageIfAvailable(dialogueBoxImage, storyImages.dialogueBox, () => {
      dialogueBox.style.setProperty("--dialogue-box-image-url", `url("${storyImages.dialogueBox}")`);
      dialogueBox.style.setProperty("--dialogue-slice-image-url", `url("${storyImages.dialogueBox}")`);
      dialogueBox.classList.add("has-image");
    });

    useImageIfAvailable(speakerPortraitImage, storyImages.speakerPortrait);

    useImageIfAvailable(speakerNameImage, storyImages.speakerName, () => {
      speakerName.classList.add("has-image");
    });

    useImageIfAvailable(diaryPopupImage, storyImages.diaryPopup);
    useImageIfAvailable(diaryCloseImage, storyImages.diaryClose, () => {
      closeDiaryButton.classList.add("has-image");
    });

    useImageIfAvailable(choiceResultPanelImage, storyImages.resultPanel, () => {
      choiceResultCard.classList.add("has-image");
    });
    useImageIfAvailable(choiceResultConfirmImage, storyImages.resultConfirm, () => {
      choiceResultConfirm.classList.add("has-image");
    });

    document.querySelectorAll("[data-story-image]").forEach((button) => {
      const imageKey = button.dataset.storyImage;
      const imageEl = button.querySelector(".story-button-image");
      const imageSrc = storyImages[imageKey];

      useImageIfAvailable(imageEl, imageSrc, () => {
        button.classList.add("has-image");
      });
    });

    setChoiceLabels(MENU_CONFIG.choices);
  }

  function setChoiceLabels(choiceMap = MENU_CONFIG.choices) {
    choiceButtons.forEach((button) => {
      const choiceKey = button.dataset.choice;
      const buttonText = button.querySelector(".story-button-text");
      const choiceText = choiceMap[choiceKey];

      if (choiceText) {
        button.hidden = false;
        buttonText.textContent = choiceText;
        button.setAttribute("aria-label", choiceText);
      } else {
        button.hidden = true;
      }
    });
  }

  function setupNarrationUiImages() {
    const narrationImages = MENU_CONFIG.uiImages.narration;

    useImageIfAvailable(narrationBoxImage, narrationImages.box, () => {
      narrationBox.style.setProperty("--dialogue-slice-image-url", `url("${narrationImages.box}")`);
      narrationBox.classList.add("has-image");
    });
  }

  function setupStatusBar() {
    const statusConfig = MENU_CONFIG.uiImages.status;

    statusItems.forEach((item) => {
      const statusKey = item.dataset.status;
      const config = statusConfig[statusKey];
      if (!config) return;

      const label = item.querySelector(".status-label");
      const value = item.querySelector(".status-value");
      const meterFill = item.querySelector(".status-meter-fill");
      const iconImage = item.querySelector(".status-icon-image");
      const panelImage = item.querySelector(".status-panel-image");
      const displayValue = config.max ? `${config.value}/${config.max}` : String(config.value);
      const percent = config.max ? Math.max(0, Math.min(100, (config.value / config.max) * 100)) : 100;

      label.textContent = config.label;
      value.textContent = displayValue;
      item.setAttribute("aria-label", `${config.label} ${displayValue}`);
      item.style.setProperty("--status-percent", `${percent}%`);
      item.style.setProperty("--status-color", config.color);

      useImageIfAvailable(iconImage, config.icon);
      useImageIfAvailable(panelImage, statusConfig.panel, () => {
        item.classList.add("has-panel-image");
      });
    });
  }

  function formatChangeValue(value) {
    if (value > 0) return `+${value}`;
    return String(value);
  }

  function renderChoiceResultStats(changes) {
    const statusConfig = MENU_CONFIG.uiImages.status;
    const resultStatPanelSrc = MENU_CONFIG.uiImages.story.resultStatPanel;
    choiceResultStats.innerHTML = "";

    ["stamina", "money", "mood", "inspiration"].forEach((statusKey) => {
      const status = statusConfig[statusKey];
      if (!status) return;

      const change = Number(changes[statusKey] || 0);
      const item = document.createElement("div");
      item.className = "choice-result-stat";
      item.dataset.change = change > 0 ? "up" : change < 0 ? "down" : "same";

      if (resultStatPanelSrc) {
        const panel = document.createElement("img");
        panel.className = "choice-result-stat-panel-image";
        panel.alt = "";
        panel.onload = () => item.classList.add("has-image");
        panel.onerror = () => panel.remove();
        panel.src = resultStatPanelSrc;
        item.appendChild(panel);
      }

      const icon = document.createElement("img");
      icon.className = "choice-result-stat-icon";
      icon.alt = "";
      icon.src = status.icon;

      const label = document.createElement("span");
      label.className = "choice-result-stat-label";
      label.textContent = status.label;

      const value = document.createElement("span");
      value.className = "choice-result-stat-value";
      value.textContent = formatChangeValue(change);

      item.append(icon, label, value);
      choiceResultStats.appendChild(item);
    });
  }

  function showChoiceResult(choiceKey) {
    const resultMap = getChoiceResultMap();
    const result = resultMap[choiceKey];
    if (!result) return;

    state.pendingChoiceResult = result;
    dialogueBox.classList.add("is-result-open");
    choicePanel.classList.add("is-hidden");
    choiceResultText.textContent = result.text;
    updateChoiceResultIllustration(result.illustration || MENU_CONFIG.uiImages.story.resultIllustration);
    renderChoiceResultStats(result.changes || {});
    applyStatusChanges(result.changes || {});
    choiceResultPanel.classList.add("is-visible");
    choiceResultPanel.setAttribute("aria-hidden", "false");
  }

  function getChoiceResultMap() {
    if (state.currentInteractiveScene === "scene2") return MENU_CONFIG.scene2ChoiceResults;
    if (state.currentInteractiveScene === "scene3") return MENU_CONFIG.scene3ChoiceResults;
    return MENU_CONFIG.choiceResults;
  }

  function updateChoiceResultIllustration(src) {
    choiceResultIllustration.classList.remove("is-visible");
    choiceResultIllustration.removeAttribute("src");
    useImageIfAvailable(choiceResultIllustration, src, () => {
      choiceResultIllustration.classList.add("is-visible");
    });
  }

  function applyStatusChanges(changes) {
    const statusConfig = MENU_CONFIG.uiImages.status;

    Object.entries(changes || {}).forEach(([statusKey, change]) => {
      const status = statusConfig[statusKey];
      if (!status) return;

      const nextValue = status.value + Number(change || 0);
      if (statusKey === "money") {
        status.value = Math.max(0, nextValue);
      } else {
        status.value = Math.max(0, Math.min(status.max, nextValue));
      }
    });

    setupStatusBar();
  }

  function hideChoiceResult() {
    choiceResultPanel.classList.remove("is-visible");
    choiceResultPanel.setAttribute("aria-hidden", "true");
  }

  function enterNextSceneAfterChoice() {
    const result = state.pendingChoiceResult;
    const explicitNextScene = result?.nextScene;

    state.pendingChoiceResult = null;
    hideChoiceResult();

    if (!result?.continues) {
      showEnding(result?.ending || "earlyEnd");
      return;
    }

    if (result.ending) {
      showEnding(result.ending);
      return;
    }

    if (explicitNextScene) {
      enterScene2(explicitNextScene);
      return;
    }

    if (state.currentInteractiveScene === "scene2") {
      enterScene3();
      return;
    }

    if (MENU_CONFIG.scenes.nextScene) {
      enterScene2(MENU_CONFIG.scenes.nextScene);
      return;
    }

    dialogueBox.classList.remove("is-result-open");
    choicePanel.classList.remove("is-hidden");
    showToast("确定按钮已触发。下一场景素材放到 MENU_CONFIG.scenes.nextScene 后就会跳转。");
  }

  function showEnding(endingKey = "earlyEnd") {
    const normalizedEndingKey = endingKey === "final" ? "final" : "normal";
    const ending = MENU_CONFIG.endings[normalizedEndingKey];
    const imageSrc = MENU_CONFIG.uiImages.endings[normalizedEndingKey];

    switchToEndingBgm();
    clearNarrationTimer();
    clearScene2Timer();
    clearScene3Timer();
    stopAlarmSfx();
    closeStorySettingsMenu();
    hideChoiceResult();
    hideInteractiveUi();
    narrationUi.classList.remove("is-visible");
    narrationUi.setAttribute("aria-hidden", "true");

    endingText.textContent = ending.text;
    endingRestartText.textContent = normalizedEndingKey === "final" ? "游戏结束" : "重新开始";
    endingRestart.setAttribute("aria-label", normalizedEndingKey === "final" ? "游戏结束，回到首页" : "重新开始");
    endingImage.onerror = () => {
      endingImage.removeAttribute("src");
    };
    endingImage.src = imageSrc;
    endingScene.classList.add("is-visible");
    endingScene.setAttribute("aria-hidden", "false");
  }

  function restartGame() {
    window.location.reload();
  }

  function showInteractiveUi(sceneKey = null) {
    state.currentInteractiveScene = sceneKey;
    menuScene.classList.add("is-interactive-scene");
    storyUi.setAttribute("aria-hidden", "false");
  }

  function resetDialogueChoices() {
    dialogueBox.classList.remove("is-result-open");
    choicePanel.classList.remove("is-hidden");
  }

  function showCutsceneNarration(text) {
    if (!text) {
      hideCutsceneNarration();
      return;
    }

    narrationText.textContent = text;
    narrationUi.classList.add("is-visible");
    narrationUi.setAttribute("aria-hidden", "false");
  }

  function hideCutsceneNarration() {
    narrationUi.classList.remove("is-visible");
    narrationUi.setAttribute("aria-hidden", "true");
  }

  function hideInteractiveUi() {
    closeStorySettingsMenu();
    state.currentInteractiveScene = null;
    menuScene.classList.remove("is-interactive-scene");
    storyUi.setAttribute("aria-hidden", "true");
  }

  function enterScene2(firstSceneSrc = MENU_CONFIG.scenes.scene2Step01) {
    stopAlarmSfx();
    switchToScene2Bgm();
    hideInteractiveUi();
    clearScene2Timer();
    clearScene3Timer();

    preloadScene2Steps(firstSceneSrc).then(() => {
      showStoryScene(firstSceneSrc, () => {
        showCutsceneNarration(MENU_CONFIG.scene2Narration.step01);
        queueScene2Steps(0);
      });
    });
  }

  function preloadScene2Steps(firstSceneSrc) {
    return Promise.all([firstSceneSrc, ...getScene2Steps()].map(preloadStoryScene));
  }

  function getScene2Steps() {
    return [
      MENU_CONFIG.scenes.scene2Step02,
      MENU_CONFIG.scenes.scene2Step03,
      MENU_CONFIG.scenes.scene2Step04,
      MENU_CONFIG.scenes.scene2Step05,
    ].filter(Boolean);
  }

  function queueScene2Steps(stepIndex) {
    const steps = getScene2Steps();
    const nextStep = steps[stepIndex];
    if (!nextStep) return;

    state.scene2TimerId = window.setTimeout(() => {
      showStoryScene(nextStep, () => {
        if (nextStep === MENU_CONFIG.scenes.scene2Step05) {
          hideCutsceneNarration();
          dialogueText.textContent = MENU_CONFIG.scene2Narration.step05;
          setChoiceLabels(MENU_CONFIG.scene2Choices.step05);
          resetDialogueChoices();
          showInteractiveUi("scene2");
          return;
        }

        showCutsceneNarration(MENU_CONFIG.scene2Narration[`step${String(stepIndex + 2).padStart(2, "0")}`]);
        queueScene2Steps(stepIndex + 1);
      });
      state.scene2TimerId = null;
    }, stepIndex === 0 ? MENU_CONFIG.scenes.scene2Step01DurationMs : MENU_CONFIG.scenes.scene2StepDurationMs);
  }

  function clearScene2Timer() {
    if (!state.scene2TimerId) return;

    window.clearTimeout(state.scene2TimerId);
    state.scene2TimerId = null;
  }

  function enterScene3(firstSceneSrc = MENU_CONFIG.scenes.scene3Step01) {
    switchToScene3Bgm();
    hideInteractiveUi();
    clearScene2Timer();
    clearScene3Timer();

    preloadScene3Steps(firstSceneSrc).then(() => {
      showStoryScene(firstSceneSrc, () => {
        showCutsceneNarration(MENU_CONFIG.scene3Narration.step01);
        queueScene3Steps(0);
      });
    });
  }

  function preloadScene3Steps(firstSceneSrc) {
    return Promise.all([firstSceneSrc, ...getScene3Steps()].map(preloadStoryScene));
  }

  function getScene3Steps() {
    return [
      MENU_CONFIG.scenes.scene3Step02,
      MENU_CONFIG.scenes.scene3Step03,
      MENU_CONFIG.scenes.scene3Step04,
      MENU_CONFIG.scenes.scene3Step05,
    ].filter(Boolean);
  }

  function queueScene3Steps(stepIndex) {
    const steps = getScene3Steps();
    const nextStep = steps[stepIndex];
    if (!nextStep) return;

    state.scene3TimerId = window.setTimeout(() => {
      showStoryScene(nextStep, () => {
        if (nextStep === MENU_CONFIG.scenes.scene3Step05) {
          hideCutsceneNarration();
          dialogueText.textContent = MENU_CONFIG.scene3Narration.step05;
          setChoiceLabels(MENU_CONFIG.scene3Choices.step05);
          resetDialogueChoices();
          showInteractiveUi("scene3");
          return;
        }

        showCutsceneNarration(MENU_CONFIG.scene3Narration[`step${String(stepIndex + 2).padStart(2, "0")}`]);
        queueScene3Steps(stepIndex + 1);
      });
      state.scene3TimerId = null;
    }, stepIndex === 0 ? MENU_CONFIG.scenes.scene3Step01DurationMs : MENU_CONFIG.scenes.scene3StepDurationMs);
  }

  function clearScene3Timer() {
    if (!state.scene3TimerId) return;

    window.clearTimeout(state.scene3TimerId);
    state.scene3TimerId = null;
  }

  function useImageIfAvailable(imageEl, src, onLoad) {
    if (!imageEl || !src) return;

    imageEl.onload = onLoad;
    imageEl.onerror = () => {
      imageEl.removeAttribute("src");
    };
    imageEl.src = src;
  }

  function formatFramePath(frameNumber) {
    const { framePath, indexPadding } = MENU_CONFIG.background;
    const paddedIndex = String(frameNumber).padStart(indexPadding, "0");
    return framePath.replace("{index}", paddedIndex);
  }

  function preloadFrame(path) {
    return new Promise((resolve) => {
      const image = new Image();
      image.onload = () => resolve(path);
      image.onerror = () => resolve(null);
      image.src = path;
    });
  }

  async function preloadFrameSequence(loadToken) {
    const { frameCount, startIndex } = MENU_CONFIG.background;
    const paths = Array.from({ length: frameCount }, (_, index) => formatFramePath(startIndex + index));
    const loadedPaths = (await Promise.all(paths.map(preloadFrame))).filter(Boolean);

    if (loadToken !== state.loadToken) return [];
    return loadedPaths;
  }

  function createFrameElements(framePaths) {
    sequenceBackground.innerHTML = "";

    return framePaths.map((framePath) => {
      const image = document.createElement("img");
      image.className = "bg-frame";
      image.alt = "";
      image.src = framePath;
      sequenceBackground.appendChild(image);
      return image;
    });
  }

  function showFrame(frameIndex) {
    const currentFrame = state.frameElements[state.activeFrameIndex];
    const nextFrame = state.frameElements[frameIndex];

    if (!nextFrame || currentFrame === nextFrame) return;

    currentFrame?.classList.remove("is-visible");
    nextFrame.classList.add("is-visible");
    state.activeFrameIndex = frameIndex;
  }

  async function startBackgroundSequence() {
    stopBackgroundSequence();

    if (!state.animationEnabled) return;

    const { frameRate } = MENU_CONFIG.background;
    const interval = 1000 / frameRate;
    const loadToken = state.loadToken + 1;

    state.loadToken = loadToken;
    state.sequenceAvailable = true;
    state.framePaths = await preloadFrameSequence(loadToken);

    if (!state.animationEnabled || loadToken !== state.loadToken) return;

    if (state.framePaths.length === 0) {
      // 背景序列帧缺失时，会保留 CSS 里的水彩占位背景，不阻塞菜单使用。
      state.sequenceAvailable = false;
      menuScene.classList.remove("has-sequence-bg");
      return;
    }

    state.frameElements = createFrameElements(state.framePaths);
    state.frameElements[0].classList.add("is-visible");
    menuScene.classList.add("has-sequence-bg");
    state.activeFrameIndex = 0;
    state.currentFrame = 1;

    state.timerId = window.setInterval(() => {
      if (!state.sequenceAvailable) {
        stopBackgroundSequence();
        return;
      }

      const frameIndex = state.currentFrame % state.frameElements.length;
      showFrame(frameIndex);
      state.currentFrame += 1;
    }, interval);
  }

  function stopBackgroundSequence() {
    state.loadToken += 1;
    menuScene.classList.remove("has-sequence-bg");
    state.frameElements.forEach((frame) => frame.classList.remove("is-visible"));
    if (state.timerId) {
      window.clearInterval(state.timerId);
      state.timerId = null;
    }
  }

  function openSettingsPanel() {
    // 5. 点击“设置”后在这里打开设置面板
    settingsPanel.classList.add("is-open");
    settingsPanel.setAttribute("aria-hidden", "false");
    closeSettingsButton.focus();
  }

  function closeSettingsPanel() {
    settingsPanel.classList.remove("is-open");
    settingsPanel.setAttribute("aria-hidden", "true");
  }

  function openDiaryPanel() {
    diaryPanel.classList.add("is-open");
    diaryPanel.setAttribute("aria-hidden", "false");
    closeDiaryButton.focus();
  }

  function closeDiaryPanel() {
    diaryPanel.classList.remove("is-open");
    diaryPanel.setAttribute("aria-hidden", "true");
  }

  function startGame() {
    // 4. 点击“开始游戏”后在这里切换到下一个分镜
    // 标题、开始游戏、设置、退出游戏按钮会先渐隐消失。
    preloadStoryScene(MENU_CONFIG.scenes.scene02);
    preloadStoryScene(MENU_CONFIG.scenes.scene03);
    preloadStoryScene(MENU_CONFIG.scenes.scene04);
    menuScene.classList.add("is-story-started");
    menuContent.classList.add("is-leaving");
    buttons.forEach((button) => {
      button.disabled = true;
    });

    const startTimerId = window.setTimeout(() => {
      startNarrationSequence();
    }, 700);

    state.storyTimerIds.push(startTimerId);
  }

  function preloadStoryScene(src) {
    return new Promise((resolve) => {
      if (!src) {
        resolve(null);
        return;
      }

      const image = new Image();
      image.onload = () => resolve(src);
      image.onerror = () => resolve(null);
      image.src = src;
    });
  }

  function startNarrationSequence() {
    state.narrationIndex = 0;
    narrationUi.classList.add("is-visible");
    narrationUi.setAttribute("aria-hidden", "false");
    showNarrationStep(state.narrationIndex);
  }

  function showNarrationStep(stepIndex) {
    const step = MENU_CONFIG.narration.steps[stepIndex];

    clearNarrationTimer();

    if (!step) {
      enterInteractiveScene();
      return;
    }

    narrationText.textContent = step.text;

    if (step.scene) {
      showStoryScene(MENU_CONFIG.scenes[step.scene]);

      if (state.narrationIndex === 1) {
        window.setTimeout(() => {
          stopBackgroundSequence();
        }, 750);
      }
    }

    state.narrationTimerId = window.setTimeout(() => {
      goToNextNarrationStep();
    }, MENU_CONFIG.narration.autoAdvanceMs);
  }

  function goToNextNarrationStep() {
    state.narrationIndex += 1;
    showNarrationStep(state.narrationIndex);
  }

  function skipNarrationSequence() {
    clearNarrationTimer();
    enterInteractiveScene();
  }

  function clearNarrationTimer() {
    if (state.narrationTimerId) {
      window.clearTimeout(state.narrationTimerId);
      state.narrationTimerId = null;
    }
  }

  function enterInteractiveScene() {
    clearNarrationTimer();
    narrationUi.classList.remove("is-visible");
    narrationUi.setAttribute("aria-hidden", "true");

    showStoryScene(MENU_CONFIG.scenes.scene04, () => {
      showInteractiveUi("scene1");
      lowerBgmForScene04();
      playAlarmSfx();
    });
  }

  function lowerBgmForScene04() {
    menuBgm.volume = MENU_CONFIG.audio.volume * MENU_CONFIG.audio.scene04BgmVolumeScale;
  }

  function playAlarmSfx() {
    if (!state.musicEnabled || !alarmSfx) return;

    alarmSfx.currentTime = 0;
    alarmSfx.loop = true;
    alarmSfx.play().catch(() => {
      // 如果浏览器阻止音效播放，下一次用户点击后会允许播放。
    });
  }

  function stopAlarmSfx() {
    if (!alarmSfx) return;

    alarmSfx.pause();
    alarmSfx.currentTime = 0;
  }

  function switchToScene2Bgm() {
    state.activeBgm = "scene2";
    menuBgm.pause();
    menuBgm.currentTime = 0;
    scene3Bgm.pause();
    scene3Bgm.currentTime = 0;
    endingBgm.pause();
    endingBgm.currentTime = 0;
    scene2Bgm.currentTime = 0;

    if (state.musicEnabled) {
      scene2Bgm.play().catch(() => {
        // 浏览器可能会阻止自动播放；下一次用户点击或按键时会再尝试。
      });
    }
  }

  function switchToScene3Bgm() {
    state.activeBgm = "scene3";
    menuBgm.pause();
    scene2Bgm.pause();
    scene2Bgm.currentTime = 0;
    endingBgm.pause();
    endingBgm.currentTime = 0;
    scene3Bgm.currentTime = 0;

    if (state.musicEnabled) {
      scene3Bgm.play().catch(() => {
        // 浏览器可能会阻止自动播放；下一次用户点击或按键时会再尝试。
      });
    }
  }

  function switchToEndingBgm() {
    state.activeBgm = "ending";
    menuBgm.pause();
    scene2Bgm.pause();
    scene3Bgm.pause();
    alarmSfx.pause();
    endingBgm.currentTime = 0;

    if (state.musicEnabled) {
      endingBgm.play().catch(() => {
        // 浏览器可能会阻止自动播放；下一次用户点击或按键时会再尝试。
      });
    }
  }

  function formatStoryFramePath(sequenceConfig, frameNumber) {
    const paddedIndex = String(frameNumber).padStart(sequenceConfig.indexPadding, "0");
    return sequenceConfig.framePath.replace("{index}", paddedIndex);
  }

  function getStorySequencePaths(sequenceConfig) {
    return Array.from({ length: sequenceConfig.frameCount }, (_, index) =>
      formatStoryFramePath(sequenceConfig, sequenceConfig.startIndex + index),
    );
  }

  function preloadStorySequence(sequenceConfig) {
    getStorySequencePaths(sequenceConfig).forEach(preloadStoryScene);
  }

  function showStoryScene(src, onShown) {
    const image = new Image();

    image.onload = () => {
      const currentImage = storySceneImages[state.activeStoryIndex];
      const nextStoryIndex = state.activeStoryIndex === 0 ? 1 : 0;
      const nextImage = storySceneImages[nextStoryIndex];

      nextImage.src = src;
      nextImage.style.zIndex = "-2";
      currentImage.style.zIndex = "-3";
      nextImage.classList.remove("is-active");

      window.requestAnimationFrame(() => {
        currentImage.classList.remove("is-active");
        nextImage.classList.add("is-active");
        state.activeStoryIndex = nextStoryIndex;
        if (onShown) onShown();
      });
    };

    image.onerror = () => {
      if (onShown) onShown();
    };

    image.src = src;
  }

  function queueStoryScene(src, delayMs, onShown) {
    const timerId = window.setTimeout(() => {
      showStoryScene(src, onShown);
    }, delayMs);

    state.storyTimerIds.push(timerId);
  }

  function queueStorySequence(sequenceConfig, delayMs) {
    const timerId = window.setTimeout(() => {
      showStorySequence(sequenceConfig);
    }, delayMs);

    state.storyTimerIds.push(timerId);
  }

  function showStorySequence(sequenceConfig) {
    stopStorySequence();
    state.storySequenceFrames = getStorySequencePaths(sequenceConfig);
    state.storySequenceFrame = 0;

    showStoryScene(state.storySequenceFrames[0], () => {
      state.storySequenceFrame = 1;
      state.storySequenceTimerId = window.setInterval(() => {
        const nextFrame = state.storySequenceFrames[state.storySequenceFrame % state.storySequenceFrames.length];
        const currentImage = storySceneImages[state.activeStoryIndex];
        currentImage.src = nextFrame;
        state.storySequenceFrame += 1;
      }, 1000 / sequenceConfig.frameRate);
    });
  }

  function stopStorySequence() {
    if (state.storySequenceTimerId) {
      window.clearInterval(state.storySequenceTimerId);
      state.storySequenceTimerId = null;
    }
  }

  function exitGame() {
    openExitPhoto();
  }

  function openExitPhoto() {
    exitPhotoPanel.classList.add("is-open");
    exitPhotoPanel.setAttribute("aria-hidden", "false");
  }

  function closeExitPhoto() {
    exitPhotoPanel.classList.remove("is-open");
    exitPhotoPanel.setAttribute("aria-hidden", "true");
  }

  function updateStorySettingsMenuText() {
    const storyImages = MENU_CONFIG.uiImages.story;

    storySettingsMenuButtons.forEach((button) => {
      const action = button.dataset.storySettingAction;

      if (action === "music") {
        const buttonText = button.querySelector(".story-settings-menu-text");
        const buttonImage = button.querySelector(".story-settings-menu-image");
        const label = state.musicEnabled ? "音乐 开" : "音乐 关";
        const imageSrc = state.musicEnabled ? storyImages.musicOn : storyImages.musicOff;

        buttonText.textContent = label;
        button.setAttribute("aria-label", label);
        useImageIfAvailable(buttonImage, imageSrc, () => {
          button.classList.add("has-image");
        });
      }
    });
  }

  function openStorySettingsMenu() {
    updateStorySettingsMenuText();
    storySettingsButton.classList.add("is-open");
    storySettingsMenu.classList.add("is-open");
    storySettingsMenu.setAttribute("aria-hidden", "false");
  }

  function closeStorySettingsMenu() {
    storySettingsButton.classList.remove("is-open");
    storySettingsMenu.classList.remove("is-open");
    storySettingsMenu.setAttribute("aria-hidden", "true");
  }

  function toggleStorySettingsMenu() {
    if (storySettingsMenu.classList.contains("is-open")) {
      closeStorySettingsMenu();
    } else {
      openStorySettingsMenu();
    }
  }

  function showToast(message) {
    exitMessage.textContent = message;
    exitMessage.classList.add("is-visible");

    window.clearTimeout(showToast.hideTimer);
    showToast.hideTimer = window.setTimeout(() => {
      exitMessage.classList.remove("is-visible");
    }, 2600);
  }

  function setupInteractions() {
    buttons.forEach((button) => {
      button.addEventListener("click", () => {
        const action = button.dataset.action;

        if (action === "start") startGame();
        if (action === "settings") openSettingsPanel();
        if (action === "exit") exitGame();
      });
    });

    closeSettingsButton.addEventListener("click", closeSettingsPanel);

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeSettingsPanel();
        closeStorySettingsMenu();
      }
    });

    animationToggle.addEventListener("change", () => {
      state.animationEnabled = animationToggle.checked;
      if (state.animationEnabled) {
        startBackgroundSequence();
      } else {
        stopBackgroundSequence();
      }
    });

    warmLightToggle.addEventListener("change", () => {
      document.body.classList.toggle("no-warm-light", !warmLightToggle.checked);
    });

    storySettingsButton.addEventListener("click", (event) => {
      event.stopPropagation();
      toggleStorySettingsMenu();
    });
    storySettingsMenu.addEventListener("click", (event) => {
      event.stopPropagation();
    });
    storySettingsMenuButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const action = button.dataset.storySettingAction;

        if (action === "music") {
          musicSettingToggle.checked = !state.musicEnabled;
          musicSettingToggle.dispatchEvent(new Event("change"));
        }
      });
    });
    document.addEventListener("pointerdown", (event) => {
      if (!storySettingsMenu.classList.contains("is-open")) return;
      if (storySettingsButton.contains(event.target) || storySettingsMenu.contains(event.target)) return;
      closeStorySettingsMenu();
    });
    diaryButton.addEventListener("click", openDiaryPanel);
    closeDiaryButton.addEventListener("click", closeDiaryPanel);
    exitPhotoButton.addEventListener("click", closeExitPhoto);

    choiceButtons.forEach((button) => {
      button.addEventListener("click", () => {
        stopAlarmSfx();
        showChoiceResult(button.dataset.choice);
      });
    });

    choiceResultConfirm.addEventListener("click", enterNextSceneAfterChoice);
    endingRestart.addEventListener("click", restartGame);
  }

  function setupBackgroundMusic() {
    menuBgm.src = MENU_CONFIG.audio.bgmPath;
    menuBgm.volume = MENU_CONFIG.audio.volume;
    menuBgm.loop = true;
    menuBgm.autoplay = true;
    scene2Bgm.src = MENU_CONFIG.audio.scene2BgmPath;
    scene2Bgm.volume = MENU_CONFIG.audio.scene2Volume;
    scene2Bgm.loop = true;
    scene3Bgm.src = MENU_CONFIG.audio.scene3BgmPath;
    scene3Bgm.volume = MENU_CONFIG.audio.scene3Volume;
    scene3Bgm.loop = true;
    endingBgm.src = MENU_CONFIG.audio.endingBgmPath;
    endingBgm.volume = MENU_CONFIG.audio.endingVolume;
    endingBgm.loop = true;
    alarmSfx.src = MENU_CONFIG.audio.alarmPath;
    alarmSfx.volume = MENU_CONFIG.audio.alarmVolume;
    alarmSfx.loop = true;

    const playBgm = () => {
      if (!state.musicEnabled) return;
      const activeBgm = getActiveBgm();

      activeBgm.play().catch(() => {
        // 浏览器可能会阻止自动播放；下一次用户点击或按键时会再尝试。
      });
    };

    const setMusicEnabled = (enabled) => {
      state.musicEnabled = enabled;
      updateMusicControls();

      if (state.musicEnabled) {
        playBgm();
      } else {
        menuBgm.pause();
        scene2Bgm.pause();
        scene3Bgm.pause();
        endingBgm.pause();
        alarmSfx.pause();
      }
    };

    playBgm();
    window.addEventListener("load", playBgm);
    window.addEventListener("pageshow", playBgm);
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) playBgm();
    });
    document.addEventListener("pointerdown", playBgm, { once: true });
    document.addEventListener("keydown", playBgm, { once: true });

    updateMusicControls();

    musicToggle.addEventListener("click", () => {
      setMusicEnabled(!state.musicEnabled);
    });

    musicSettingToggle.addEventListener("change", () => {
      setMusicEnabled(musicSettingToggle.checked);
    });
  }

  function getActiveBgm() {
    if (state.activeBgm === "scene2") return scene2Bgm;
    if (state.activeBgm === "scene3") return scene3Bgm;
    if (state.activeBgm === "ending") return endingBgm;
    return menuBgm;
  }

  function updateMusicControls() {
    musicSettingToggle.checked = state.musicEnabled;
    musicToggle.classList.toggle("is-on", state.musicEnabled);
    musicToggle.setAttribute("aria-pressed", String(state.musicEnabled));
    musicToggle.setAttribute("aria-label", state.musicEnabled ? "关闭音乐" : "打开音乐");
    musicToggleImage.src = state.musicEnabled ? MENU_CONFIG.audio.iconOn : MENU_CONFIG.audio.iconOff;
    updateStorySettingsMenuText();
  }

  setupMenuText();
  setupStoryUiImages();
  setupNarrationUiImages();
  setupStatusBar();
  setupInteractions();
  setupBackgroundMusic();
  startBackgroundSequence();
})();
