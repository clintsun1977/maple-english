"""Regenerate the optional lookup thesaurus from local data, using only Python.

Unpack https://wordnetcode.princeton.edu/3.0/WordNet-3.0.tar.gz.
Get wn-data-cmn.tab and LICENSE from the Chinese Open Wordnet folder
https://github.com/omwn/omw-data/tree/406bf83b3c507a3d1f26e88252d5d66893fd36bf/wns/cow
and run python3 scripts/build-related.py /path/to/WordNet-3.0 /path/to/cow
The app and its normal build consume the committed output, without downloads.
"""

import json
import re
import sys
from collections import defaultdict
from pathlib import Path

DEST = Path(__file__).resolve().parents[1] / "src/content/dictionary"
POS = {"noun": "n", "verb": "v", "adj": "adj", "adv": "adv"}


def translations(data):
    """Use only meanings explicitly marked for the linked part of speech."""
    entries = defaultdict(dict)
    for line in data.splitlines():
        word, zh, *_ = line.split("|")
        if not re.fullmatch(r"[a-z][-a-z' ]*[a-z]", word):
            continue
        for match in re.finditer(r"(?:^|；)(n|adj|adv|v[ti]?)\. ([^；]+)", zh):
            pos, text = match.groups()
            if pos in ("vi", "vt"):
                pos = "v"
            glosses = entries[pos].setdefault(word, [])
            for chunk in re.split("[，,、;]", text):
                gloss = chunk.strip()
                if re.fullmatch("[一-鿿]{1,12}", gloss) and gloss not in glosses:
                    glosses.append(gloss)
    return entries


def records(path):
    for row in path.read_text(encoding="ascii").splitlines():
        if row and row[0] != " ":
            yield row.split("|", 1)[0].split()


def lemma(text):
    return text.split("(", 1)[0].replace("_", " ")


def concepts(path):
    definitions = defaultdict(list)
    for line in path.read_text(encoding="utf-8").splitlines():
        if line.startswith("#"):
            continue
        synset, relation, word = line.split("\t")
        zh = word.replace("+", "")
        if relation == "cmn:lemma" and re.fullmatch("[一-鿿]{1,12}", zh):
            definitions[synset].append(zh)
    return definitions


def meaning(labels, target, source=()):
    # A synset, unlike the English spelling, identifies a particular sense.
    # Prefer a Chinese lemma shared with the dictionary, e.g. kid = 小孩.
    for gloss in [*target, *source]:
        if gloss in labels:
            return gloss
    for gloss in target:
        if gloss in source:
            return gloss
    if labels:
        return min(labels, key=lambda label: abs(len(label) - 2))
    if len(target) == 1 and len(source) <= 1:
        return target[0]


def links(directory, file, meanings, labels):
    # WordNet's index lists senses in usage order. Don't expand rare secondary
    # meanings merely because they have the same spelling as a common word.
    ranks = {}
    for row in records(directory / ("index." + file)):
        word = lemma(row[0])
        if not re.fullmatch(r"[a-z][-a-z' ]{0,28}[a-z]", word):
            continue
        count = int(row[2])
        tagged = int(row[-count - 1])
        for rank, offset in enumerate(row[-count:][:max(1, min(3, tagged))]):
            ranks[word, offset] = rank

    groups = {}
    opposite = defaultdict(list)
    for row in records(directory / ("data." + file)):
        offset = row[0]
        end = 4 + 2 * int(row[3], 16)
        groups[offset] = words = [lemma(w) for w in row[4:end:2]]
        for i in range(end + 1, end + 1 + 4 * int(row[end]), 4):
            kind, target, _, indices = row[i:i+4]
            # ! is a lexical pointer, so it applies to the specific pair,
            # never to the whole source or target synset.
            if kind == "!":
                source_idx = int(indices[:2], 16) - 1
                target_idx = int(indices[2:], 16) - 1
                if source_idx >= 0 and target_idx >= 0:
                    opposite[words[source_idx], offset].append((target, target_idx))

    entries = defaultdict(lambda: [dict(), dict()])
    for (word, offset), rank in ranks.items():
        if not meanings.get(word) or word not in groups[offset]:
            continue
        for to, slot in opposite.get((word, offset), []):
            target = groups[to][slot]
            if (target, to) in ranks and target != word:
                zh = meaning(labels.get(to, ()), meanings.get(target, ()))
                if zh:
                    entries[word][1].setdefault(target, zh)
        for target in groups[offset]:
            if target == word or (target, offset) not in ranks:
                continue
            zh = meaning(labels.get(offset, ()), meanings.get(target, ()), meanings[word])
            if not zh:
                continue
            # For a polysemous headword, avoid introducing a sense missing
            # from its lookup card (e.g. a dive as a nightclub).
            overlap = set(zh).intersection("".join(meanings[word])) - set("的人之地有使不")
            top = rank == 0 and ranks[target, offset] == 0
            if zh in meanings[word] or (top and (overlap or len(meanings[word]) == 1)):
                entries[word][0].setdefault(target, zh)
    for word, (same, opposite) in entries.items():
        for ambiguous in same.keys() & opposite.keys():
            del same[ambiguous], opposite[ambiguous]
        if same or opposite:
            yield word, same, opposite


def related(source):
    return ";".join(word + "=" + zh for word, zh in list(source.items())[:4])


def generate(root, cow):
    reference = (DEST / "reference.js").read_text(encoding="utf-8")
    ecdict = json.loads(reference.split("export default ", 1)[1].strip().rstrip(";"))
    license_text = json.loads(reference.split("export const notice = ", 1)[1].split(";\n", 1)[0])
    translations_by_pos = translations(ecdict)
    labels = concepts(cow / "wn-data-cmn.tab")
    lines = []
    for file, pos in POS.items():
        tag = {"noun": "n", "verb": "v", "adj": "a", "adv": "r"}[file]
        subset = {k[:8]: v for k, v in labels.items() if k.endswith("-" + tag)}
        for word, same, opposite in links(root / "dict", file, translations_by_pos[pos], subset):
            lines.append("|".join((word, pos, related(same), related(opposite))))

    # Store all notices in the data string so bundlers cannot remove them.
    header = (root / "LICENSE").read_text(encoding="ascii")
    header += "\n" + (cow / "LICENSE").read_text(encoding="utf-8") + "\nECDICT\n" + license_text
    data = header + "\n---\n" + "\n".join(lines)
    output = DEST / "relations.js"
    output.write_text(
        "// Generated by scripts/build-related.py. WordNet 3.0, Chinese Open Wordnet, ECDICT.\n"
        + "export default " + json.dumps(data, ensure_ascii=False) + ";\n",
        encoding="utf-8",
    )
    print(len(lines), "word/part pairs in", output.stat().st_size, "bytes")


if __name__ == "__main__":
    generate(Path(sys.argv[1]), Path(sys.argv[2]))
