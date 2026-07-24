import { InlineMath } from "react-katex";
import "katex/dist/katex.min.css";

function renderTable(data) {
  const headers = data?.headers || [];
  const rows = data?.rows || [];

  return (
    <div className="overflow-x-auto rounded-xl border border-[#bcccdc]">
      <table className="min-w-full bg-white text-left text-sm">
        <thead className="bg-[#d9e2ec] text-[#102a43]">
          <tr>
            {headers.map((header, index) => (
              <th key={`header-${index}`} className="px-4 py-2 font-semibold">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={`row-${rowIndex}`} className="border-t border-[#d9e2ec]">
              {row.map((cell, colIndex) => (
                <td key={`cell-${rowIndex}-${colIndex}`} className="px-4 py-2 text-[#334e68]">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function BlockRenderer({ blocks = [] }) {
  return (
    <div className="space-y-4">
      {blocks
        .slice()
        .sort((a, b) => a.order - b.order)
        .map((block, index) => {
          if (block.type === "header") {
            return (
              <h1 key={`header-${index}`} className="text-3xl font-bold text-[#102a43]">
                {block.data?.text}
              </h1>
            );
          }

          if (block.type === "paragraph") {
            return (
              <p key={`paragraph-${index}`} className="leading-7 text-[#243b53]">
                {block.data?.text}
              </p>
            );
          }

          if (block.type === "list") {
            return (
              <ul key={`list-${index}`} className="list-disc space-y-1 pl-5 text-[#243b53]">
                {(block.data?.items || []).map((item, itemIndex) => (
                  <li key={`list-item-${itemIndex}`}>{item}</li>
                ))}
              </ul>
            );
          }

          if (block.type === "table") {
            return <div key={`table-${index}`}>{renderTable(block.data)}</div>;
          }

          if (block.type === "equation") {
            return (
              <p key={`equation-${index}`} className="rounded-lg bg-[#f0f4f8] p-3 text-[#102a43]">
                <InlineMath math={block.data?.formula || ""} />
              </p>
            );
          }

          return null;
        })}
    </div>
  );
}

export default BlockRenderer;
