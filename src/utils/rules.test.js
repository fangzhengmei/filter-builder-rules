import { describe, it, expect, beforeEach } from 'vitest';
import {
  LogicTypes,
  OperatorTypes,
  createRuleGroup,
  createRuleItem,
  generateId,
  resetIdCounter,
  evaluateRule,
  evaluateGroup,
  filterData,
  findNodeById,
  updateRule,
  addChildToGroup,
  removeChildFromGroup,
  exportRules,
  importRules
} from './rules';

describe('规则创建', () => {
  beforeEach(() => {
    resetIdCounter();
  });

  it('应该创建规则组', () => {
    const group = createRuleGroup();
    expect(group.type).toBe('group');
    expect(group.logic).toBe(LogicTypes.AND);
    expect(group.children).toEqual([]);
    expect(group.id).toBeDefined();
  });

  it('应该创建指定逻辑类型的规则组', () => {
    const group = createRuleGroup(LogicTypes.OR);
    expect(group.logic).toBe(LogicTypes.OR);
  });

  it('应该创建规则项', () => {
    const item = createRuleItem();
    expect(item.type).toBe('rule');
    expect(item.field).toBe('name');
    expect(item.operator).toBe(OperatorTypes.CONTAINS);
    expect(item.value).toBe('');
    expect(item.id).toBeDefined();
  });

  it('应该创建指定参数的规则项', () => {
    const item = createRuleItem('age', OperatorTypes.GREATER_THAN, '25');
    expect(item.field).toBe('age');
    expect(item.operator).toBe(OperatorTypes.GREATER_THAN);
    expect(item.value).toBe('25');
  });
});

describe('规则评估', () => {
  const testData = {
    name: '张三',
    age: 28,
    city: '北京',
    active: true
  };

  it('应该正确评估等于操作符', () => {
    const rule = createRuleItem('name', OperatorTypes.EQUALS, '张三');
    expect(evaluateRule(rule, testData)).toBe(true);
    
    const rule2 = createRuleItem('name', OperatorTypes.EQUALS, '李四');
    expect(evaluateRule(rule2, testData)).toBe(false);
  });

  it('应该正确评估不等于操作符', () => {
    const rule = createRuleItem('name', OperatorTypes.NOT_EQUALS, '李四');
    expect(evaluateRule(rule, testData)).toBe(true);
  });

  it('应该正确评估大于操作符', () => {
    const rule = createRuleItem('age', OperatorTypes.GREATER_THAN, '25');
    expect(evaluateRule(rule, testData)).toBe(true);
    
    const rule2 = createRuleItem('age', OperatorTypes.GREATER_THAN, '30');
    expect(evaluateRule(rule2, testData)).toBe(false);
  });

  it('应该正确评估小于操作符', () => {
    const rule = createRuleItem('age', OperatorTypes.LESS_THAN, '30');
    expect(evaluateRule(rule, testData)).toBe(true);
  });

  it('应该正确评估包含操作符', () => {
    const rule = createRuleItem('name', OperatorTypes.CONTAINS, '三');
    expect(evaluateRule(rule, testData)).toBe(true);
    
    const rule2 = createRuleItem('name', OperatorTypes.CONTAINS, '四');
    expect(evaluateRule(rule2, testData)).toBe(false);
  });

  it('应该正确评估不包含操作符', () => {
    const rule = createRuleItem('name', OperatorTypes.NOT_CONTAINS, '四');
    expect(evaluateRule(rule, testData)).toBe(true);
  });

  it('应该正确评估开头操作符', () => {
    const rule = createRuleItem('name', OperatorTypes.STARTS_WITH, '张');
    expect(evaluateRule(rule, testData)).toBe(true);
  });

  it('应该正确评估结尾操作符', () => {
    const rule = createRuleItem('name', OperatorTypes.ENDS_WITH, '三');
    expect(evaluateRule(rule, testData)).toBe(true);
  });
});

describe('规则组评估', () => {
  const testData = {
    name: '张三',
    age: 28,
    city: '北京'
  };

  it('空规则组应该返回true', () => {
    const group = createRuleGroup();
    expect(evaluateGroup(group, testData)).toBe(true);
  });

  it('AND逻辑需要所有规则都为true', () => {
    const group = createRuleGroup(LogicTypes.AND);
    const rule1 = createRuleItem('name', OperatorTypes.CONTAINS, '张');
    const rule2 = createRuleItem('age', OperatorTypes.GREATER_THAN, '25');
    
    const groupWithRules = addChildToGroup(
      addChildToGroup(group, group.id, rule1),
      group.id,
      rule2
    );
    
    expect(evaluateGroup(groupWithRules, testData)).toBe(true);
    
    const rule3 = createRuleItem('city', OperatorTypes.EQUALS, '上海');
    const groupWithFalseRule = addChildToGroup(groupWithRules, group.id, rule3);
    
    expect(evaluateGroup(groupWithFalseRule, testData)).toBe(false);
  });

  it('OR逻辑只需要任一规则为true', () => {
    const group = createRuleGroup(LogicTypes.OR);
    const rule1 = createRuleItem('name', OperatorTypes.CONTAINS, '李');
    const rule2 = createRuleItem('age', OperatorTypes.GREATER_THAN, '25');
    
    const groupWithRules = addChildToGroup(
      addChildToGroup(group, group.id, rule1),
      group.id,
      rule2
    );
    
    expect(evaluateGroup(groupWithRules, testData)).toBe(true);
  });

  it('应该支持嵌套规则组', () => {
    const rootGroup = createRuleGroup(LogicTypes.AND);
    const nestedGroup = createRuleGroup(LogicTypes.OR);
    
    const rule1 = createRuleItem('name', OperatorTypes.CONTAINS, '张');
    const rule2 = createRuleItem('city', OperatorTypes.EQUALS, '上海');
    const rule3 = createRuleItem('age', OperatorTypes.GREATER_THAN, '25');
    
    const nestedWithRules = addChildToGroup(
      addChildToGroup(nestedGroup, nestedGroup.id, rule2),
      nestedGroup.id,
      rule3
    );
    
    const finalGroup = addChildToGroup(
      addChildToGroup(rootGroup, rootGroup.id, rule1),
      rootGroup.id,
      nestedWithRules
    );
    
    expect(evaluateGroup(finalGroup, testData)).toBe(true);
  });
});

