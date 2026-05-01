function ResultsPreview({ data, totalCount }) {
  return (
    <>
      <h2>匹配结果</h2>
      
      <div className="results-header">
        <span className="results-count">
          匹配 {data.length} / {totalCount} 条记录
        </span>
      </div>

      {data.length === 0 ? (
        <div className="no-results">暂无匹配结果，请调整筛选规则</div>
      ) : (
        <table className="results-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>姓名</th>
              <th>年龄</th>
              <th>城市</th>
              <th>部门</th>
              <th>薪资</th>
              <th>状态</th>
            </tr>
          </thead>
          <tbody>
            {data.map(item => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.name}</td>
                <td>{item.age}</td>
                <td>{item.city}</td>
                <td>{item.department}</td>
                <td>{item.salary}</td>
                <td>{item.active ? '在职' : '离职'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}

export default ResultsPreview;
