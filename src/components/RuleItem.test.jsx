import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import RuleItem from './RuleItem';
import { resetIdCounter, createRuleItem, OperatorTypes, FieldDefinitions } from '../utils/rules';

describe('RuleItem 组件', () => {
  beforeEach(() => {
    resetIdCounter();
  });

  it('应该渲染规则项的所有元素', () => {
    const rule = createRuleItem();
    const onUpdate = vi.fn();
    const onDelete = vi.fn();

    render(
      <RuleItem
        rule={rule}
        fields={FieldDefinitions}
        onUpdate={onUpdate}
        onDelete={onDelete}
      />
    );

    expect(screen.getByLabelText('字段')).toBeInTheDocument();
    expect(screen.getByLabelText('操作符')).toBeInTheDocument();
    expect(screen.getByLabelText('值')).toBeInTheDocument();
    expect(screen.getByLabelText('删除规则')).toBeInTheDocument();
  });

  it('应该显示所有字段选项', () => {
    const rule = createRuleItem();
    const onUpdate = vi.fn();
    const onDelete = vi.fn();

    render(
      <RuleItem
        rule={rule}
        fields={FieldDefinitions}
        onUpdate={onUpdate}
        onDelete={onDelete}
      />
    );

    const fieldSelect = screen.getByLabelText('字段');
    
    FieldDefinitions.forEach(field => {
      expect(fieldSelect).toHaveTextContent(field.label);
    });
  });

  it('更改字段时应该调用onUpdate', () => {
    const rule = createRuleItem('name', OperatorTypes.CONTAINS, '');
    const onUpdate = vi.fn();
    const onDelete = vi.fn();

    render(
      <RuleItem
        rule={rule}
        fields={FieldDefinitions}
        onUpdate={onUpdate}
        onDelete={onDelete}
      />
    );

    const fieldSelect = screen.getByLabelText('字段');
    fireEvent.change(fieldSelect, { target: { value: 'age' } });

    expect(onUpdate).toHaveBeenCalledWith({
      field: 'age',
      operator: OperatorTypes.GREATER_THAN,
      value: ''
    });
  });

  it('更改操作符时应该调用onUpdate', () => {
    const rule = createRuleItem('name', OperatorTypes.CONTAINS, '');
    const onUpdate = vi.fn();
    const onDelete = vi.fn();

    render(
      <RuleItem
        rule={rule}
        fields={FieldDefinitions}
        onUpdate={onUpdate}
        onDelete={onDelete}
      />
    );

    const operatorSelect = screen.getByLabelText('操作符');
    fireEvent.change(operatorSelect, { target: { value: OperatorTypes.NOT_CONTAINS } });

    expect(onUpdate).toHaveBeenCalledWith({
      operator: OperatorTypes.NOT_CONTAINS
    });
  });

  it('更改值时应该调用onUpdate', () => {
    const rule = createRuleItem('name', OperatorTypes.CONTAINS, '');
    const onUpdate = vi.fn();
    const onDelete = vi.fn();

    render(
      <RuleItem
        rule={rule}
        fields={FieldDefinitions}
        onUpdate={onUpdate}
        onDelete={onDelete}
      />
    );

    const valueInput = screen.getByLabelText('值');
    fireEvent.change(valueInput, { target: { value: '测试值' } });

    expect(onUpdate).toHaveBeenCalledWith({
      value: '测试值'
    });
  });

  it('点击删除按钮应该调用onDelete', () => {
    const rule = createRuleItem();
    const onUpdate = vi.fn();
    const onDelete = vi.fn();

    render(
      <RuleItem
        rule={rule}
        fields={FieldDefinitions}
        onUpdate={onUpdate}
        onDelete={onDelete}
      />
    );

    const deleteButton = screen.getByLabelText('删除规则');
    fireEvent.click(deleteButton);

    expect(onDelete).toHaveBeenCalled();
  });

  it('布尔类型字段应该显示选择框而不是输入框', () => {
    const rule = createRuleItem('active', OperatorTypes.EQUALS, 'true');
    const onUpdate = vi.fn();
    const onDelete = vi.fn();

    render(
      <RuleItem
        rule={rule}
        fields={FieldDefinitions}
        onUpdate={onUpdate}
        onDelete={onDelete}
      />
    );

    const valueSelect = screen.getByLabelText('值');
    expect(valueSelect.tagName).toBe('SELECT');
    expect(valueSelect).toHaveTextContent('是');
    expect(valueSelect).toHaveTextContent('否');
  });

  it('数字类型字段应该显示数字输入框', () => {
    const rule = createRuleItem('age', OperatorTypes.GREATER_THAN, '25');
    const onUpdate = vi.fn();
    const onDelete = vi.fn();

    render(
      <RuleItem
        rule={rule}
        fields={FieldDefinitions}
        onUpdate={onUpdate}
        onDelete={onDelete}
      />
    );

    const valueInput = screen.getByLabelText('值');
    expect(valueInput.type).toBe('number');
  });
});