describe('数据过滤', () => {
  const sampleData = [
    { name: '张三', age: 28, city: '北京' },
    { name: '李四', age: 32, city: '上海' },
    { name: '王五', age: 25, city: '北京' },
    { name: '赵六', age: 35, city: '广州' }
  ];

  it('应该根据规则过滤数据', () => {
    const group = createRuleGroup();
    const rule = createRuleItem('city', OperatorTypes.EQUALS, '北京');
    const groupWithRule = addChildToGroup(group, group.id, rule);
    
    const filtered = filterData(groupWithRule, sampleData);
    
    expect(filtered.length).toBe(2);
    expect(filtered.every(item => item.city === '北京')).toBe(true);
  });

  it('空规则应该返回所有数据', () => {
    const group = createRuleGroup();
    const filtered = filterData(group, sampleData);
    
    expect(filtered.length).toBe(4);
  });

  it('应该支持复杂的嵌套规则', () => {
    const rootGroup = createRuleGroup(LogicTypes.AND);
    const nestedGroup = createRuleGroup(LogicTypes.OR);
    
    const rule1 = createRuleItem('age', OperatorTypes.GREATER_THAN, '26');
    const rule2 = createRuleItem('city', OperatorTypes.EQUALS, '北京');
    const rule3 = createRuleItem('city', OperatorTypes.EQUALS, '上海');
    
    const nestedWithRules = addChildToGroup(
      addChildToGroup(nestedGroup, nestedGroup.id, rule2),
      nestedGroup.id,
      rule3
    );
    
    const finalGroup = addChildToGroup(
      addChildToGroup(rootGroup, rootGroup.id, rule1),
      rootGroup.id,
      nestedWithRules
    );
    
    const filtered = filterData(finalGroup, sampleData);
    
    expect(filtered.length).toBe(2);
    expect(filtered[0].name).toBe('张三');
    expect(filtered[1].name).toBe('李四');
  });
});

describe('规则操作', () => {
  beforeEach(() => {
    resetIdCounter();
  });

  it('应该通过ID查找节点', () => {
    const group = createRuleGroup();
    const rule = createRuleItem();
    const groupWithRule = addChildToGroup(group, group.id, rule);
    
    const foundGroup = findNodeById(groupWithRule, group.id);
    const foundRule = findNodeById(groupWithRule, rule.id);
    
    expect(foundGroup).toBeDefined();
    expect(foundRule).toBeDefined();
  });

  it('应该更新规则', () => {
    const group = createRuleGroup();
    const rule = createRuleItem('name', OperatorTypes.CONTAINS, 'test');
    const groupWithRule = addChildToGroup(group, group.id, rule);
    
    const updated = updateRule(groupWithRule, rule.id, { value: 'updated' });
    const foundRule = findNodeById(updated, rule.id);
    
    expect(foundRule.value).toBe('updated');
  });

  it('应该从组中移除子项', () => {
    const group = createRuleGroup();
    const rule1 = createRuleItem();
    const rule2 = createRuleItem();
    
    const groupWithRules = addChildToGroup(
      addChildToGroup(group, group.id, rule1),
      group.id,
      rule2
    );
    
    expect(groupWithRules.children.length).toBe(2);
    
    const afterRemove = removeChildFromGroup(groupWithRules, group.id, rule1.id);
    
    expect(afterRemove.children.length).toBe(1);
    expect(afterRemove.children[0].id).toBe(rule2.id);
  });
});

describe('导入导出', () => {
  beforeEach(() => {
    resetIdCounter();
  });

  it('应该导出规则为JSON', () => {
    const group = createRuleGroup();
    const rule = createRuleItem('name', OperatorTypes.CONTAINS, 'test');
    const groupWithRule = addChildToGroup(group, group.id, rule);
    
    const json = exportRules(groupWithRule);
    const parsed = JSON.parse(json);
    
    expect(parsed.id).toBe(group.id);
    expect(parsed.type).toBe('group');
    expect(parsed.children.length).toBe(1);
  });

  it('应该导入有效的JSON规则', () => {
    const json = JSON.stringify({
      id: 'test_group',
      type: 'group',
      logic: 'AND',
      children: [
        {
          id: 'test_rule',
          type: 'rule',
          field: 'name',
          operator: 'contains',
          value: 'test'
        }
      ]
    });
    
    const result = importRules(json);
    
    expect(result.valid).toBe(true);
    expect(result.rules.id).toBe('test_group');
    expect(result.rules.children.length).toBe(1);
  });

  it('应该拒绝无效的JSON', () => {
    const result = importRules('invalid json {{{');
    
    expect(result.valid).toBe(false);
    expect(result.error).toBeDefined();
  });

  it('应该拒绝无效的规则格式', () => {
    const json = JSON.stringify({
      some: 'invalid',
      structure: 'data'
    });
    
    const result = importRules(json);
    
    expect(result.valid).toBe(false);
    expect(result.error).toContain('无效');
  });
});
