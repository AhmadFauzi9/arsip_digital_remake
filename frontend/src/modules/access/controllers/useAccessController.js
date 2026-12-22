"use client";

import { useEffect, useState } from "react";
import { useFeedback } from "@/components/ui/FeedbackProvider";
import { useAccess } from "./AccessProvider";
import { ACCESS_FEATURES, ACCESS_GROUPS, permissionChanges, presetPermissions, togglePermission } from "../models/permissions";

export default function useAccessController() {
  const store = useAccess(), notify = useFeedback();
  const [selectedId, setSelectedId] = useState(() => (store.users.find(user => !user.locked) || store.users[0])?.id || "");
  const [draft, setDraft] = useState(() => store.permissionsFor(selectedId));
  const [userQuery, setUserQuery] = useState(""), [featureQuery, setFeatureQuery] = useState(""), [group, setGroup] = useState("");
  const [preset, setPreset] = useState(""), [dialog, setDialog] = useState(null);
  const selected = store.users.find(user => user.id === selectedId);
  const saved = store.permissionsFor(selectedId), changes = permissionChanges(saved, draft);
  const dirty = Boolean(changes.added.length || changes.removed.length);
  const users = store.users.filter(user => `${user.name} ${user.username}`.toLocaleLowerCase("id-ID").includes(userQuery.trim().toLocaleLowerCase("id-ID")));
  const groups = ACCESS_GROUPS.filter(item => !group || item.id === group).map(item => ({ ...item,
    features: ACCESS_FEATURES.filter(feature => feature.group === item.id && feature.label.toLocaleLowerCase("id-ID").includes(featureQuery.trim().toLocaleLowerCase("id-ID"))),
  })).filter(item => item.features.length);
  useEffect(() => { notify("Mode pratinjau: hak akses disimpan sementara.", "info", "access-preview"); }, [notify]);
  function select(id) {
    setSelectedId(id); setDraft(store.permissionsFor(id)); setPreset(""); setDialog(null); setUserQuery("");
  }
  function chooseUser(id) {
    if (id === selectedId) return;
    if (dirty) setDialog({ kind: "switch", targetId: id });
    else select(id);
  }
  function toggle(feature, action) {
    if (!selected || selected.locked) return;
    setDraft(old => togglePermission(old, feature, action)); setPreset("");
  }
  function applyPreset(value) {
    if (!selected || selected.locked || !value) return;
    setPreset(value); setDraft(presetPermissions(value));
  }
  function confirm() {
    if (dialog.kind === "switch") { select(dialog.targetId); return; }
    const issue = store.savePermissions(selectedId, draft);
    if (issue) { notify(issue, "validation"); return; }
    setDialog(null); notify(`Hak akses ${selected.name} berhasil disimpan pada pratinjau.`, "success");
  }
  return { ...store, users, selectedId, selected, saved, draft, changes, dirty, groups, userQuery, featureQuery, group, preset, dialog,
    setUserQuery, setFeatureQuery, setGroup, chooseUser, toggle, applyPreset, confirm,
    cancel: () => { setDraft(saved); setPreset(""); },
    requestSave: () => { if (selected && !selected.locked && dirty) setDialog({ kind: "save" }); },
    closeDialog: () => setDialog(null),
  };
}
