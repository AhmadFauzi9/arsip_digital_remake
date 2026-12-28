import Icon from "./Icon";

export default function AccountPasswordCell({ name, password, visible, onToggle, onReset, children }) {
  return <div className="teacher-password"><span>{visible ? password : "••••••••"}</span>
    <button type="button" aria-label={`${visible ? "Sembunyikan" : "Lihat"} sandi contoh ${name}`} onClick={onToggle}><Icon name={visible ? "eye-slash" : "eye"} /></button>
    <button type="button" data-ui-tooltip="Reset sandi (simulasi)" aria-label={`Reset sandi contoh ${name}`} onClick={onReset}><Icon name="arrows-rotate" source="fontawesome" /></button>
    {children}
  </div>;
}
