import { useState, useMemo } from 'react';
import { createRuleGroup, createRuleItem, addChildToGroup, removeChildFromGroup, updateRule, filterData, exportRules, importRules } from './utils/rules';
import { sampleData } from './utils/sampleData';
import RuleGroup from './components/RuleGroup';
import ResultsPreview from './components/ResultsPreview';
import ImportExport from './components/ImportExport';

function App() {
  const [rules, setRules] = useState(() => {
    const initialGroup = createRuleGroup();
    return addChildToGroup(initialGroup, initialGroup.id, createRuleItem());
  });

  const [importExportText, setImportExportText] = useState('');
  const [importError, setImportError] = useState('');

  const filteredData = useMemo(() => {
    return filterData(rules, sampleData);
  }, [rules]);

  const handleAddRule = (parentId) => {
    setRules(prev => addChildToGroup(prev, parentId, createRuleItem()));
  };

  const handleAddGroup = (parentId) => {
    const newGroup = createRuleGroup();
    const groupWithRule = addChildToGroup(newGroup, newGroup.id, createRuleItem());
    setRules(prev => addChildToGroup(prev, parentId, groupWithRule));
  };

  const handleRemoveItem = (parentId, itemId) => {
    setRules(prev => removeChildFromGroup(prev, parentId, itemId));
  };

  const handleUpdateRule = (id, updates) => {
    setRules(prev => updateRule(prev, id, updates));
  };

  const handleExport = () => {
    setImportExportText(exportRules(rules));
    setImportError('');
  };

  const handleImport = () => {
    const result = importRules(importExportText);
    if (result.valid) {
      setRules(result.rules);
      setImportError('');
    } else {
      setImportError(result.error);
    }
  };

  const handleClear = () => {
    const initialGroup = createRuleGroup();
    setRules(addChildToGroup(initialGroup, initialGroup.id, createRuleItem()));
    setImportExportText('');
    setImportError('');
  };

  return (
    <div className="app">
      <header className="header">
        <h1>规则驱动筛选器构建器</h1>
        <p>可视化编辑嵌套 AND/OR 筛选规则，实时预览匹配结果</p>
      </header>

      <main className="main-content">
        <section className="section">
          <h2>规则编辑</h2>
          <RuleGroup
            group={rules}
            isRoot={true}
            onAddRule={handleAddRule}
            onAddGroup={handleAddGroup}
            onRemoveItem={handleRemoveItem}
            onUpdateRule={handleUpdateRule}
            onUpdateGroup={handleUpdateRule}
          />
          
          <ImportExport
            text={importExportText}
            error={importError}
            onTextChange={setImportExportText}
            onExport={handleExport}
            onImport={handleImport}
            onClear={handleClear}
          />
        </section>

        <section className="section">
          <ResultsPreview
            data={filteredData}
            totalCount={sampleData.length}
          />
        </section>
      </main>
    </div>
  );
}

export default App;
