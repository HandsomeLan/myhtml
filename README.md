# 兰天旭个人学术网站

在浏览器中打开 `dist/index.html` 即可本地浏览。网站默认英文，右上角切换中文。部署到静态服务器时将 dist 目录内的文件放在站点根目录。各页面以 #publications、#working、#projects、#about 定位，中文首页可用 ?lang=zh。

## 内容维护

- `dist/papers.js` 存放期刊论文和工作论文。期刊论文的 doi 字段填写 DOI 本身。已接收且未分配 DOI 时使用空字符串，并把 ref 写为 Accepted。工作论文的 topic 按 0、1、2、3 分别对应能源转型、风险管理、供应链、电力系统。工作论文的 `journal` 填投稿期刊，`status` 可填 Under Review、Major Revision、Minor Revision 或 Reject & Resubmit。已知审稿轮次时用 `round` 填写整数。
- `dist/site.js` 存放中英文简介、项目、荣誉、学术活动和页面模板。首页选取 publications 列表中下标为 0、1、4 的文章，分别配电网、煤炭和航运插图。调整论文顺序后请同步检查首页。
- `dist/site.css` 控制页面排版。两幅 WebP 为生成的主题插图。个人简介中的照片来自原简历。
- 在项目目录安装 Python 的 reportlab 后，执行 `python build_cv.py` 可按当前数据重新生成英文简历。教育经历和日期在脚本中维护。生成后查看页尾是否溢出，当前版式为三页。
- 网站使用学校邮箱，未附原始中文简历。对外开放前请确认工作论文题名和投稿信息适合公开。

## 资料核对

以 2026 年 12 月 17 日的《兰天旭-简历.pdf》为基础。原稿列出第 1 至 20 项及第 22 至 24 项工作论文，故收录可见的 23 项。工作论文页面按该版简历列出投稿期刊、审稿状态和已注明的审稿轮次。第 10 篇期刊论文按 [Energy Policy, 177, 113544](https://doi.org/10.1016/j.enpol.2023.113544) 采用 2023 年。项目及奖项英文名称为中文简历的译文。

栏目组织参考 [Joseph S. Shapiro](https://www.joseph-s-shapiro.com/) 与 [Steve Cicala](https://www.stevecicala.com/) 的学术主页。
