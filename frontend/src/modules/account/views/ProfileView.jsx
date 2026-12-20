"use client";
import Icon from "@/components/ui/Icon";
import Image from "next/image";
import AccountLayout,{AccountAvatar as Avatar} from "../components/AccountLayout";
import PasswordField from "../components/PasswordField";
import useProfileController from "../controllers/useProfileController";
function PhotoIcon(){return <Icon name="image" style={{width:15,height:15}} />;}
function SaveIcon(){return <Icon name="floppy-disk" style={{width:15,height:15}} />;}
function ProfileForm(){
 const {profile,draft,photo,preview,remove,password,next,confirm,setPassword,setNext,setConfirm,disabled,dirty,noticeType,busy,change,save,cancel,selectPhoto,inputRef,removePhoto}=useProfileController();
 return <>
 <div className="account-profile-grid">
  <aside className="account-card account-summary">
   <div className="account-cover" aria-hidden="true"/>
   <div className="account-summary-body">
    {preview?<Image src={preview} alt="Pratinjau foto baru" width={96} height={96} unoptimized className="account-avatar"/>:<Avatar user={{...profile,has_photo:!remove&&profile.has_photo}} revision={profile.revision}/>}
    <h2>{profile.nama}</h2>
    <p className="account-summary-handle">@{profile.username}</p>
    <dl className="account-role"><div><dt>Role</dt><dd>{profile.role}</dd></div></dl>
   </div>
  </aside>
  <form className="account-card account-main" onSubmit={save}>
   <h2 className="account-card-title">Edit Profil</h2>
   <div className="account-form-grid account-form-grid-3">
    <label>Nama Lengkap<input className="account-input" required maxLength={150} value={draft.nama} disabled={disabled} onChange={e=>change('nama',e.target.value)}/></label>
    <label>Username<input className="account-input" required minLength={3} maxLength={64} autoComplete="username" value={draft.username} disabled={disabled} onChange={e=>change('username',e.target.value)}/></label>
    <label>Email Akun<input className="account-input" type="email" maxLength={254} value={draft.email} disabled={disabled} onChange={e=>change('email',e.target.value)}/></label>
   </div>
   <p className="account-help">Gunakan teks password contoh untuk mencoba perubahan username/email. Verifikasi password nyata belum tersedia. Email pemulihan diatur terpisah melalui Keamanan Akun.</p>
   <div className="account-photo-section">
    <span className="account-field-label">Foto Profil</span>
    <div className="account-photo-field">
     <input id="account-photo-input" ref={inputRef} aria-label="Pilih Foto" type="file" accept="image/png,image/jpeg,image/webp" className="account-file-input" disabled={disabled} onChange={selectPhoto}/>
     <label htmlFor="account-photo-input" className="account-photo-btn" aria-disabled={disabled||undefined}><PhotoIcon/><span>Pilih Foto</span></label>
     <span className="account-photo-hint">{photo?photo.name:'PNG, JPEG, atau WebP, maks. 1 MB.'}</span>
     {(profile.has_photo||photo)&&!remove&&<button type="button" className="account-photo-remove" disabled={disabled} onClick={removePhoto}>Hapus Foto</button>}
    </div>
   </div>
   <div className="account-section-divider">
    <h2 className="account-section-title">Ganti Password Akun</h2>
    <p className="account-section-subtitle">Kosongkan password baru jika tidak mencoba alur ganti password. Gunakan 8-72 byte. Ini hanya validasi form; password akun dan sesi nyata tidak berubah.</p>
    <div className="account-form-grid account-password-grid">
     <PasswordField label="Password Saat Ini" value={password} disabled={disabled} onChange={e=>setPassword(e.target.value)}/>
     <PasswordField label="Password Baru" value={next} disabled={disabled} onChange={e=>setNext(e.target.value)}/>
     <PasswordField label="Konfirmasi Password Baru" value={confirm} disabled={disabled} onChange={e=>setConfirm(e.target.value)}/>
    </div>
   </div>
   <div className="account-actions">
    {dirty&&<button type="button" disabled={disabled} onClick={cancel}>Batalkan Perubahan</button>}
    <button className="account-primary" disabled={disabled}><SaveIcon/><span>Simpan</span></button>
   </div>
  </form>
 </div>
 </>;
}
export default function ProfileView(){return <AccountLayout title="Profil Akun" kind="profile"><ProfileForm/></AccountLayout>}
