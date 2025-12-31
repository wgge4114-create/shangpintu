# gift-catalog（手机/电脑互通同一套页面）

## 运行（Windows 11）
1. 安装 Node.js（建议 18+）
2. 进入项目目录：
   ```bash
   npm i
   npm run dev
   ```
3. 浏览器打开：
   - http://localhost:5173/?id=54046&cat_id=43155

> `npm run dev -- --host` 或已在 scripts 里带 `--host`，手机同一局域网可通过电脑 IP 访问。
> 真正“不同 WiFi 也能访问”，需要部署到公网（见下）。

## 构建与部署
```bash
npm run build
```
生成 `dist/`，把 dist 上传到服务器，Nginx 建议配置（SPA）：
```nginx
location / {
  try_files $uri $uri/ /index.html;
}
```

## 数据结构
- `src/data.js`：类目、商品（可改成请求你自己的接口）
- 通过 URL 参数 `cat_id` 控制默认类目，方便分享链接：
  - `?id=54046&cat_id=43155`
