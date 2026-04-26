import { getLocaleGroup } from '../data/locales';

export default function LocaleVariants({ skillId, onSelectVariant }) {
  const group = getLocaleGroup(skillId);
  if (!group) return null;

  return (
    <div className="locale-variants">
      <div className="lv-title">Jurisdiction Variants</div>
      <div className="lv-parent">
        Parent: <strong>{group.parent.name}</strong>
      </div>
      <div className="lv-list">
        {group.variants.map((v) => (
          <div
            key={v.id}
            className={`lv-item ${v.id === skillId ? 'lv-current' : ''}`}
            onClick={() => v.id !== skillId && onSelectVariant?.(v.id)}
          >
            <span className="lv-flag">{v.flag}</span>
            <div className="lv-info">
              <div className="lv-locale">{v.locale}</div>
              <div className="lv-jurisdiction">{v.jurisdiction}</div>
            </div>
            {v.id === skillId && <span className="lv-badge">Current</span>}
          </div>
        ))}
      </div>
    </div>
  );
}
