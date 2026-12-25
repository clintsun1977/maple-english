#!/bin/bash
# macOS 和 Linux 共用此入口，只调整本次启动的 PATH。
maple_fail() {
  printf '完整版启动失败。%s\n请检查网络后重试。\n' "$1" >&2
  exit 1
}

cd -P -- "$(dirname "$0")" || maple_fail '无法进入项目目录。'
[[ -f scripts/launch.js ]] || maple_fail '项目文件不完整，请先将整个压缩包解压。'

maple_node_ready() {
  command -v node >/dev/null && command -v npm >/dev/null && node -e '
    const [major, minor] = process.versions.node.split(".").map(Number);
    process.exit(major > 22 || (major === 22 && minor >= 12) ? 0 : 1);
  ' 2>/dev/null
}

maple_use_bin() {
  local bin="$1"
  [[ -x "$bin/node" && -x "$bin/npm" ]] || return 1
  PATH="$bin:$PATH" maple_node_ready || return 1
  export PATH="$bin:$PATH"
}

maple_existing_node() {
  local dir
  maple_use_bin "$PWD/.runtime/bin" && return 0
  # 直接使用已安装的 nvm 版本，不加载 shell 配置，也不执行 nvm install 或切换全局版本。
  for dir in "${NVM_DIR:-$HOME/.nvm}"/versions/node/v24.*/bin; do
    maple_use_bin "$dir" && return 0
  done
  maple_node_ready && return 0
  for dir in "${NVM_DIR:-$HOME/.nvm}"/versions/node/v*/bin; do
    maple_use_bin "$dir" && return 0
  done
  return 1
}

maple_install_node() (
  # 固定版本，校验值来自 https://nodejs.org/dist/v24.24.0/SHASUMS256.txt
  version=v24.24.0
  case "$(uname -s)-$(uname -m)" in
    Darwin-arm64) platform=darwin-arm64; digest=a729e07b7a04780eaf657544ab0a6d6c25a64a06f835cbc4caf50d9fe4126e14 ;;
    Darwin-x86_64) platform=darwin-x64; digest=584e8ea7a28ae61bd74d550c23883026b6febf7c0def35588a0ff62128875272 ;;
    Linux-aarch64|Linux-arm64) platform=linux-arm64; digest=b6f6681e3560e4d61ffbcd6686e25640624276f4b6b28015647bbeee0fb9a5a8 ;;
    Linux-x86_64) platform=linux-x64; digest=dde10a3a9dc4b3a942ecd0aef322dd9ed3ad869eebe7988cfba8101efd6ea937 ;;
    *) maple_fail '当前系统不支持自动下载，请安装 Node.js 22.12 或更新版本和 npm。' ;;
  esac

  [[ ! -e .runtime && ! -L .runtime ]] || maple_fail '项目中的 .runtime 无法使用，请将该目录改名后再启动。'
  temp=$(mktemp -d "$PWD/.runtime.XXXXXXXX") || maple_fail '当前目录不可写，请将项目解压到可写目录。'
  trap 'rm -rf -- "$temp"' EXIT
  folder="node-$version-$platform"
  url="https://nodejs.org/dist/$version/$folder.tar.gz"
  archive="$temp/node.tar.gz"
  echo "首次启动需要下载 Node.js $version，仅保存到本项目 .runtime 目录。"
  if command -v curl >/dev/null; then
    curl -q --proto '=https' -fL --connect-timeout 15 --retry 2 -o "$archive" "$url"
  elif command -v wget >/dev/null; then
    wget --https-only --timeout=30 --tries=3 -O "$archive" "$url"
  else
    maple_fail '需要 curl 或 wget 才能下载 Node.js。'
  fi || maple_fail '下载 Node.js 失败。'

  if command -v sha256sum >/dev/null; then
    actual=$(sha256sum < "$archive")
  elif command -v shasum >/dev/null; then
    actual=$(shasum -a 256 < "$archive")
  else
    maple_fail '系统缺少 SHA-256 校验工具 shasum 或 sha256sum。'
  fi
  [[ "${actual%% *}" == "$digest" ]] || maple_fail 'Node.js 下载文件校验失败，已停止解压。'
  tar -xzf "$archive" -C "$temp" || maple_fail '无法解压 Node.js，请检查磁盘空间和 tar 工具。'
  maple_use_bin "$temp/$folder/bin" || maple_fail '此系统无法运行下载的 Node.js，请检查系统版本。'
  # 同时启动多个窗口时，第一个下载完成的窗口负责安装。
  maple_use_bin "$PWD/.runtime/bin" && exit 0
  mv "$temp/$folder" .runtime || maple_fail '无法保存项目运行环境，请检查目录权限。'
)

if ! maple_existing_node; then
  maple_install_node || exit 1
  maple_use_bin "$PWD/.runtime/bin" || maple_fail '本地 Node.js 运行环境不可用。'
fi

exec node scripts/launch.js
