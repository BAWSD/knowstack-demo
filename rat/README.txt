鼠鼠表情包资源目录
==================

这里的 16 个 .webp 是从网上下的真图表情包（不是自绘），文件名就是代码里的 key：

  duilian   鼠鼠我啊（怼脸橘猫，用户给的原图裁出来的）
  dechi     得吃了
  battle    战斗形态（检索/生成中）
  redhot    已红温（超时、报错）
  sad       难受（一条都没翻到）
  tang      唐（低相关）
  zhuang    被我装到了（稳鼠）
  badday    倒霉的一天（服务不舒服）
  gale      被风刮走了（仓库空）
  praise    鼠鼠认为你很赞
  remind    鼠鼠劝你别熬夜
  hold      欲骂又止
  grin      嘿嘿
  hey       哎嘿
  nerd      我在看
  tactical  上号（战术猫）

想换成你自己收的表情包
----------------------
1. 把图片裁成正方形或竖图，宽度 320 左右，存成同名 .webp（或 .png/.jpg 后改扩展名也要改代码）
2. 覆盖本目录里对应文件，重新打包（项目根跑 start-knowstack.ps1 -Rebuild）
3. 想加新的：在 src/components/ratStickers.js 里加一条 { key, name, line }，
   图片放这里叫 <key>.webp，然后在页面里 <RatSticker sticker="<key>" /> 就能用

图片加载失败会自动退回 RatIcon 的 SVG，所以删掉某张也不会出现空框。
