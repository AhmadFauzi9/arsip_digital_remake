"use client";
import ClearableInput from "@/components/ui/ClearableInput";
import Icon from "@/components/ui/Icon";
import AccountLayout from "../components/AccountLayout";
import PasswordField from "../components/PasswordField";
import ProfileSummary from "../components/ProfileSummary";
import ProfilePhotoAvatar from "../components/ProfilePhotoAvatar";
import useProfileController from "../controllers/useProfileController";
function SaveIcon(){return <Icon name="floppy-disk" style={{width:15,height:15}} />;}
import BiodataForm from "../components/BiodataForm";
import useBiodataController from "../controllers/useBiodataController";
import "@/styles/account-biodata.css";
import { usePreviewSession } from "@/modules/auth/context";
import { StudentAccountView } from "@/modules/students";

function ProfileForm(){
 const biodata = useBiodataController();
 const {summary} = biodata;
 const settings = useProfileController();
 const {profile,draft,password,next,confirm,setPassword,setNext,setConfirm,disabled,dirty,change,save,cancel}=settings;
 return <>
 <div className="account-profile-grid">
  <ProfileSummary user={profile} avatar={<ProfilePhotoAvatar controller={settings}/>}>
   {(profile.has_photo||settings.photo)&&!settings.remove&&<button type="button" className="account-photo-remove" disabled={disabled} onClick={settings.removePhoto}>Hapus Foto</button>}
   <dl className="biodata-summary-details">
    <div><dt>NIP / NIY</dt><dd>{summary.nip}</dd></div>
    <div><dt>Tanggal lahir</dt><dd>{summary.birthDate}</dd></div>
   </dl>
   {summary.isBirthday&&<div className="biodata-birthday" role="status">
    <span className="biodata-birthday-decoration" aria-hidden="true">&#10022;</span>
    <strong>Selamat Ulang Tahun!</strong><p>Semoga sehat dan bahagia selalu.</p>
   </div>}
  </ProfileSummary>
  <div className="account-profile-sections">
  <BiodataForm controller={biodata}/>
  <form aria-label="Pengaturan Akun" className="account-card account-main" onSubmit={save}>
   <h2 className="account-card-title">Pengaturan Akun</h2>
   <div className="account-form-grid">
    <label>Username<ClearableInput clearLabel="Username" className="account-input" required minLength={3} maxLength={64} autoComplete="username" value={draft.username} disabled={disabled} onValueChange={value => change('username',value)}/></label>
    <label>Email Akun<ClearableInput clearLabel="Email Akun" className="account-input" type="email" maxLength={254} value={draft.email} disabled={disabled} onValueChange={value => change('email',value)}/></label>
   </div>
   <p className="account-help">Gunakan teks password contoh untuk mencoba perubahan username/email. Verifikasi password nyata belum tersedia. Email pemulihan diatur terpisah melalui Keamanan Akun.</p>
   <div className="account-section-divider">
    <h2 className="account-section-title">Ganti Password Akun</h2>
    <p className="account-section-subtitle">Kosongkan password baru jika tidak mencoba alur ganti password. Gunakan 8-72 byte. Ini hanya validasi form; password akun dan sesi nyata tidak berubah.</p>
    <div className="account-form-grid account-password-grid">
     <PasswordField label="Password Saat Ini" value={password} disabled={disabled} onValueChange={setPassword}/>
     <PasswordField label="Password Baru" value={next} disabled={disabled} onValueChange={setNext}/>
     <PasswordField label="Konfirmasi Password Baru" value={confirm} disabled={disabled} onValueChange={setConfirm}/>
    </div>
   </div>
   <div className="account-actions">
    {dirty&&<button type="button" disabled={disabled} onClick={cancel}>Batalkan Perubahan</button>}
    <button className="account-primary" disabled={disabled}><SaveIcon/><span>Simpan</span></button>
   </div>
  </form>
  </div>
 </div>
 </>;
}
export default function ProfileView(){const {user}=usePreviewSession();return user?.role === "siswa" ? <StudentAccountView /> : <AccountLayout title="Profile"><ProfileForm/></AccountLayout>}
