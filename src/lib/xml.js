const entities = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

export function escapeXml(value) {
  return String(value).replace(/[&<>"']/g, (character) => entities[character]);
}
