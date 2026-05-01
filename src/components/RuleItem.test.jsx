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

describe('RuleItem 组件 - 字段切换边界场景', () => {
  beforeEach(() => {
    resetIdCounter();
  });

  describe('从 string 类型切换', () => {
    it('string → number: 应该设置默认操作符为 GREATER_THAN，值为空', () => {
      const rule = createRuleItem('name', OperatorTypes.CONTAINS, '张三');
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

    it('string → boolean: 应该设置默认操作符为 EQUALS，值为 true', () => {
      const rule = createRuleItem('name', OperatorTypes.CONTAINS, '张三');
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
      fireEvent.change(fieldSelect, { target: { value: 'active' } });

      expect(onUpdate).toHaveBeenCalledWith({
        field: 'active',
        operator: OperatorTypes.EQUALS,
        value: 'true'
      });
    });

    it('string → string: 应该保持默认操作符为 CONTAINS，值为空', () => {
      const rule = createRuleItem('name', OperatorTypes.CONTAINS, '张三');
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
      fireEvent.change(fieldSelect, { target: { value: 'city' } });

      expect(onUpdate).toHaveBeenCalledWith({
        field: 'city',
        operator: OperatorTypes.CONTAINS,
        value: ''
      });
    });
  });

  describe('从 number 类型切换', () => {
    it('number → string: 应该设置默认操作符为 CONTAINS，值为空', () => {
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

      const fieldSelect = screen.getByLabelText('字段');
      fireEvent.change(fieldSelect, { target: { value: 'name' } });

      expect(onUpdate).toHaveBeenCalledWith({
        field: 'name',
        operator: OperatorTypes.CONTAINS,
        value: ''
      });
    });

    it('number → boolean: 应该设置默认操作符为 EQUALS，值为 true', () => {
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

      const fieldSelect = screen.getByLabelText('字段');
      fireEvent.change(fieldSelect, { target: { value: 'active' } });

      expect(onUpdate).toHaveBeenCalledWith({
        field: 'active',
        operator: OperatorTypes.EQUALS,
        value: 'true'
      });
    });

    it('number → number: 应该保持默认操作符为 GREATER_THAN，值为空', () => {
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

      const fieldSelect = screen.getByLabelText('字段');
      fireEvent.change(fieldSelect, { target: { value: 'salary' } });

      expect(onUpdate).toHaveBeenCalledWith({
        field: 'salary',
        operator: OperatorTypes.GREATER_THAN,
        value: ''
      });
    });
  });

  describe('从 boolean 类型切换', () => {
    it('boolean → string: 应该设置默认操作符为 CONTAINS，值为空', () => {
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

      const fieldSelect = screen.getByLabelText('字段');
      fireEvent.change(fieldSelect, { target: { value: 'name' } });

      expect(onUpdate).toHaveBeenCalledWith({
        field: 'name',
        operator: OperatorTypes.CONTAINS,
        value: ''
      });
    });

    it('boolean → number: 应该设置默认操作符为 GREATER_THAN，值为空', () => {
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

      const fieldSelect = screen.getByLabelText('字段');
      fireEvent.change(fieldSelect, { target: { value: 'age' } });

      expect(onUpdate).toHaveBeenCalledWith({
        field: 'age',
        operator: OperatorTypes.GREATER_THAN,
        value: ''
      });
    });
  });
});

describe('RuleItem 组件 - 操作符选项显示', () => {
  beforeEach(() => {
    resetIdCounter();
  });

  it('string 类型字段应该显示所有字符串相关操作符', () => {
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
    expect(operatorSelect).toHaveTextContent('等于');
    expect(operatorSelect).toHaveTextContent('不等于');
    expect(operatorSelect).toHaveTextContent('包含');
    expect(operatorSelect).toHaveTextContent('不包含');
    expect(operatorSelect).toHaveTextContent('开头');
    expect(operatorSelect).toHaveTextContent('结尾');
  });

  it('number 类型字段应该显示所有数字相关操作符', () => {
    const rule = createRuleItem('age', OperatorTypes.GREATER_THAN, '');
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
    expect(operatorSelect).toHaveTextContent('等于');
    expect(operatorSelect).toHaveTextContent('不等于');
    expect(operatorSelect).toHaveTextContent('大于');
    expect(operatorSelect).toHaveTextContent('小于');
  });

  it('boolean 类型字段应该只显示等于和不等于操作符', () => {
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

    const operatorSelect = screen.getByLabelText('操作符');
    expect(operatorSelect).toHaveTextContent('等于');
    expect(operatorSelect).toHaveTextContent('不等于');
  });

  it('string 类型字段不应该显示数字专属操作符', () => {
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
    expect(operatorSelect).not.toHaveTextContent('大于');
    expect(operatorSelect).not.toHaveTextContent('小于');
  });

  it('number 类型字段不应该显示字符串专属操作符', () => {
    const rule = createRuleItem('age', OperatorTypes.GREATER_THAN, '');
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
    expect(operatorSelect).not.toHaveTextContent('包含');
    expect(operatorSelect).not.toHaveTextContent('不包含');
    expect(operatorSelect).not.toHaveTextContent('开头');
    expect(operatorSelect).not.toHaveTextContent('结尾');
  });
});

describe('RuleItem 组件 - 回归测试', () => {
  beforeEach(() => {
    resetIdCounter();
  });

  it('切换字段时应该清空原有值（防止类型不兼容的值残留', () => {
    const rule = createRuleItem('name', OperatorTypes.CONTAINS, '张三');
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

    const callArgs = onUpdate.mock.calls[0][0];
    expect(callArgs.value).toBe('');
    expect(callArgs.value).not.toBe('张三');
  });

  it('切换到布尔类型时应该设置默认值为 true 而非空字符串', () => {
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
    fireEvent.change(fieldSelect, { target: { value: 'active' } });

    const callArgs = onUpdate.mock.calls[0][0];
    expect(callArgs.value).toBe('true');
    expect(callArgs.value).not.toBe('');
  });

  it('切换字段时应该同时更新字段、操作符和值三个属性', () => {
    const rule = createRuleItem('name', OperatorTypes.CONTAINS, '张三');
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
    fireEvent.change(fieldSelect, { target: { value: 'active' } });

    const callArgs = onUpdate.mock.calls[0][0];
    expect(callArgs.field).toBeDefined();
    expect(callArgs.operator).toBeDefined();
    expect(callArgs.value).toBeDefined();
  });

  it('选择相同字段时不应触发更新', () => {
    const rule = createRuleItem('name', OperatorTypes.CONTAINS, '张三');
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
    fireEvent.change(fieldSelect, { target: { value: 'name' } });

    expect(onUpdate).not.toHaveBeenCalled();
  });
});
