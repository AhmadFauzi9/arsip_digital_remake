// Prefer Font Awesome Regular, with existing local SVG fallbacks.
import React from "react";
import { resolveIcon } from "@/utils/fontAwesome.mjs";

const Icon = ({ name, src, source = "auto", className = "", style = {}, alt, ...props }) => {
  const icon = resolveIcon(name, src, source);
  const label = props["aria-label"] || alt;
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
