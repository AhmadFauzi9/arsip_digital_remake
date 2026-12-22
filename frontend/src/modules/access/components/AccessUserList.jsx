import Avatar from "@/components/ui/Avatar";
import ClearableInput from "@/components/ui/ClearableInput";
import Icon from "@/components/ui/Icon";
import InfoHint from "@/components/ui/InfoHint";

export default function AccessUserList({ state }) {
  const [searchOpen, setSearchOpen] = useState(false), ref = useRef(null);
  useEffect(() => {
    const outside = event => { if (!ref.current?.contains(event.target)) setSearchOpen(false); };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, []);
  return <aside ref={ref} className="access-users ui-card" aria-label="Daftar pengguna" onKeyDown={event => {
    if (event.key === "Escape") { setSearchOpen(false); event.stopPropagation(); }
    if (event.key === "ArrowDown" && event.target.tagName === "INPUT" && state.userQuery.trim()) {
      event.preventDefault(); setSearchOpen(true); ref.current.querySelector('.access-user-list button')?.focus();
    }
    if (event.key === "Enter" && event.target.tagName === "INPUT" && state.userQuery.trim() && state.users[0]) {
      event.preventDefault(); state.chooseUser(state.users[0].id); setSearchOpen(false);
    }
  }}>
    <header><div className="access-inline-heading"><h2>Pengguna</h2><InfoHint label="Informasi daftar pengguna" title="Daftar pengguna"><p>Akun Admin/Superuser mengikuti daftar akun demo; akun guru mengikuti Data Guru.</p><p>Superuser dapat mengatur hak akses Admin. Admin hanya dapat mengatur akun guru. Hak akses Superuser selalu terkunci.</p></InfoHint></div><span>{state.users.length}</span></header>
    <label className="access-search ui-focus-shell"><Icon name="magnifying-glass" /><ClearableInput type="search" aria-label="Cari pengguna" placeholder="Cari pengguna untuk mengatur hak akses..." value={state.userQuery} onFocus={() => setSearchOpen(true)} onValueChange={value => { state.setUserQuery(value); setSearchOpen(true); }} /></label>
    <div className="access-user-list" data-search-active={searchOpen && Boolean(state.userQuery.trim())} role="group" aria-label="Pilih pengguna">{state.users.map(user => <button key={user.id} type="button" className="access-user" aria-pressed={state.selectedId === user.id} onClick={() => { state.chooseUser(user.id); setSearchOpen(false); }}>
      <Avatar name={user.name} src={user.photo} size={32} className="access-avatar" />
      <span className="access-user-copy"><strong>{user.name}</strong><small>@{user.username}</small></span>
      {user.locked ? <span aria-label={user.lockReason} data-ui-tooltip={user.lockReason}><Icon name="lock" /></span> : !user.active ? <span className="access-offline">Nonaktif</span> : state.selectedId === user.id ? <Icon name="circle-check" /> : null}
    </button>)}{!state.users.length && <p className="access-empty">Pengguna tidak ditemukan.</p>}</div>
  </aside>;
}
import { useEffect, useRef, useState } from "react";
