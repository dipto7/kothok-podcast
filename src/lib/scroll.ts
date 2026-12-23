/** Smooth-scroll to a landing section by its id (e.g. "discover"). */
export function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}
