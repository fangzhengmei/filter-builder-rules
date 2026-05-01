import { LogicTypes, FieldDefinitions } from '../utils/rules';
import RuleItem from './RuleItem';

function RuleGroup({ group, isRoot, onAddRule, onAddGroup, onRemoveItem, onUpdateRule, onUpdateGroup, parentId }) {
  const handleLogicChange = (logic) => {
    onUpdateGroup(group.id, { logic });
  };

  return (
    <div className={`rule-group ${!isRoot ? 'nested' : ''}`}>
      <div className="group-header">
        <div className="logic-selector">
          <button
            className={`logic-btn ${group.logic === LogicTypes.AND ? 'active' : ''}`}
            onClick={() => handleLogicChange(LogicTypes.AND)}
          >
            AND
          </button>
          <button
            className={`logic-btn ${group.logic === LogicTypes.OR ? 'active' : ''}`}
            onClick={() => handleLogicChange(LogicTypes.OR)}
          >
            OR
          </button>
        </div>
        
        <div className="group-actions">
          <button
            className="action-btn add"
            onClick={() => onAddRule(group.id)}
          >
            + 添加规则
          </button>
          <button
            className="action-btn add-group"
            onClick={() => onAddGroup(group.id)}
          >
            + 添加组
          </button>
          {!isRoot && (
            <button
              className="action-btn delete"
              onClick={() => onRemoveItem(parentId, group.id)}
            >
              删除组
            </button>
          )}
        </div>
      </div>

      <div className="group-content">
        {group.children.length === 0 ? (
          <div className="no-rules">暂无规则，点击上方按钮添加</div>
        ) : (
          group.children.map(child => {
            if (child.type === 'group') {
              return (
                <RuleGroup
                  key={child.id}
                  group={child}
                  isRoot={false}
                  parentId={group.id}
                  onAddRule={onAddRule}
                  onAddGroup={onAddGroup}
                  onRemoveItem={onRemoveItem}
                  onUpdateRule={onUpdateRule}
                  onUpdateGroup={onUpdateGroup}
                />
              );
            } else {
              return (
                <RuleItem
                  key={child.id}
                  rule={child}
                  fields={FieldDefinitions}
                  onUpdate={(updates) => onUpdateRule(child.id, updates)}
                  onDelete={() => onRemoveItem(group.id, child.id)}
                />
              );
            }
          })
        )}
      </div>
    </div>
  );
}

export default RuleGroup;
