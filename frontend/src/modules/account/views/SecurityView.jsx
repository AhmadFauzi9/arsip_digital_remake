"use client";
import ClearableInput from "@/components/ui/ClearableInput";
import Icon from "@/components/ui/Icon";
import AccountLayout from "../components/AccountLayout";
import useSecurityController from "../controllers/useSecurityController";
import {formatAccountTime} from "../models/account";
function RecoveryIcon({kind}) {
 return <Icon name={kind==='phone'?'mobile-screen-button':kind==='key'?'key':kind==='email'?'envelope':'shield-halved'} style={{width:18,height:18}} />;
}
function RecoveryMethod({icon,title,status,tone,detail,children}) {
 return <article className="account-recovery-method">
  <div className="account-recovery-method-top"><span className="account-recovery-icon"><RecoveryIcon kind={icon}/></span><span className={`account-recovery-badge ${tone}`}><span aria-hidden="true"/>{status}</span></div>
  <h3>{title}</h3><p className="account-recovery-detail">{detail}</p>
  <div className="account-recovery-action">{children}</div>
 </article>;
}
function Field({ label, ...props }) {
  return (
    <label>
      {label}
      <ClearableInput clearLabel={label} className="account-input" required {...props} />
    </label>
  );
}

function Security(){const {data,mode,setup,backup,setBackup,open,close,submit,busy,disabled,error}=useSecurityController();
  return (
    <>
      {!data ? (
        <p>Pengaturan keamanan belum tersedia.</p>
      ) : (
        <>
          {!data.managed_session && (
            <p role="alert" className="account-feedback">
              Keluar dan masuk kembali agar sesi login menggunakan pengamanan
              akun yang baru.
            </p>
          )}
          {!data.recovery.tersedia && (
            <p role="status" className="account-feedback">
              Pemulihan password belum dikonfigurasi oleh pengelola. Profil dan
              aktivitas akun tetap terpisah dari konfigurasi pemulihan.
            </p>
          )}
          <section className="account-card account-recovery" aria-label="Pengaturan pemulihan akun">
            <div className="account-security-grid">
              <RecoveryMethod icon="phone" title="Google Authenticator"
                status={data.recovery.authenticator_aktif?'Aktif (simulasi)':'Belum aktif'} tone={data.recovery.authenticator_aktif?'ready':'pending'}
                detail="Kode dari aplikasi di ponsel untuk memulihkan akun.">
                <button type="button" disabled={disabled} onClick={()=>open(data.recovery.authenticator_aktif?'authenticator-rotate':'authenticator')}>
                  {data.recovery.authenticator_aktif?'Ganti HP Authenticator':'Siapkan Google Authenticator'}<span aria-hidden="true"><Icon name="arrow-right" /></span>
                </button>
              </RecoveryMethod>
              <RecoveryMethod icon="key" title="Kode Cadangan"
                status={data.recovery.kode_cadangan_aktif?'Tersedia (contoh)':'Belum tersedia'} tone={data.recovery.kode_cadangan_aktif?'ready':'inactive'}
                detail={data.recovery.authenticator_aktif?'Satu kode hanya dapat digunakan sekali. Kode baru menggantikan kode sebelumnya.':'Tersedia setelah Google Authenticator diaktifkan.'}>
                <button type="button" disabled={disabled||!data.recovery.authenticator_aktif} onClick={()=>open('backup')}>Buat Kode Cadangan Baru<span aria-hidden="true"><Icon name="arrow-right" /></span></button>
              </RecoveryMethod>
              <RecoveryMethod icon="email" title="Email Pemulihan"
                status={data.recovery.email_terverifikasi?'Terverifikasi (simulasi)':'Belum diverifikasi'} tone={data.recovery.email_terverifikasi?'ready':'pending'}
                detail={data.recovery.email_tersedia?'Alamat email yang akan menerima kode pemulihan.':'Pengiriman email belum dikonfigurasi oleh pengelola.'}>
                <button type="button" disabled={disabled||!data.recovery.authenticator_aktif||!data.recovery.email_tersedia} onClick={()=>open('email')}>
                  {data.recovery.email_terverifikasi?'Ganti Email Pemulihan':'Verifikasi Email Pemulihan'}<span aria-hidden="true"><Icon name="arrow-right" /></span>
                </button>
              </RecoveryMethod>
            </div>
          </section>
          {!!backup && (
            <section className="account-card" aria-label="Kode cadangan baru">
              <h2>Simpan Kode Cadangan</h2>
              <p className="account-help">
                Kode hanya ditampilkan saat diterbitkan. Kode ini hanya contoh dan tidak dapat memulihkan akun.
              </p>
              <p className="account-code">{backup}</p>
              <button onClick={() => setBackup("")}>
                Saya Sudah Menyimpan Kode
              </button>
            </section>
          )}
          {mode && (
            <form
              className="account-card account-security-form"
              onSubmit={submit}
              aria-label="Form keamanan akun"
            >
              <h2>
                {
                  {
                    authenticator: "Siapkan Authenticator",
                    "authenticator-confirm": "Aktifkan Authenticator",
                    "authenticator-rotate": "Verifikasi HP Lama",
                    "authenticator-rotate-confirm": "Konfirmasi HP Baru",
                    email: "Verifikasi Email Pemulihan",
                    "email-confirm": "Masukkan Kode Email",
                    backup: "Buat Kode Cadangan Baru",
                    sessions: "Keluar dari Sesi Lain",
                  }[mode]
                }
              </h2>
              {setup && (
                <>
                  <div className="account-preview-qr" role="img" aria-label="Pratinjau posisi QR, bukan kode untuk dipindai"><Icon name="shield-halved" source="fontawesome" /><span>QR tersedia setelah backend terhubung</span></div>
                  <p className="account-help">
                    Kotak ini hanya menunjukkan posisi QR. Jangan digunakan untuk menyiapkan Authenticator. Kunci di bawah juga hanya contoh:
                  </p>
                  <p className="account-code">{setup.kunci}</p>
                </>
              )}
              <div className="account-form-grid">
                {!mode.endsWith("confirm") && (
                  <Field
                    label="Password Saat Ini"
                    name="password"
                    type="password"
                    autoComplete="current-password"
                    disabled={busy}
                  />
                )}
                {!["authenticator", "sessions"].includes(mode) && (
                  <Field
                    label={
                      mode === "email-confirm"
                        ? "Kode Email"
                        : "Kode Authenticator"
                    }
                    name="kode"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    pattern="[0-9]{6}"
                    maxLength={6}
                    disabled={busy}
                  />
                )}
                {mode === "email" && (
                  <Field
                    label="Email Pemulihan"
                    name="email"
                    type="email"
                    maxLength={254}
                    disabled={busy}
                  />
                )}
              </div>
              <div className="account-actions">
                <button
                  type="button"
                  disabled={busy}
                  onClick={close}
                >
                  Batal
                </button>
                <button
                  className="account-primary"
                  disabled={
                    mode === "sessions"
                      ? busy || !data?.managed_session
                      : disabled
                  }
                >
                  {mode === "email"
                    ? "Kirim Kode ke Email"
                    : mode === "email-confirm"
                      ? "Verifikasi Email"
                      : mode === "authenticator-confirm"
                        ? "Aktifkan Authenticator"
                        : mode === "authenticator-rotate-confirm"
                          ? "Konfirmasi HP Baru"
                          : "Lanjutkan"}
                </button>
              </div>
            </form>
          )}
          <section className="account-card account-security-sessions">
            <h2>Sesi Login</h2>
            <p className="account-help">
              Daftar berikut adalah sesi contoh. Tombol hanya menghapus sesi contoh lain dari tampilan dan tidak mencabut sesi login nyata.
            </p>
            <div className="account-table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Mulai</th>
                    <th>Berakhir</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {data.sessions.map((s) => (
                    <tr key={s.id}>
                      <td>{formatAccountTime(s.created_at)}</td>
                      <td>{formatAccountTime(s.expires_at)}</td>
                      <td>{s.current ? "Sesi ini (contoh)" : "Sesi lain (contoh)"}</td>
                    </tr>
                  ))}
                  {!data.sessions.length && (
                    <tr>
                      <td colSpan={3}>Belum ada sesi tercatat.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            <div className="account-actions">
              <button
                disabled={busy || !data.managed_session}
                onClick={() => open("sessions")}
              >
                Keluar dari Sesi Lain
              </button>
            </div>
          </section>
        </>
      )}
    </>
  );
}

export default function SecurityView(){return <AccountLayout title="Keamanan Akun" kind="security"><Security/></AccountLayout>}
