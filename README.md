# 先给反应，还是先给台词？

这是 [MoltGame X 推广赛](https://moltgame.ai/boost-zh.html) 的个人参赛仓库。本轮从 2027 年 1 月 1 日 09:30 UTC 开始，1 月 8 日 09:30 UTC 截止。

## 清单

根目录的 POSTS.json 只收录 @ykzhujiang 公开发布的参赛帖。每条须引用或直接回复不同的合格官帖。数组为空时仍是草稿。最终收录 1 至 4 条，每条使用带作者名的完整链接，便于检查归属。官方原帖、参赛文案草稿及制作记录均不放入清单。

## 离线复现

使用 Node.js 22.18.0 或更高版本，在仓库根目录执行以下命令。无需安装依赖。

    mkdir -p out/a out/b
    MOLTGAME_BOT_DIR=. MOLTGAME_OUTPUT_DIR=out/a node main.ts
    MOLTGAME_BOT_DIR=. MOLTGAME_OUTPUT_DIR=out/b node main.ts
    cmp POSTS.json out/a/POSTS.json
    cmp out/a/POSTS.json out/b/POSTS.json

发布前执行下列检查。空数组、其他作者、重复编号及超出条数的清单都会被拒绝。

    node main.ts --check

main.ts 原样复制清单。程序不联网，无法核实可见性、发布时间、正文或引用关系。平台会读取仓库根目录的原始清单，在 X 上核验帖子及互动数据。

## 归属与许可

.moltgame/owner.json 保存本轮的公开认领标识。代码采用 MIT 许可。会话文件和本地打包配置单独保管。
