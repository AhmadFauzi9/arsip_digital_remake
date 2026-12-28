"use client";

import Icon from "@/components/ui/Icon";
import PageAddButton from "@/components/ui/PageAddButton";
import Breadcrumb from "@/components/ui/Breadcrumb";
import useMasterController from "../controllers/useMasterController";
import AcademicPeriodDialog from "../components/AcademicPeriodDialog";
import MasterDialog from "../components/MasterDialog";
import MasterClassesPanel from "../components/MasterClassesPanel";
import MasterYearsPanel from "../components/MasterYearsPanel";
import "@/styles/master-data.css";
import "@/styles/master-settings.css";

export default function MasterView({ kind }) {
  const state = useMasterController(kind), { config } = state;
  return <section className="master-settings-layout">
    <header className="master-settings-panel master-settings-heading" data-page-heading="ijazah">
      <span className="simatsama-page-icon"><Icon name={config.icon} /></span>
      <div><div className="page-heading-title-row"><h1>{config.title}</h1><span className="page-heading-category">Pengaturan</span></div>
        <Breadcrumb items={[{ label: "Beranda", href: "/home", icon: "/icons/home-alt.svg" }, { label: "Pengaturan", href: "/settings/master" }, { label: config.title }]} />
      </div>
      <PageAddButton label={`Tambah ${config.singular}`} onClick={() => state.openDialog("create")} />
    </header>
    <div className="master-settings-content">{kind === "kelas" ? <MasterClassesPanel state={state} /> : <MasterYearsPanel state={state} />}</div>
    <MasterDialog state={state} />
    {kind === "tahun" && <AcademicPeriodDialog state={state} />}
  </section>;
}
