import parse from "html-react-parser";

export function renderRichText(blocks) {
  if (!Array.isArray(blocks)) return null;

  const html = blocks
    .map((block) => {
      const text = block.children?.map((c) => c.text).join("") || "";

      switch (block.type) {
        case "paragraph":
          return `<p>${text}</p>`;
        case "heading":
          return `<h${block.level}>${text}</h${block.level}>`;
        case "list": {
          const items = block.children
            .map(
              (li) =>
                `<li>${li.children?.map((c) => c.text).join("") || ""}</li>`
            )
            .join("");

          return block.format === "numbered"
            ? `<ol>${items}</ol>`
            : `<ul>${items}</ul>`;
        }
        default:
          return `<p>${text}</p>`;
      }
    })
    .join("");

  return parse(html);
}
