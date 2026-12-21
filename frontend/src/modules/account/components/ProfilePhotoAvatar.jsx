"use client";

import Image from "next/image";
import Icon from "@/components/ui/Icon";
import { AccountAvatar } from "./AccountLayout";

export default function ProfilePhotoAvatar({ controller }) {
  const { profile, preview, remove, disabled, selectPhoto, inputRef } = controller;

  return <div className="account-photo-avatar">
    {preview
      ? <Image src={preview} alt="Pratinjau foto baru" width={96} height={96} unoptimized className="account-avatar" />
      : <AccountAvatar user={{ ...profile, has_photo: !remove && profile.has_photo }} />}
    <input ref={inputRef} tabIndex={-1} aria-label="Pilih Foto" aria-describedby="account-photo-hint" type="file" accept="image/png,image/jpeg,image/webp" className="account-file-input" disabled={disabled} onChange={selectPhoto} />
    <span id="account-photo-hint" hidden>PNG, JPEG atau WebP, maksimal 1 MB. Terapkan dengan Simpan.</span>
    <button type="button" className="account-photo-control account-photo-camera" aria-label="Ubah Foto Profil" aria-describedby="account-photo-hint" disabled={disabled} onClick={() => inputRef.current?.click()}><Icon name="camera" /></button>
  </div>;
}
