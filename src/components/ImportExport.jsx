function ImportExport({ text, error, onTextChange, onExport, onImport, onClear }) {
  return (
    <div className="import-export">
      <textarea
        value={text}
        onChange={(e) => onTextChange(e.target.value)}
        placeholder="在此输入 JSON 规则进行导入，或点击导出按钮导出当前规则..."
        aria-label="规则JSON"
      />
      
      <div className="buttons">
        <button
          className="action-btn add-group"
          onClick={onExport}
        >
          导出规则
        </button>
        <button
          className="action-btn add"
          onClick={onImport}
        >
          导入规则
        </button>
        <button
          className="action-btn delete"
          onClick={onClear}
        >
          重置
        </button>
      </div>
      
      {error && (
        <div style={{ color: '#e74c3c', marginTop: '10px', fontSize: '0.875rem' }}>
          {error}
        </div>
      )}
    </div>
  );
}

export default ImportExport;
