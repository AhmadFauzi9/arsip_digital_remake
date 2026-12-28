import ClearableInput from "./ClearableInput";
export default function ArchiveRecordField({row,index,field,master,onChange,bulk=false}){
 const Wrapper=bulk?"div":"label",label=`${field.label} ${index+1}`;
 return <Wrapper>{!bulk&&field.label}{field.source?<select aria-label={label} value={row[field.key]} onChange={e=>onChange(index,field.key,e.target.value)}><option value="">Pilih {field.label.toLowerCase()}</option>{master[field.source].map(v=><option key={v.id} value={field.source==="classes"?v.id:v.name}>{v.name}</option>)}</select>:<ClearableInput aria-label={label} type={field.type||"text"} value={row[field.key]} onValueChange={value=>onChange(index,field.key,value)}/>}</Wrapper>;
}
