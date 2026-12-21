import Avatar from "@/components/ui/Avatar";
import ClearableInput from "@/components/ui/ClearableInput";
import Icon from "@/components/ui/Icon";
import InfoHint from "@/components/ui/InfoHint";

export default function AccessUserList({ state }) {
  return <aside className="access-users ui-card" aria-label="Daftar pengguna">
    <header><div className="access-inline-heading"><h2>Pengguna</h2><InfoHint label="Informasi daftar pengguna" title="Daftar pengguna"><p>Terhubung dengan akun Data Guru. Nama, username dan status mengikuti data guru yang tersimpan.</p></InfoHint></div><span>{state.users.length}</span></header>
    <label className="access-search ui-focus-shell"><Icon name="magnifying-glass" /><ClearableInput type="search" aria-label="Cari pengguna" placeholder="Cari nama atau username..." value={state.userQuery} onValueChange={state.setUserQuery} /></label>
    <div className="access-user-list" role="group" aria-label="Pilih pengguna">{state.users.map(user => <button key={user.id} type="button" className="access-user" aria-pressed={state.selectedId === user.id} onClick={() => state.chooseUser(user.id)}>
      <Avatar name={user.name} src={user.photo} size={32} className="access-avatar" />
      <span className="access-user-copy"><strong>{user.name}</strong><small>@{user.username}</small></span>
      {user.locked ? <Icon name="lock" /> : !user.active ? <span className="access-offline">Nonaktif</span> : state.selectedId === user.id ? <Icon name="circle-check" /> : null}
    </button>)}{!state.users.length && <p className="access-empty">Pengguna tidak ditemukan.</p>}</div>
  </aside>;
}
