import { OperatorTypes } from '../utils/rules';

const operatorOptions = [
  { value: OperatorTypes.EQUALS, label: '等于', types: ['string', 'number', 'boolean'] },
  { value: OperatorTypes.NOT_EQUALS, label: '不等于', types: ['string', 'number', 'boolean'] },
  { value: OperatorTypes.GREATER_THAN, label: '大于', types: ['number'] },
  { value: OperatorTypes.LESS_THAN, label: '小于', types: ['number'] },
  { value: OperatorTypes.CONTAINS, label: '包含', types: ['string'] },
  { value: OperatorTypes.NOT_CONTAINS, label: '不包含', types: ['string'] },
  { value: OperatorTypes.STARTS_WITH, label: '开头', types: ['string'] },
  { value: OperatorTypes.ENDS_WITH, label: '结尾', types: ['string'] }
];

const defaultOperatorsByType = {
  string: OperatorTypes.CONTAINS,
  number: OperatorTypes.GREATER_THAN,
  boolean: OperatorTypes.EQUALS
};

function RuleItem({ rule, fields, onUpdate, onDelete }) {
  const selectedField = fields.find(f => f.name === rule.field);
  const fieldType = selectedField?.type || 'string';
  
  const availableOperators = operatorOptions.filter(op => op.types.includes(fieldType));

  const handleFieldChange = (e) => {
    const newField = e.target.value;
    if (newField === rule.field) {
      return;
    }
    const newFieldType = fields.find(f => f.name === newField)?.type || 'string';
    const defaultOperator = defaultOperatorsByType[newFieldType] || OperatorTypes.CONTAINS;
    const defaultValue = newFieldType === 'boolean' ? 'true' : '';
    
    onUpdate({
      field: newField,
      operator: defaultOperator,
      value: defaultValue
    });
  };

  const handleOperatorChange = (e) => {
    onUpdate({ operator: e.target.value });
  };

  const handleValueChange = (e) => {
    onUpdate({ value: e.target.value });
  };

  return (
    <div className="rule-item">
      <select
        value={rule.field}
        onChange={handleFieldChange}
        aria-label="字段"
      >
        {fields.map(field => (
          <option key={field.name} value={field.name}>
            {field.label}
          </option>
        ))}
      </select>

      <select
        value={rule.operator}
        onChange={handleOperatorChange}
        aria-label="操作符"
      >
        {availableOperators.map(op => (
          <option key={op.value} value={op.value}>
            {op.label}
          </option>
        ))}
      </select>

      {fieldType === 'boolean' ? (
        <select
          value={rule.value}
          onChange={handleValueChange}
          aria-label="值"
        >
          <option value="true">是</option>
          <option value="false">否</option>
        </select>
      ) : (
        <input
          type={fieldType === 'number' ? 'number' : 'text'}
          value={rule.value}
          onChange={handleValueChange}
          placeholder="输入值"
          aria-label="值"
        />
      )}

      <button
        className="delete-btn"
        onClick={onDelete}
        aria-label="删除规则"
      >
        ×
      </button>
    </div>
  );
}

export default RuleItem;
