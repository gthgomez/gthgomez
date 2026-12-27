const prompts = [
  'Plan a first release for a cash-flow app.',
  'Analyze this sample ledger: $100 opening, $120 rent, then $200 pay.',
  'Should a two-person team choose a monolith or microservices?',
  'When should a router choose a faster model over a deeper one?'
];
const replies = [
  'Start with one decision: buy today or wait for payday?\n\n1. Enter a starting balance, bills and payday.\n2. Simulate each day in cents.\n3. Compare both low points with your reserve.',
  'The closing balance is $180, but paying rent first puts the account at −$20. Moving payday before rent removes that shortfall.',
  'Choose a modular monolith first. One deployable keeps operations simple. Isolate billing behind an interface so you can split it later.',
  'Use a fast model for small, reversible tasks. Reserve deeper reasoning for ambiguous questions, long dependencies and costly errors.'
];
const one = selector => document.querySelector(selector);
const modes = [...document.querySelectorAll('.arctic-mode-button')];
const input = one('textarea');
const transcript = one('.messages-list');
let mode = 0;
let next = 0;
let pending;
function select(index) {
  mode = index;
  modes.forEach((button, i) => {
    button.setAttribute('aria-pressed', String(i === index));
    button.classList.toggle('active', i === index);
  });
}
function prepare(i) {
  select(Math.max(0, i - 1));
  input.value = prompts[i];
  next = (i + 1) % prompts.length;
  input.focus();
}
modes.forEach((button, i) => button.onclick = () => prepare(i ? i + 1 : 0));
document.querySelectorAll('.capability-card').forEach((button, i) => button.onclick = () => prepare(i));
one('#examples').onclick = () => prepare(next);
function turn(role, title, content) {
  const row = document.createElement('div');
  row.className = 'message message-' + role;
  row.innerHTML = '<div class="message-avatar"></div><div class="message-content"><div class="message-header"><span class="message-role"></span></div><div class="message-text"></div></div>';
  row.querySelector('.message-avatar').textContent = role === 'user' ? 'U' : '△';
  row.querySelector('.message-role').textContent = title;
  row.querySelector('.message-text').textContent = content;
  transcript.append(row);
  row.scrollIntoView({block:'nearest'});
}
function send() {
  if (pending) return;
  if (!input.value.trim()) return prepare(next);
  const prompt = input.value.trim();
  const i = prompts.indexOf(prompt);
  const route = one('select').value;
  let answer = replies[i] || 'This preview uses prepared replies. Select ＋ for a sample question or open the live app to ask your own.';
  if (i >= 0 && mode === 1) answer = 'A · Monolith\n' + answer + '\n\nB · Microservices\nIndependent deployments can help once teams need separate release cycles. Budget for tracing and retries.';
  if (i >= 0 && mode === 2) answer = 'Proposal · Use the fastest model by default.\n\nChallenge · A cheap mistake can cost more than a careful response.\n\nSynthesis · ' + answer;
  if (i >= 0 && !mode && route === 'Fast') answer = answer.split(/\. |\n/)[0];
  if (i >= 0 && !mode && route === 'Deep') answer += '\n\nCheck the edge case: what happens if payday arrives three days late?';
  one('main').classList.remove('is-empty');
  one('.px-shell').classList.add('arctic-has-history');
  one('.empty-state').hidden = true;
  transcript.hidden = false;
  turn('user','You',prompt);
  input.value = '';
  one('.send-button').disabled = true;
  pending = setTimeout(() => {
    turn('assistant','Assistant · Scripted · ' + route,answer);
    pending = undefined;
    one('.send-button').disabled = false;
  },350);
}
one('.send-button').onclick = send;
input.onkeydown = e => {
  if(e.key === 'Enter' && !e.shiftKey && !e.isComposing){e.preventDefault();send();}
};
one('#new').onclick = () => {
  clearTimeout(pending);
  pending = undefined;
  one('.send-button').disabled = false;
  transcript.replaceChildren();
  transcript.hidden = true;
  one('.empty-state').hidden = false;
  one('main').classList.add('is-empty');
  one('.px-shell').classList.remove('arctic-has-history');
  input.value = '';
  next = 0;
  select(0);
};
