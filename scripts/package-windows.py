"""在开发机制作完整的 Windows x64 离线包。使用者只需双击 start.bat。"""
from hashlib import sha256
import json
import os
from pathlib import Path
import shutil
import subprocess
from urllib.request import urlopen
from zipfile import ZipFile, ZIP_DEFLATED

ROOT = Path(__file__).resolve().parents[1]
WORK = ROOT / ".packaging"
STAGE = WORK / "windows-x64"
DEST = ROOT / "portable" / "Maple-English-Windows-x64.zip"
NODE = "node-v24.24.0-win-x64"
DIGEST = "97cde0e6f2bfc44422cdb37ea507ca06f257b8bd70852ee532d44684e46561fc"
PREFIX = "Maple-English/"
NATIVE = "node_modules/onnxruntime-node/bin/napi-v3/"
INSTRUCTIONS = """Maple English  ·  Windows x64

1. 在桌面上全部解压，保留整个文件夹。
2. 双击 start.bat，等它检查更新并打开学习页面。学习时请保留启动窗口。
3. 在单词页显示答案，听示范。点「录音跟读」并允许使用麦克风。
4. 读完点「我读完了」，看提示，点「再读一次」。退出时关闭启动窗口。

练习英语口试时，在「CASI」或「枪牌」上方点「模拟考试」。听题后点「开始回答」，
用英语回答，点「我答完了」看内容、发音反馈，听参考回答。

已包含运行环境和四套模型，断网也可学习。联网启动时自动检查 GitHub main 上的更新。
若网页没有自动打开，请用 Chrome 或 Edge 打开 http://localhost:8765/ 。
请在同一浏览器使用同一个名字。更换电脑前可在设置中导出学习记录。
"""


def runtime():
    path = WORK / (NODE + ".zip")
    if not path.is_file() or sha256(path.read_bytes()).hexdigest() != DIGEST:
        with urlopen("https://nodejs.org/dist/v24.24.0/" + path.name, timeout=240) as response:
            data = response.read()
        if sha256(data).hexdigest() != DIGEST:
            raise RuntimeError("Windows Node.js SHA-256 校验失败")
        path.write_bytes(data)
    return path


def prepare():
    STAGE.mkdir(parents=True, exist_ok=True)
    DEST.parent.mkdir(exist_ok=True)
    npm = shutil.which("npm")
    subprocess.run([npm, "run", "setup:all"], cwd=ROOT, check=True)
    subprocess.run([npm, "run", "build"], cwd=ROOT, check=True)
    for name in ["package.json", "package-lock.json"]:
        shutil.copyfile(ROOT / name, STAGE / name)
    subprocess.run([npm, "ci", "--prefer-offline", "--ignore-scripts", "--omit=dev", "--os=win32",
                    "--cpu=x64", "--no-bin-links", "--no-audit", "--no-fund"], cwd=STAGE, check=True)
    # 与启动器共用源码清单、模型清单和版本指纹。不会复制 .env.local 或整棵工作目录。
    result = subprocess.check_output(["node", "--input-type=module", "-e", """
        import {sources} from './scripts/update.js';
        import {buildInfo} from './scripts/install.js';
        const models = [];
        for (const key of ['model', 'asr', 'phones', 'scorer']) {
          const {modelDir, files, repository, revision} = await import('./server/' + key + '-files.js');
          models.push({modelDir, files, repository, revision});
        }
        console.log(JSON.stringify({sources, stamp: buildInfo(process.cwd()), models}));
    """], cwd=ROOT)
    return json.loads(result)


def add_tree(out, base, entry):
    path = base / entry
    for file in sorted(path.rglob("*")) if path.is_dir() else [path]:
        if file.is_symlink():
            raise ValueError(f"不打包符号链接 {file}")
        if not file.is_file() or file.name.startswith(".") or file.suffix == ".pyc":
            continue
        name = file.relative_to(base).as_posix()
        if name.startswith(NATIVE) and not name.startswith(NATIVE + "win32/x64/"):
            continue
        recording = file.parent == ROOT / "server/recordings" and file.suffix == ".m4a"
        if base == ROOT and not recording and file.suffix not in {".js", ".json", ".py", ".css", ".html", ".jpg"}:
            raise ValueError(f"请检查新增文件类型 {file}")
        out.write(file, PREFIX + name)


def package():
    info = prepare()
    temp = DEST.with_suffix(".partial")
    with ZipFile(runtime()) as node, ZipFile(temp, "w", ZIP_DEFLATED, compresslevel=2) as out:
        for item in node.infolist():
            if item.is_dir():
                continue
            name = item.filename.removeprefix(NODE + "/")
            if name in {"node.exe", "npm", "npm.cmd", "LICENSE", "README.md"} or name.startswith("node_modules/npm/"):
                out.writestr(PREFIX + ".runtime/" + name, node.read(item))
        for entry in info["sources"] + ["dist"]:
            add_tree(out, ROOT, entry)
        add_tree(out, STAGE, "node_modules")
        out.writestr(PREFIX + "node_modules/.maple-build.json", json.dumps(info["stamp"]))
        out.writestr(PREFIX + "start.bat", (ROOT / "start.bat").read_text().replace("\n", "\r\n").encode())
        out.writestr(PREFIX + "使用说明.txt", INSTRUCTIONS.replace("\n", "\r\n").encode("utf-8-sig"))
        notices = ["Speech models included without modification", ""]
        for model in info["models"]:
            folder = Path(model["modelDir"])
            notices.append("https://huggingface.co/" + model["repository"] + "/tree/" + model["revision"])
            for name, size, digest in model["files"]:
                file = folder / name
                if file.is_symlink() or file.stat().st_size != size or sha256(file.read_bytes()).hexdigest() != digest:
                    raise ValueError(f"模型文件异常 {file}")
                out.write(file, PREFIX + ".models/" + folder.name + "/" + name)
                notices.append(f"{digest}  {name}")
        out.writestr(PREFIX + ".models/SOURCES.txt", "\r\n".join(notices))
        out.write(STAGE / "node_modules/@huggingface/transformers/LICENSE", PREFIX + ".models/Apache-2.0.txt")
    with ZipFile(temp) as check:
        for name in [".runtime/node.exe", "node_modules/@img/sharp-win32-x64/lib/sharp-win32-x64.node",
                     NATIVE + "win32/x64/onnxruntime_binding.node", NATIVE + "win32/x64/onnxruntime.dll"]:
            with check.open(PREFIX + name) as file:
                if file.read(2) != b"MZ":
                    raise RuntimeError(f"Windows 组件异常 {name}")
        for name in [".runtime/npm.cmd", ".runtime/node_modules/npm/bin/npm-cli.js", "dist/index.html",
                     "node_modules/pronunciada/pronunciada-module.wasm", "node_modules/pronunciada/NOTICE",
                     "node_modules/pronunciada/LICENSE"]:
            check.getinfo(PREFIX + name)
        if any(Path(f).name.startswith(".env") for f in check.namelist()) or check.testzip():
            raise RuntimeError("离线包文件验证失败")
    os.replace(temp, DEST)
    print(f"已校验 {DEST} ({DEST.stat().st_size / 1e6:.1f} MB)")


if __name__ == "__main__":
    package()
