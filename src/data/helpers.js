export function formatNum(n) {
  if (n >= 1000) return (n / 1000).toFixed(1).replace('.0', '') + 'k';
  return String(n);
}

export function getAccent(categories, catId) {
  const cat = categories.find((c) => c.id === catId);
  return cat
    ? { color: cat.color, bg: cat.bg, icon: cat.icon }
    : { color: '#2563eb', bg: 'rgba(37,99,235,0.08)', icon: '*' };
}

export function downloadSkillFile(skill) {
  const blob = new Blob([skill.content], { type: 'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${skill.id}.SKILL.md`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function copySkillContent(skill) {
  if (navigator.clipboard?.writeText) {
    return navigator.clipboard.writeText(skill.content);
  }

  const textarea = document.createElement('textarea');
  textarea.value = skill.content;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'absolute';
  textarea.style.left = '-9999px';
  document.body.appendChild(textarea);
  textarea.select();

  try {
    document.execCommand('copy');
    return Promise.resolve();
  } catch (error) {
    return Promise.reject(error);
  } finally {
    document.body.removeChild(textarea);
  }
}

export function getSkillStats(skill) {
  const text = (skill?.content || '').trim();
  const words = text ? text.split(/\s+/).length : 0;
  const sections = (text.match(/^##\s+/gm) || []).length;
  const readMinutes = Math.max(1, Math.ceil(words / 220));

  return { words, sections, readMinutes };
}
