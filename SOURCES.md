# WaterRail 资源与授权说明

## 原始参考与新绘画素材

用户提供了蓝银巨鱼与蓝窗插画、清浅水面照片和红白日式通勤列车照片。它们用于确定配色、形体、受光和取景。参考图原件未随包再分发，画面中没有人物。

下列图像均在本项目内使用 ChatGPT 图像生成工具制作，经过适配后用作美术纹理。它们不是来自外部模型库的下载。生成内容的使用遵循适用的 [OpenAI 使用条款](https://openai.com/policies/terms-of-use/)。这些图像不声明为 CC0，也不授予原参考图的权利。

| 文件 | 用途 |
| --- | --- |
| assets/blue.webp | 饱满型鱼的蓝银水彩纹理，鳃、嘴唇、眼睛与胸鳍局部，供巨鱼和伴游鱼共用 |
| assets/dart.webp | 细长型中层及远景鱼的蓝银水彩纹理 |
| assets/azure.webp | 远天与高云的绘画底色，按视线方向采样 |
| assets/livery.webp | 本轮新绘制的复古列车侧面与端面图集。参考照片用于贯通门、灯具、方向幕和红白分区的结构设计。列车曲面与动态光照由代码实现 |
| assets/observation.webp | 深蓝观景窗的边框和窗沿，运行时分离玻璃区域并合成光影 |

## 项目内生成

车厢曲面、转向架、轨道、鱼体截面及鳍条、游动程序、波谱、反射与音频由项目代码构造。声音无采样包或音乐文件。近中景云数据为 cloud.cpp 输出的 c0.png、c3.png、c4.png，焦散数据 refraction.png 由 light.cpp 生成。所有运行时资源已内嵌到根目录的网页。

## 依赖

- [Three.js 0.180.0](https://github.com/mrdoob/three.js/tree/r180) 和配套的 RoundedBoxGeometry、BufferGeometryUtils 使用 MIT 许可。LICENSE 原文在 THREE-LICENSE.txt 及离线 HTML 内。
- [esbuild 0.25.11](https://github.com/evanw/esbuild/tree/v0.25.11) 为构建时工具，使用 MIT 许可。可选的纹理重建脚本还使用系统安装的 g++ 和 ImageMagick。成品网页运行无需上述构建工具。
- 交付截图和视频来自 Chromium 的实际渲染，视频由 FFmpeg 编码。未把浏览器或编码器打包进网页。
