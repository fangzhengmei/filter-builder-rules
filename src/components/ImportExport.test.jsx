import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import ImportExport from './ImportExport';

describe('ImportExport 组件', () => {
  it('应该渲染所有基本元素', () => {
    const onTextChange = vi.fn();
    const onExport = vi.fn();
    const onImport = vi.fn();
    const onClear = vi.fn();

    render(
      <ImportExport
        text=""
        error=""
        onTextChange={onTextChange}
        onExport={onExport}
        onImport={onImport}
        onClear={onClear}
      />
    );

    expect(screen.getByLabelText('规则JSON')).toBeInTheDocument();
    expect(screen.getByText('导出规则')).toBeInTheDocument();
    expect(screen.getByText('导入规则')).toBeInTheDocument();
    expect(screen.getByText('重置')).toBeInTheDocument();
  });

  it('应该显示提供的文本', () => {
    const testText = '{"test": "data"}';
    const onTextChange = vi.fn();
    const onExport = vi.fn();
    const onImport = vi.fn();
    const onClear = vi.fn();

    render(
      <ImportExport
        text={testText}
        error=""
        onTextChange={onTextChange}
        onExport={onExport}
        onImport={onImport}
        onClear={onClear}
      />
    );

    expect(screen.getByLabelText('规则JSON').value).toBe(testText);
  });

  it('应该显示错误信息', () => {
    const errorMsg = '测试错误信息';
    const onTextChange = vi.fn();
    const onExport = vi.fn();
    const onImport = vi.fn();
    const onClear = vi.fn();

    render(
      <ImportExport
        text=""
        error={errorMsg}
        onTextChange={onTextChange}
        onExport={onExport}
        onImport={onImport}
        onClear={onClear}
      />
    );

    expect(screen.getByText(errorMsg)).toBeInTheDocument();
  });

  it('更改文本应该调用onTextChange', () => {
    const onTextChange = vi.fn();
    const onExport = vi.fn();
    const onImport = vi.fn();
    const onClear = vi.fn();

    render(
      <ImportExport
        text=""
        error=""
        onTextChange={onTextChange}
        onExport={onExport}
        onImport={onImport}
        onClear={onClear}
      />
    );

    const textarea = screen.getByLabelText('规则JSON');
    fireEvent.change(textarea, { target: { value: '新的文本' } });

    expect(onTextChange).toHaveBeenCalledWith('新的文本');
  });

  it('点击导出按钮应该调用onExport', () => {
    const onTextChange = vi.fn();
    const onExport = vi.fn();
    const onImport = vi.fn();
    const onClear = vi.fn();

    render(
      <ImportExport
        text=""
        error=""
        onTextChange={onTextChange}
        onExport={onExport}
        onImport={onImport}
        onClear={onClear}
      />
    );

    fireEvent.click(screen.getByText('导出规则'));

    expect(onExport).toHaveBeenCalled();
  });

  it('点击导入按钮应该调用onImport', () => {
    const onTextChange = vi.fn();
    const onExport = vi.fn();
    const onImport = vi.fn();
    const onClear = vi.fn();

    render(
      <ImportExport
        text=""
        error=""
        onTextChange={onTextChange}
        onExport={onExport}
        onImport={onImport}
        onClear={onClear}
      />
    );

    fireEvent.click(screen.getByText('导入规则'));

    expect(onImport).toHaveBeenCalled();
  });

  it('点击重置按钮应该调用onClear', () => {
    const onTextChange = vi.fn();
    const onExport = vi.fn();
    const onImport = vi.fn();
    const onClear = vi.fn();

    render(
      <ImportExport
        text=""
        error=""
        onTextChange={onTextChange}
        onExport={onExport}
        onImport={onImport}
        onClear={onClear}
      />
    );

    fireEvent.click(screen.getByText('重置'));

    expect(onClear).toHaveBeenCalled();
  });

  it('没有错误时不应该显示错误信息', () => {
    const onTextChange = vi.fn();
    const onExport = vi.fn();
    const onImport = vi.fn();
    const onClear = vi.fn();

    render(
      <ImportExport
        text=""
        error=""
        onTextChange={onTextChange}
        onExport={onExport}
        onImport={onImport}
        onClear={onClear}
      />
    );

    const errorElement = screen.queryByText('测试错误信息');
    expect(errorElement).not.toBeInTheDocument();
  });
});
