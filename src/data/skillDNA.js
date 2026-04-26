const RULE_PATTERNS = /^[\s]*[-*\d]+[.)]\s|## rules|## guidelines|must\b|never\b|always\b|should\b/gim;
const EXAMPLE_PATTERNS = /```|## example|for example|e\.g\.|sample|demo|here's how/gim;
const EDGE_PATTERNS = /edge case|corner case|exception|caveat|gotcha|watch out|be careful|note:|warning|however|unless/gim;
const ANTI_PATTERNS = /don't|do not|avoid|never|anti-pattern|bad example|wrong|❌|instead of/gim;
const SPECIFICITY_PATTERNS = /\b(function|class|component|endpoint|query|schema|config|parameter|argument|API|CLI|SDK|regex|SQL|HTTP|JSON|YAML|CSS|HTML)\b/gim;

function countMatches(text, pattern) {
  pattern.lastIndex = 0;
  return (text.match(pattern) || []).length;
}

function clamp(val, min = 0, max = 100) {
  return Math.max(min, Math.min(max, Math.round(val)));
}

export function computeSkillDNA(skill) {
  const text = skill?.content || '';
  const words = text.split(/\s+/).length;

  const rules = clamp(countMatches(text, RULE_PATTERNS) * 6);
  const examples = clamp(countMatches(text, EXAMPLE_PATTERNS) * 10);
  const edgeCases = clamp(countMatches(text, EDGE_PATTERNS) * 8);
  const antiPatterns = clamp(countMatches(text, ANTI_PATTERNS) * 8);
  const length = clamp((words / 30));
  const specificity = clamp(countMatches(text, SPECIFICITY_PATTERNS) * 4);

  return {
    rules,
    examples,
    edgeCases,
    antiPatterns,
    length,
    specificity,
    overall: clamp(Math.round((rules + examples + edgeCases + antiPatterns + length + specificity) / 6)),
  };
}

export const DNA_LABELS = [
  { key: 'rules', label: 'Rules', color: '#febc77' },
  { key: 'examples', label: 'Examples', color: '#edbb8b' },
  { key: 'edgeCases', label: 'Edge Cases', color: '#daba9f' },
  { key: 'antiPatterns', label: 'Anti-Patterns', color: '#c4b9b2' },
  { key: 'length', label: 'Length', color: '#acb8c4' },
  { key: 'specificity', label: 'Specificity', color: '#8db7d7' },
];
