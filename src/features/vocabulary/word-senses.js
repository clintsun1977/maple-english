import { $, $$ } from "../../core/dom.js";
import { stopSpeech } from "../../speech/index.js";
import { keyOf } from "./catalog.js";
import { allWords } from "./deck.js";
import { answerHTML } from "./card.js";
import { bindExample } from "./example.js";
import { bindWordSounds } from "./word-sound.js";

// 词库查阅不移动正在学习的卡片，也不改变每日额度。
export function initSenseDialog() {
  const dialog = $("#senseDialog");
  const content = $("#senseContent");
  function open(event) {
    if (event.target.closest("[data-say]")) return;
    const button = event.target.closest(".list-meanings")?.querySelector("[data-senses]");
    if (!button) return;
    const card = allWords().find((word) => keyOf(word) === button.dataset.senses);
    if (!card) return;
    stopSpeech();
    $("#senseTitle").textContent = card.w;
    content.innerHTML = answerHTML(card, "detailEx");
    bindExample(card, "detailEx", [], bindWordSounds(content, card));
    dialog.showModal();
    dialog.scrollTop = 0;
  }
  dialog.onclose = () => {
    stopSpeech();
    content.replaceChildren();
  };
  $("#deckList").addEventListener("click", open);
  $("#learnedList").addEventListener("click", open);
}

export function initSenseForm() {
  const container = $("#extraSenses");
  const primary = $("#addPos");
  const add = $("#addSense");
  function update() {
    const fields = [primary, ...$$("select", container)];
    const active = fields.length > 1;
    $("#firstTranslation").hidden = !active;
    $("#optionalPart").hidden = active;
    primary.required = $("#addZh").required = $("#addEx").required = active;
    for (const field of fields) {
      for (const option of field.options) {
        option.disabled =
          !!option.value && fields.some((other) => other !== field && other.value === option.value);
      }
    }
    add.disabled = fields.length >= primary.options.length - 1;
  }
  primary.onchange = update;
  primary.form.addEventListener("submit", (event) => {
    if (event.submitter?.value === "cancel") return;
    const empty = $$("input[required], textarea[required]", primary.form).find(
      (field) => !field.value.trim(),
    );
    if (!empty) return;
    event.preventDefault();
    empty.value = "";
    empty.reportValidity();
  });
  add.onclick = () => {
    const block = document.createElement("fieldset");
    block.innerHTML = `<legend>另一种用法</legend>
      <label>词性<select required></select></label>
      <label>中文意思<input data-zh required /></label>
      <label>英文例句<textarea data-ex rows="2" required></textarea></label>
      <label>例句翻译（选填）<input data-translation /></label>
      <button type="button" class="ghost">移除这组</button>`;
    const select = $("select", block);
    select.add(new Option("请选择词性", ""));
    for (const option of [...primary.options].slice(1)) select.add(new Option(option.text, option.value));
    select.onchange = update;
    $("button", block).onclick = () => {
      block.remove();
      update();
    };
    container.append(block);
    update();
    (primary.value ? select : primary).focus();
  };
  return {
    reset() {
      container.replaceChildren();
      $("#addExZh").value = "";
      update();
    },
    read() {
      const senses = $$("fieldset", container).map((block) => ({
        pos: $("select", block).value,
        zh: $("[data-zh]", block).value.trim(),
        ex: $("[data-ex]", block).value.trim(),
        exZh: $("[data-translation]", block).value.trim(),
      }));
      return senses.length ? { senses, exZh: $("#addExZh").value.trim() } : {};
    },
  };
}
