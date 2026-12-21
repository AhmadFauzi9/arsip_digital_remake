"use client";
import ClearableInput from "@/components/ui/ClearableInput";
import Icon from "@/components/ui/Icon";

export default function BiodataForm({ controller }) {
 const { draft, today, dirty, change, save, cancel } = controller;
 return <form aria-label="Biodata Diri" className="account-card account-main" onSubmit={save}>
      <h2 className="account-card-title">Biodata Diri</h2>
      <div className="account-form-grid">
        <label>Nama Lengkap<ClearableInput clearLabel="Nama Lengkap" className="account-input" autoComplete="name" required maxLength={150} value={draft.nama} onValueChange={value => change("nama", value)} /></label>
        <label>NIP / NIY<ClearableInput clearLabel="NIP / NIY" className="account-input" maxLength={40} placeholder="Masukkan NIP / NIY" value={draft.nip_niy} onValueChange={value => change("nip_niy", value)} /></label>
        <label>Tempat Lahir<ClearableInput clearLabel="Tempat Lahir" className="account-input" maxLength={100} placeholder="Kota / kabupaten" value={draft.tempat_lahir} onValueChange={value => change("tempat_lahir", value)} /></label>
        <label>Tanggal Lahir<ClearableInput clearLabel="Tanggal Lahir" className="account-input" type="date" autoComplete="bday" max={today} value={draft.tanggal_lahir} onValueChange={value => change("tanggal_lahir", value)} /></label>
        <label>Jenis Kelamin<select className="account-input" aria-label="Jenis Kelamin" value={draft.jenis_kelamin} onChange={e => change("jenis_kelamin", e.target.value)}>
          <option value="">Pilih jenis kelamin</option><option value="L">Laki-laki</option><option value="P">Perempuan</option>
        </select></label>
        <label>Nomor HP<ClearableInput clearLabel="Nomor HP" className="account-input" type="tel" autoComplete="tel" maxLength={20} placeholder="08xxxxxxxxxx" value={draft.no_hp} onValueChange={value => change("no_hp", value)} /></label>
      </div>
      <div className="account-actions">
        {dirty && <button type="button" onClick={cancel}>Batal</button>}
        <button className="account-primary" disabled={!dirty}><Icon name="floppy-disk" style={{ width: 15, height: 15 }} /><span>Simpan Biodata</span></button>
      </div>
    </form>;
}
