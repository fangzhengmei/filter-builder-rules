import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import ResultsPreview from './ResultsPreview';

describe('ResultsPreview 组件', () => {
  const sampleData = [
    { id: 1, name: '张三', age: 28, city: '北京', department: '技术部', salary: 15000, active: true },
    { id: 2, name: '李四', age: 32, city: '上海', department: '市场部', salary: 18000, active: false }
  ];

  it('应该渲染标题和结果计数', () => {
    render(<ResultsPreview data={sampleData} totalCount={10} />);

    expect(screen.getByText('匹配结果')).toBeInTheDocument();
    expect(screen.getByText('匹配 2 / 10 条记录')).toBeInTheDocument();
  });

  it('应该渲染数据表格', () => {
    render(<ResultsPreview data={sampleData} totalCount={2} />);

    expect(screen.getByText('ID')).toBeInTheDocument();
    expect(screen.getByText('姓名')).toBeInTheDocument();
    expect(screen.getByText('年龄')).toBeInTheDocument();
    expect(screen.getByText('城市')).toBeInTheDocument();
    expect(screen.getByText('部门')).toBeInTheDocument();
    expect(screen.getByText('薪资')).toBeInTheDocument();
    expect(screen.getByText('状态')).toBeInTheDocument();
  });

  it('应该显示所有数据行', () => {
    render(<ResultsPreview data={sampleData} totalCount={2} />);

    expect(screen.getByText('张三')).toBeInTheDocument();
    expect(screen.getByText('李四')).toBeInTheDocument();
    expect(screen.getByText('北京')).toBeInTheDocument();
    expect(screen.getByText('上海')).toBeInTheDocument();
  });

  it('应该正确显示在职状态', () => {
    render(<ResultsPreview data={sampleData} totalCount={2} />);

    const rows = screen.getAllByRole('row');
    expect(rows[1]).toHaveTextContent('在职');
    expect(rows[2]).toHaveTextContent('离职');
  });

  it('空数据应该显示提示信息', () => {
    render(<ResultsPreview data={[]} totalCount={10} />);

    expect(screen.getByText('暂无匹配结果，请调整筛选规则')).toBeInTheDocument();
    expect(screen.queryByRole('table')).not.toBeInTheDocument();
  });

  it('空数据应该显示正确的计数', () => {
    render(<ResultsPreview data={[]} totalCount={10} />);

    expect(screen.getByText('匹配 0 / 10 条记录')).toBeInTheDocument();
  });

  it('数据为0时表格应该不存在', () => {
    render(<ResultsPreview data={[]} totalCount={0} />);

    const table = screen.queryByRole('table');
    expect(table).not.toBeInTheDocument();
  });
});
