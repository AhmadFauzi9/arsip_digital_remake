import { AccountAvatar } from "./AccountLayout";

export default function ProfileSummary({ user, avatar, children }) {
  return <aside className="account-card account-summary" aria-label="Ringkasan profil">
    <div className="account-cover" aria-hidden="true" />
    <div className="account-summary-body">
      {avatar || <AccountAvatar user={user} />}
      <h2>{user.nama}</h2>
      {children || <>
        <p className="account-summary-handle">@{user.username}</p>
        <dl className="account-role"><div><dt>Role</dt><dd>{user.role}</dd></div></dl>
      </>}
    </div>
  </aside>;
}
