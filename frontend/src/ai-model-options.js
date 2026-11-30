// Built-in candidates are not a claim about the permissions of a user's key.
import catalog from '../modelcatalog/models.json' with { type: 'json' };

export function recommendedAIModel(provider) {
  return catalog[provider]?.recommended || '';
}

export function aiModelRetirement(provider, model, today = new Date().toISOString().slice(0, 10)) {
  const entry = catalog[provider];
  const rule = entry?.retirements?.find(rule => rule.models.includes(model));
  return rule ? { date: rule.date, retired: today >= rule.date, replacement: entry.recommended } : null;
}

export function aiModelOptions(provider, models, selectedModel, defaultModel) {
  const clean = values => [...new Set(values.filter(value => typeof value === 'string').map(value => value.trim()).filter(Boolean))];
  const remote = clean(Array.isArray(models) ? models : []);
  // Keep an explicitly saved model, but do not mix built-in candidates into a
  // successfully loaded list (some accounts legitimately expose only one).
  return clean([selectedModel, ...(remote.length ? remote : [defaultModel, ...(catalog[provider]?.alternatives || [])])]);
}
