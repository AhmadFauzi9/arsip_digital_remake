"use client";
import ClearableInput from "@/components/ui/ClearableInput";
import {useState} from "react";
import Icon from "@/components/ui/Icon";
function EyeIcon({open}){return <Icon name={open ? "eye-slash" : "eye"} style={{width:16,height:16}} />;}
export default function PasswordField({label,value,onValueChange,disabled,className=''}){const [show,setShow]=useState(false);return <label className={className}>{label}<span className="account-password-field"><ClearableInput clearOffset={34} aria-label={label} className="account-input account-input-password" type={show?'text':'password'} autoComplete={label==='Password Saat Ini'?'current-password':'new-password'} value={value} onValueChange={onValueChange} disabled={disabled}/><button type="button" className="account-eye-btn" disabled={disabled} data-ui-tooltip={show?'Sembunyikan':'Lihat'} aria-label={`${show?'Sembunyikan':'Tampilkan'} ${label}`} onClick={()=>setShow(v=>!v)}><EyeIcon open={show}/></button></span></label>}
