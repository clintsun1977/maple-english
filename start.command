#!/bin/zsh
# Finder 双击时工作目录通常是用户主目录。
launcher="${0:A:h}/start.sh"
if [[ ! -r "$launcher" ]]; then
  printf '完整版启动失败。找不到 start.sh，请检查网络后重新下载并完整解压再试。\n' >&2
  exit 1
fi
exec /bin/bash "$launcher"
