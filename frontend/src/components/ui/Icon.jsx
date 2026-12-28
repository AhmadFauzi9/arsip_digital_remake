// Prefer Font Awesome Regular, with existing local SVG fallbacks.
import React from "react";
import { resolveIcon } from "@/utils/fontAwesome.mjs";
import OutlineIcon from "./OutlineIcon";

const Icon = ({ name, src, source = "auto", className = "", style = {}, alt, ...props }) => {
  const label = props["aria-label"] || alt;
  if (source === "outline") return <OutlineIcon {...props} name={name} className={className} style={style} data-icon-name={name} data-icon-source="outline" role={label ? "img" : props.role} aria-label={label} aria-hidden={props["aria-hidden"] ?? !label} />;
  const icon = resolveIcon(name, src, source);
  const svg = icon.kind === "svg";
  return <span
    {...props}
    className={`icon-mask ${svg ? "simatsama-svg" : "simatsama-fa"} ${className}`}
    style={svg ? { WebkitMaskImage: `url(${icon.src})`, maskImage: `url(${icon.src})`, ...style } : style}
    data-icon-name={icon.name}
    data-icon-source={svg ? "svg" : `fontawesome-${icon.family}`}
    data-fa-icon={svg ? undefined : icon.name}
    role={label ? "img" : props.role}
    aria-label={label}
    aria-hidden={props["aria-hidden"] ?? !label}
  >{!svg && <span className={`simatsama-fa-glyph simatsama-fa-${icon.family}`} aria-hidden="true">{icon.glyph}</span>}</span>;
};

export default Icon;
