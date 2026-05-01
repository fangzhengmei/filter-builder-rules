import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import RuleGroup from './RuleGroup';
import { resetIdCounter, createRuleGroup, createRuleItem, addChildToGroup, LogicTypes, FieldDefinitions } from '../utils/rules';

describe('RuleGroup 组件', () => {
  beforeEach(() => {
    resetIdCounter();
  });

  it('应该渲染规则组的基本元素', () => {
    const group = createRuleGroup();
    const onAddRule = vi.fn();
    const onAddGroup = vi.fn();
    const onRemoveItem = vi.fn();
    const onUpdateRule = vi.fn();
    const onUpdateGroup = vi.fn();

    render(
      <RuleGroup
        group={group}
        isRoot={true}
        onAddRule={onAddRule}
        onAddGroup={onAddGroup}
        onRemoveItem={onRemoveItem}
        onUpdateRule={onUpdateRule}
        onUpdateGroup={onUpdateGroup}
      />
    );

    expect(screen.getByText('AND')).toBeInTheDocument();
    expect(screen.getByText('OR')).toBeInTheDocument();
    expect(screen.getByText('+ 添加规则')).toBeInTheDocument();
    expect(screen.getByText('+ 添加组')).toBeInTheDocument();
  });

  it('根组不应该显示删除按钮', () => {
    const group = createRuleGroup();
    const onAddRule = vi.fn();
    const onAddGroup = vi.fn();
    const onRemoveItem = vi.fn();
    const onUpdateRule = vi.fn();
    const onUpdateGroup = vi.fn();

    render(
      <RuleGroup
        group={group}
        isRoot={true}
        onAddRule={onAddRule}
        onAddGroup={onAddGroup}
        onRemoveItem={onRemoveItem}
        onUpdateRule={onUpdateRule}
        onUpdateGroup={onUpdateGroup}
      />
    );

    expect(screen.queryByText('删除组')).not.toBeInTheDocument();
  });

  it('非根组应该显示删除按钮', () => {
    const group = createRuleGroup();
    const onAddRule = vi.fn();
    const onAddGroup = vi.fn();
    const onRemoveItem = vi.fn();
    const onUpdateRule = vi.fn();
    const onUpdateGroup = vi.fn();

    render(
      <RuleGroup
        group={group}
        isRoot={false}
        parentId="parent_123"
        onAddRule={onAddRule}
        onAddGroup={onAddGroup}
        onRemoveItem={onRemoveItem}
        onUpdateRule={onUpdateRule}
        onUpdateGroup={onUpdateGroup}
      />
    );

    expect(screen.getByText('删除组')).toBeInTheDocument();
  });

  it('点击逻辑按钮应该更改逻辑类型', () => {
    const group = createRuleGroup(LogicTypes.AND);
    const onAddRule = vi.fn();
    const onAddGroup = vi.fn();
    const onRemoveItem = vi.fn();
    const onUpdateRule = vi.fn();
    const onUpdateGroup = vi.fn();

    render(
      <RuleGroup
        group={group}
        isRoot={true}
        onAddRule={onAddRule}
        onAddGroup={onAddGroup}
        onRemoveItem={onRemoveItem}
        onUpdateRule={onUpdateRule}
        onUpdateGroup={onUpdateGroup}
      />
    );

    const orButton = screen.getByText('OR');
    fireEvent.click(orButton);

    expect(onUpdateGroup).toHaveBeenCalledWith(group.id, { logic: LogicTypes.OR });
  });

  it('点击添加规则按钮应该调用onAddRule', () => {
    const group = createRuleGroup();
    const onAddRule = vi.fn();
    const onAddGroup = vi.fn();
    const onRemoveItem = vi.fn();
    const onUpdateRule = vi.fn();
    const onUpdateGroup = vi.fn();

    render(
      <RuleGroup
        group={group}
        isRoot={true}
        onAddRule={onAddRule}
        onAddGroup={onAddGroup}
        onRemoveItem={onRemoveItem}
        onUpdateRule={onUpdateRule}
        onUpdateGroup={onUpdateGroup}
      />
    );

    const addRuleButton = screen.getByText('+ 添加规则');
    fireEvent.click(addRuleButton);

    expect(onAddRule).toHaveBeenCalledWith(group.id);
  });

  it('点击添加组按钮应该调用onAddGroup', () => {
    const group = createRuleGroup();
    const onAddRule = vi.fn();
    const onAddGroup = vi.fn();
    const onRemoveItem = vi.fn();
    const onUpdateRule = vi.fn();
    const onUpdateGroup = vi.fn();

    render(
      <RuleGroup
        group={group}
        isRoot={true}
        onAddRule={onAddRule}
        onAddGroup={onAddGroup}
        onRemoveItem={onRemoveItem}
        onUpdateRule={onUpdateRule}
        onUpdateGroup={onUpdateGroup}
      />
    );

    const addGroupButton = screen.getByText('+ 添加组');
    fireEvent.click(addGroupButton);

    expect(onAddGroup).toHaveBeenCalledWith(group.id);
  });

  it('空规则组应该显示提示信息', () => {
    const group = createRuleGroup();
    const onAddRule = vi.fn();
    const onAddGroup = vi.fn();
    const onRemoveItem = vi.fn();
    const onUpdateRule = vi.fn();
    const onUpdateGroup = vi.fn();

    render(
      <RuleGroup
        group={group}
        isRoot={true}
        onAddRule={onAddRule}
        onAddGroup={onAddGroup}
        onRemoveItem={onRemoveItem}
        onUpdateRule={onUpdateRule}
        onUpdateGroup={onUpdateGroup}
      />
    );

    expect(screen.getByText('暂无规则，点击上方按钮添加')).toBeInTheDocument();
  });

  it('应该渲染嵌套的规则组', () => {
    const rootGroup = createRuleGroup();
    const nestedGroup = createRuleGroup();
    const rule = createRuleItem();
    
    const rootGroup.children = [nestedGroup, rule];
    
    const onAddRule = vi.fn();
    const onAddGroup = vi.fn();
    const onRemoveItem = vi.fn();
    const onUpdateRule = vi.fn();
    const onUpdateGroup = vi.fn();

    render(
      <RuleGroup
        group={rootGroup}
        isRoot={true}
        onAddRule={onAddRule}
        onAddGroup={onAddGroup}
        onRemoveItem={onRemoveItem}
        onUpdateRule={onUpdateRule}
        onUpdateGroup={onUpdateGroup}
      />
    );

    const groupElements = document.querySelectorAll('.rule-group');
    expect(groupElements.length).toBe(2);
  });
});
