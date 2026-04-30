# Watch Face 屏保

这是一个受 [watchOS Simple](https://www.screensaversplanet.com/screensavers/apple-watch-926/) 表盘启发的本地网页屏保页面，可以配合 WebViewScreenSaver 使用。项目本身只是静态文件，不需要 Xcode、编译步骤或额外依赖。

在线预览：https://mrseawave.github.io/mac-watch-os/

## 文件说明

- `index.html`：页面结构
- `styles.css`：表盘样式、刻度、数字和指针外观
- `watch.js`：生成刻度和数字，并根据当前时间驱动指针

## 配合 WebViewScreenSaver 使用

1. 安装 WebViewScreenSaver：

   ```bash
   brew install --cask webviewscreensaver --no-quarantine
   ```

2. 打开 macOS 系统设置，进入屏幕保护程序，选择 WebViewScreenSaver，然后打开选项。

3. 添加本地页面地址，并把停留时间设置为 `-1`：

   ```text
   file:///path/to/mac-watch-os/index.html
   ```

[WebViewScreenSaver](https://github.com/liquidx/webviewscreensaver) 的说明里提到，macOS Catalina 及更新版本对 Documents、Downloads、Desktop 等目录里的本地文件可能会额外要求权限。为了更稳定，可以把项目放到一个普通目录，例如：

```text
/path/to/watch-face/index.html
```

## 为什么这样做

原来的 watchOS 风格 Mac 屏保是一个旧的 `.saver` 包，里面只有已经编译好的 x86_64 二进制和图片资源，没有公开源码。直接修改它很难适配新版 macOS，也不方便支持 Apple Silicon 或继续扩展表盘样式。

所以这里改成用 WebViewScreenSaver 加载本地网页：表盘逻辑都在 HTML、CSS 和 JavaScript 里，后续调整数字位置、颜色、指针比例或新增表盘时，只需要改网页文件，不需要打开 Xcode，也不需要重新编译屏保。
