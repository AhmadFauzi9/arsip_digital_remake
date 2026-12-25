import FormDialog from "@/components/ui/FormDialog";
import FileUploadDialog from "./FileUploadDialog";
import FileTutorial from "./FileTutorial";

export default function StudentFileDialogs({ state }) {
  return <>{["upload", "create"].includes(state.dialog?.kind) && <FileUploadDialog state={state} />}
    {state.busy && !state.dialog && <FormDialog title="Memproses" onClose={() => {}} closeDisabled><p role="status">Sedang menyiapkan berkas...</p></FormDialog>}
    {state.confirmation && <FormDialog title={state.confirmation.kind === "overwrite" ? "Konfirmasi Overwrite" : state.confirmation.kind === "promote" ? "Konfirmasi Naik Kelas" : "Konfirmasi"} onClose={state.closeConfirmation} footer={<><button type="button" onClick={state.closeConfirmation}>Batal</button><button type="button" className={["delete", "trash-delete"].includes(state.confirmation.kind) ? "data-danger" : "data-primary"} onClick={state.confirm}>{state.confirmation.kind === "overwrite" ? "Timpa" : "Konfirmasi"}</button></>}><p>{state.confirmation.message}</p></FormDialog>}
    {state.tutorial && <FileTutorial state={state} />}
  </>;
}
