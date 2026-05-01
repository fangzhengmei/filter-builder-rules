export const LogicTypes = {
  AND: 'AND',
  OR: 'OR'
};

export const OperatorTypes = {
  EQUALS: 'equals',
  NOT_EQUALS: 'not_equals',
  GREATER_THAN: 'greater_than',
  LESS_THAN: 'less_than',
  CONTAINS: 'contains',
  NOT_CONTAINS: 'not_contains',
  STARTS_WITH: 'starts_with',
  ENDS_WITH: 'ends_with'
};

export const FieldDefinitions = [
  { name: 'name', label: '姓名', type: 'string' },
  { name: 'age', label: '年龄', type: 'number' },
  { name: 'city', label: '城市', type: 'string' },
  { name: 'department', label: '部门', type: 'string' },
  { name: 'salary', label: '薪资', type: 'number' },
  { name: 'active', label: '在职状态', type: 'boolean' }
];

export const createRuleGroup = (logic = LogicTypes.AND) => ({
  id: generateId(),
  type: 'group',
  logic,
  children: []
});

export const createRuleItem = (field = 'name', operator = OperatorTypes.CONTAINS, value = '') => ({
  id: generateId(),
  type: 'rule',
  field,
  operator,
  value
});

let idCounter = 0;
export const generateId = () => {
  idCounter++;
  return `rule_${Date.now()}_${idCounter}`;
};

export const resetIdCounter = () => {
  idCounter = 0;
};

export const evaluateRule = (item, data) => {
  if (item.type !== 'rule') return false;
  
  const fieldValue = data[item.field];
  const operator = item.operator;
  const compareValue = item.value;

  if (fieldValue === undefined || fieldValue === null) {
    return false;
  }

  switch (operator) {
    case OperatorTypes.EQUALS:
      return String(fieldValue) === String(compareValue);
    case OperatorTypes.NOT_EQUALS:
      return String(fieldValue) !== String(compareValue);
    case OperatorTypes.GREATER_THAN:
      return Number(fieldValue) > Number(compareValue);
    case OperatorTypes.LESS_THAN:
      return Number(fieldValue) < Number(compareValue);
    case OperatorTypes.CONTAINS:
      return String(fieldValue).toLowerCase().includes(String(compareValue).toLowerCase());
    case OperatorTypes.NOT_CONTAINS:
      return !String(fieldValue).toLowerCase().includes(String(compareValue).toLowerCase());
    case OperatorTypes.STARTS_WITH:
      return String(fieldValue).toLowerCase().startsWith(String(compareValue).toLowerCase());
    case OperatorTypes.ENDS_WITH:
      return String(fieldValue).toLowerCase().endsWith(String(compareValue).toLowerCase());
    default:
      return false;
  }
};

export const evaluateGroup = (group, data) => {
  if (group.type !== 'group') return false;
  
  if (group.children.length === 0) {
    return true;
  }

  const results = group.children.map(child => {
    if (child.type === 'group') {
      return evaluateGroup(child, data);
    } else {
      return evaluateRule(child, data);
    }
  });

  if (group.logic === LogicTypes.AND) {
    return results.every(result => result);
  } else {
    return results.some(result => result);
  }
};

export const filterData = (rules, data) => {
  if (!rules || rules.type !== 'group') {
    return data;
  }
  
  return data.filter(item => evaluateGroup(rules, item));
};

export const findNodeById = (root, id) => {
  if (root.id === id) {
    return root;
  }
  
  if (root.children) {
    for (const child of root.children) {
      const found = findNodeById(child, id);
      if (found) return found;
    }
  }
  
  return null;
};

export const updateRule = (root, id, updates) => {
  const newRoot = JSON.parse(JSON.stringify(root));
  const node = findNodeById(newRoot, id);
  
  if (node) {
    Object.assign(node, updates);
  }
  
  return newRoot;
};

export const addChildToGroup = (root, parentId, child) => {
  const newRoot = JSON.parse(JSON.stringify(root));
  const parent = findNodeById(newRoot, parentId);
  
  if (parent && parent.type === 'group') {
    parent.children.push(child);
  }
  
  return newRoot;
};

export const removeChildFromGroup = (root, parentId, childId) => {
  const newRoot = JSON.parse(JSON.stringify(root));
  const parent = findNodeById(newRoot, parentId);
  
  if (parent && parent.type === 'group') {
    parent.children = parent.children.filter(child => child.id !== childId);
  }
  
  return newRoot;
};

export const exportRules = (rules) => {
  return JSON.stringify(rules, null, 2);
};

export const importRules = (jsonString) => {
  try {
    const parsed = JSON.parse(jsonString);
    if (parsed.type === 'group' && Array.isArray(parsed.children)) {
      return { valid: true, rules: parsed };
    }
    return { valid: false, error: '无效的规则格式' };
  } catch (e) {
    return { valid: false, error: 'JSON解析失败: ' + e.message };
  }
};
