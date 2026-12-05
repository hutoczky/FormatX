'use strict';
const byId = id => document.getElementById(id);
const task = byId('task');
const prepared = byId('prepared');
const copy = byId('copy');
const taskStatus = byId('task-status');
const gateway = byId('gateway');
const openButton = byId('open');
const gatewayStatus = byId('gateway-status');
const templates = Object.freeze({
  general: 'Válaszolj magyarul, egyértelműen. Különítsd el a tényeket és a feltételezéseket.',
  code: 'Elemezd a követelményeket. Adj teljes, futtatható megoldást, teszteket és visszaállítási lehetőséget. Ne állíts sikeres futtatást ellenőrzés nélkül.',
  diagnostic: 'A tünetekből és a rendelkezésre álló naplókból indulj ki. Különítsd el a bizonyított hibát és a hipotéziseket. Először biztonságos, adatvesztésmentes diagnosztikát javasolj.',
  research: 'Vizsgáld meg a forrásokat és az ellenérveket. Jelezd a hiányzó bizonyítékokat, a források dátumát és a következtetések bizonytalanságát.'
});
function resetPrepared() {
  prepared.value = '';
  copy.disabled = true;
  taskStatus.textContent = 'A feladat csak ebben a böngészőlapon található.';
}
function updateCount() {
  byId('count').textContent = task.value.length.toLocaleString('hu-HU') + ' / 16 000';
}
function prepareTask() {
  const value = task.value.trim();
  if (!value) {
    resetPrepared();
    taskStatus.textContent = 'Írd le a feladatot az előkészítéshez.';
    task.focus();
    return;
  }
  const mode = document.querySelector('input[name="mode"]:checked').value;
  prepared.value = templates[mode] + '\n\nFeladat:\n' + value;
  copy.disabled = false;
  taskStatus.textContent = 'Előkészítve. Másold ki, majd illeszd be a saját Hermes Chatbe.';
}
function parseGateway(value) {
  try {
    const url = new URL(value.trim());
    if (url.protocol !== 'https:' || !url.hostname || url.username || url.password || url.search || url.hash) return null;
    return url;
  } catch { return null; }
}
function updateGateway() {
  const url = parseGateway(gateway.value);
  openButton.disabled = !url;
  gatewayStatus.textContent = url ? 'A HTTPS-cím formátuma érvényes. A szerver elérhetősége és hitelesítése nincs ellenőrizve.' : 'Adj meg teljes HTTPS-címet, bejelentkezési adatok és URL-paraméterek nélkül.';
}
task.addEventListener('input', () => { updateCount(); resetPrepared(); });
document.querySelectorAll('input[name="mode"]').forEach(el => el.addEventListener('change', resetPrepared));
byId('prepare').addEventListener('click', prepareTask);
byId('clear').addEventListener('click', () => { task.value = ''; updateCount(); resetPrepared(); task.focus(); });
copy.addEventListener('click', async () => {
  if (!prepared.value) return;
  try {
    await navigator.clipboard.writeText(prepared.value);
    taskStatus.textContent = 'A feladat a vágólapra került.';
  } catch {
    prepared.focus();
    prepared.select();
    taskStatus.textContent = 'Az automatikus másolás nem érhető el. Másold ki kézzel a kijelölt szöveget.';
  }
});
gateway.addEventListener('input', updateGateway);
openButton.addEventListener('click', () => {
  const url = parseGateway(gateway.value);
  if (!url) { updateGateway(); return; }
  window.open(url.href, '_blank', 'noopener,noreferrer');
  gatewayStatus.textContent = 'Megnyitási kérés elküldve. A Hermes felületén jelentkezz be.';
});
updateCount();
