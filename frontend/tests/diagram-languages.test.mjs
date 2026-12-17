import assert from 'node:assert/strict';
import test from 'node:test';
import { interfaceLanguages } from '../src/ui-languages.js';
import { DIAGRAM_TEMPLATES, DIAGRAM_CATEGORIES, registerDiagramLabels, diagramCategoryName,
  diagramLabel, searchDiagramTemplates } from '../src/diagram-templates.js';

for (const language of Object.keys(interfaceLanguages)) {
  test(language + ': all diagram names, descriptions, categories and technical IDs are searchable', async () => {
    if (!['zh-CN', 'en'].includes(language)) {
      const labels = language === 'zh-TW'
        ? (await import('../src/locales/diagrams/zh-TW.js')).default
        : (await import('../src/locales/' + language + '.js')).diagramLabels;
      assert.deepEqual(Object.keys(labels.templates).sort(), DIAGRAM_TEMPLATES.map(t => t.id).sort());
      assert.deepEqual(Object.keys(labels.categories).sort(), DIAGRAM_CATEGORIES.map(c => c.id).sort());
      if (language !== 'zh-TW') registerDiagramLabels(language, labels);
    }
    for (const category of DIAGRAM_CATEGORIES) {
      const name = diagramCategoryName(category, language);
      assert.ok(name.trim());
      if (category.id !== 'all') {
        const matches = searchDiagramTemplates(category.id, name, language);
        assert.deepEqual(matches, DIAGRAM_TEMPLATES.filter(t => t.category === category.id));
      }
    }
    for (const template of DIAGRAM_TEMPLATES) {
      const { name, description } = diagramLabel(template, language);
      for (const query of [name, description, template.id, template.name.en, template.engine || 'Mermaid']) {
        assert.ok(query.trim());
        assert.ok(searchDiagramTemplates('all', query, language).includes(template), template.id + ': ' + query);
      }
    }
  });
}
