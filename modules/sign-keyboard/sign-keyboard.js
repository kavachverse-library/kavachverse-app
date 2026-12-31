/* KavachVerse V8.0 - Hand Sign Language Keyboard */
/* LOCKED PATHS */
const LOGO_PATH = "../../assets/logos/hand-sign-language-keyboard.png";
const SIGN_BASE = "../../assets/logos/";
const SIGN_EXT = ".png";

const EMERGENCY = {
  SOS: "SOS. I need urgent help.",
  MEDICAL: "I need medical help.",
  LOST: "I am lost in the jungle. Please help me.",
  MAA: "Please call Maa Kavach.",
  HELP: "Help me. I need assistance."
};

let message = "";
const $ = id => document.getElementById(id);

function render() {
  $("composedMessage").textContent = message || "Your message will appear here";
}

function showLetter(letter) {
  $("largeLetter").textContent = letter;
  const img = $("signImage");
  const note = $("signNote");
  img.alt = "Indian Sign Language sign for letter " + letter;
  img.onerror = () => {
    img.removeAttribute("src");
    img.alt = "";
    note.textContent = "Verified ISL sign image for " + letter + " coming soon.";
  };
  img.onload = () => { note.textContent = ""; };
  img.src = SIGN_BASE + letter + SIGN_EXT;
}

function sendToParent(type, text) {
  window.parent.postMessage(
    { source: "KAVACH_SIGN_KEYBOARD", type, text, time: Date.now() },
    window.location.origin
  );
}

function buildKeyboard() {
  const grid = $("letterGrid");
  "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").forEach(letter => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "letter-btn";
    btn.textContent = letter;
    btn.setAttribute("aria-label", "Add letter " + letter);
    btn.onclick = () => {
      message += letter;
      showLetter(letter);
      render();
      if (navigator.vibrate) navigator.vibrate(30);
    };
    grid.appendChild(btn);
  });
}

function buildEmergency() {
  const row = $("emergencyRow");
  Object.keys(EMERGENCY).forEach(key => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "emergency-btn";
    btn.textContent = key;
    btn.onclick = () => {
      message = EMERGENCY[key];
      render();
      sendToParent(key === "SOS" ? "SOS" : "EMERGENCY_PHRASE", message);
    };
    row.appendChild(btn);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  $("moduleLogo").src = LOGO_PATH;
  buildKeyboard();
  buildEmergency();
  render();
  showLetter("A");
  $("spaceBtn").onclick = () => { message += " "; render(); };
  $("backBtn").onclick = () => { message = message.slice(0, -1); render(); };
  $("clearBtn").onclick = () => { message = ""; render(); };
    $("sendBtn").onclick = async () => {
    const text = message.trim();
    if (!text) {
      $("composedMessage").textContent = "Please type a message first.";
      return;
    }
    sendToParent("SIGN_MESSAGE", text);
    if (navigator.share) {
      try { await navigator.share({ title: "KavachVerse", text }); } catch (e) {}
    } else if (navigator.clipboard) {
      await navigator.clipboard.writeText(text);
      $("composedMessage").textContent = text + "  (Copied)";
    }
    if (navigator.vibrate) navigator.vibrate(50);
  };
});
