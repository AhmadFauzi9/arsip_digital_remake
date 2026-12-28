"use client";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { radisterReportProps } from "../models/studentReport";
import PrintableRaport from "./PrintableRaport";
import "@/styles/ledger-report.css";

export default function StudentReportPreview({ context, student, configuration }) {
  const [body, setBody] = useState(null), frameRef = useRef(null), [height, setHeight] = useState(1100);
  useEffect(() => {
    if (!body) return;
    const update = () => setHeight(Math.ceil(body.scrollHeight));
    const observer = new ResizeObserver(update); observer.observe(body);
    body.ownerDocument.fonts.ready.then(update); update();
    return () => observer.disconnect();
  }, [body]);
  return <div className="ledger-report-sheet"><iframe ref={frameRef} title={`Raport ${student.nama}`} className="ledger-report-frame" style={{ height }}
    srcDoc={'<!doctype html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><link rel="stylesheet" href="/reports/radister.css"></head><body style="padding:24px;background:#f1f5f9"><main id="report-root"></main></body></html>'}
    onLoad={() => setBody(frameRef.current.contentDocument.body)} />
    {body && createPortal(<PrintableRaport {...radisterReportProps(context, student, configuration)} />, body.querySelector("#report-root"))}
  </div>;
}

