import Icon from "@/components/ui/Icon";
import ClearableInput from "@/components/ui/ClearableInput";
import InfoHint from "@/components/ui/InfoHint";
import { ACCESS_ACTIONS, ACCESS_GROUPS, ACCESS_PRESETS } from "../models/permissions";

export default function AccessPermissions({ state }) {
  const user = state.selected;
  if (!user) return <section className="access-editor ui-card"><p className="access-empty">Pilih pengguna untuk mengatur hak akses.</p></section>;
  return <section className="access-editor ui-card" aria-label="Izin pengguna">
    <header className="access-editor-heading"><div><h2>{user.name}</h2><p>@{user.username}<span>·</span>{user.role}</p></div><div className="access-inline-heading">
      <InfoHint key={user.id} label="Informasi aturan hak akses" title="Aturan hak akses">
        <p>Izin tindakan otomatis menyertakan Lihat. Menonaktifkan Lihat menghapus seluruh izin fitur tersebut.</p>
        <p>Pola Guru, Wali Kelas atau Staf mengganti seluruh draft izin tanpa mengubah peran pengguna. Terapkan perubahan melalui Simpan Akses.</p>
        {user.locked ? <p>Admin memiliki akses penuh. Izin ini tidak dapat diubah.</p> : !user.active ? <p>Akun nonaktif. Izin tersimpan akan digunakan saat akun diaktifkan.</p> : null}
      </InfoHint><span className="access-count">{state.draft.length} izin</span>
    </div></header>
    <div className="access-editor-tools">
      <label className="access-search ui-focus-shell"><Icon name="magnifying-glass" /><ClearableInput type="search" aria-label="Cari fitur" placeholder="Cari fitur..." value={state.featureQuery} onValueChange={state.setFeatureQuery} /></label>
      <select aria-label="Kategori fitur" value={state.group} onChange={event => state.setGroup(event.target.value)}><option value="">Semua kategori</option>{ACCESS_GROUPS.map(group => <option key={group.id} value={group.id}>{group.label}</option>)}</select>
      <select aria-label="Pola akses" disabled={user.locked} value={state.preset} onChange={event => state.applyPreset(event.target.value)}><option value="">Terapkan pola...</option>{ACCESS_PRESETS.map(preset => <option key={preset.id} value={preset.id}>{preset.label}</option>)}</select>
    </div>
    <div className="access-permissions">{state.groups.map(group => <section key={group.id} className="access-group" aria-label={group.label}>
      <header><h3>{group.label}</h3><span>{group.features.length} fitur</span></header>
      {group.features.map(feature => <div key={feature.id} className="access-feature">
        <div className="access-feature-name"><strong>{feature.label}</strong>{!feature.ready && <span className="access-planned" data-ui-tooltip="Halaman fitur ini belum dibuat">Rencana</span>}</div>
        <div className="access-options" role="group" aria-label={`Izin ${feature.label}`}>{feature.actions.map(action => <label key={action} className={state.draft.includes(`${feature.id}.${action}`) ? "is-checked" : ""}>
          <input type="checkbox" aria-label={`${ACCESS_ACTIONS[action]} ${feature.label}`} disabled={user.locked} checked={state.draft.includes(`${feature.id}.${action}`)} onChange={() => state.toggle(feature.id, action)} /><span>{ACCESS_ACTIONS[action]}</span>
        </label>)}</div>
      </div>)}
    </section>)}{!state.groups.length && <p className="access-empty">Fitur tidak ditemukan. Ubah pencarian atau kategori.</p>}</div>
    <footer className="access-editor-footer"><span aria-live="polite">{state.dirty ? `${state.changes.added.length} ditambahkan · ${state.changes.removed.length} dicabut` : "Tidak ada perubahan"}</span>
      <div>{state.dirty && <button type="button" onClick={state.cancel}>Batal</button>}<button type="button" className="data-primary" disabled={user.locked || !state.dirty} onClick={state.requestSave}><Icon name="floppy-disk" />Simpan Akses</button></div>
    </footer>
  </section>;
}
