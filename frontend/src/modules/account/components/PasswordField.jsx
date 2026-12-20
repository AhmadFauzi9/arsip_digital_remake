"use client";
import {useState} from "react";
import Icon from "@/components/ui/Icon";
function EyeIcon({open}){return <Icon name={open ? "eye-slash" : "eye"} style={{width:16,height:16}} />;}
export default function PasswordField({label,value,onChange,disabled,className=''}){const [show,setShow]=useState(false);return <label className={className}>{label}<span className="account-password-field"><input aria-label={label} className="account-input account-input-password" type={show?'text':'password'} autoComplete={label==='Password Saat Ini'?'current-password':'new-password'} value={value} onChange={onChange} disabled={disabled}/><button type="button" className="account-eye-btn" disabled={disabled} title={show?'Sembunyikan':'Lihat'} aria-label={`${show?'Sembunyikan':'Tampilkan'} ${label}`} onClick={()=>setShow(v=>!v)}><EyeIcon open={show}/></button></span></label>}
