let locks = 0;
let previousOverflow = "";

export function lockBodyScroll() {
  if (!locks) previousOverflow = document.body.style.overflow;
  locks += 1;
  document.body.style.overflow = "hidden";
  let released = false;
  return () => {
    if (released) return;
    released = true;
    locks -= 1;
    if (!locks) document.body.style.overflow = previousOverflow;
  };
}
