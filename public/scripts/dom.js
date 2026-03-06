export const createFragment = ([tag, attr = {}, ...content]) => {
  const element = document.createElement(tag);

  Object.entries(attr).forEach(([key, val]) =>
    element.setAttribute(key, val)
  );

  if (!Array.isArray(content[0]) && content.length === 1) {
    element.textContent = content[0] || "";
    return element;
  }

  element.append(...content.map(createFragment));
  return element;
};