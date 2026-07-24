function emptyBlock(type, order) {
  if (type === "list") {
    return { type, data: { items: ["First item"] }, order };
  }

  if (type === "table") {
    return {
      type,
      data: {
        headers: ["Column 1", "Column 2"],
        rows: [["Value 1", "Value 2"]],
      },
      order,
    };
  }

  if (type === "equation") {
    return { type, data: { formula: "c = \\pm\\sqrt{a^2+b^2}" }, order };
  }

  return { type, data: { text: "" }, order };
}

function BlockEditor({ blocks, setBlocks }) {
  const addBlock = (type) => {
    setBlocks((prev) => [...prev, emptyBlock(type, prev.length)]);
  };

  const updateBlock = (index, nextBlock) => {
    const next = [...blocks];
    next[index] = nextBlock;
    setBlocks(next.map((block, order) => ({ ...block, order })));
  };

  const removeBlock = (index) => {
    const next = blocks.filter((_, i) => i !== index);
    setBlocks(next.map((block, order) => ({ ...block, order })));
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={() => addBlock("header")} className="rounded bg-[#102a43] px-3 py-2 text-xs font-semibold text-white">Add Header</button>
        <button type="button" onClick={() => addBlock("paragraph")} className="rounded bg-[#334e68] px-3 py-2 text-xs font-semibold text-white">Add Paragraph</button>
        <button type="button" onClick={() => addBlock("list")} className="rounded bg-[#486581] px-3 py-2 text-xs font-semibold text-white">Add List</button>
        <button type="button" onClick={() => addBlock("table")} className="rounded bg-[#627d98] px-3 py-2 text-xs font-semibold text-white">Add Table</button>
        <button type="button" onClick={() => addBlock("equation")} className="rounded bg-[#829ab1] px-3 py-2 text-xs font-semibold text-white">Add Formula</button>
      </div>

      {blocks.map((block, index) => (
        <div key={`${block.type}-${index}`} className="rounded-lg border border-[#bcccdc] bg-white p-4 shadow-sm">
          <div className="mb-2 flex items-center justify-between">
            <p className="text-xs font-semibold uppercase text-[#334e68]">{block.type}</p>
            <button type="button" onClick={() => removeBlock(index)} className="text-xs font-semibold text-[#d64545]">Remove</button>
          </div>

          {(block.type === "header" || block.type === "paragraph") && (
            <textarea
              className="w-full rounded border border-[#bcccdc] p-2"
              rows={block.type === "header" ? 2 : 4}
              value={block.data.text || ""}
              onChange={(e) => updateBlock(index, { ...block, data: { text: e.target.value } })}
            />
          )}

          {block.type === "equation" && (
            <input
              className="w-full rounded border border-[#bcccdc] p-2"
              value={block.data.formula || ""}
              onChange={(e) => updateBlock(index, { ...block, data: { formula: e.target.value } })}
              placeholder="e.g. x^2 + y^2 = z^2"
            />
          )}

          {block.type === "list" && (
            <textarea
              className="w-full rounded border border-[#bcccdc] p-2"
              rows={4}
              value={(block.data.items || []).join("\n")}
              onChange={(e) => updateBlock(index, { ...block, data: { items: e.target.value.split("\n") } })}
              placeholder="One item per line"
            />
          )}

          {block.type === "table" && (
            <textarea
              className="w-full rounded border border-[#bcccdc] p-2"
              rows={5}
              value={JSON.stringify(block.data, null, 2)}
              onChange={(e) => {
                try {
                  const parsed = JSON.parse(e.target.value);
                  updateBlock(index, { ...block, data: parsed });
                } catch {
                  // Keep user input until valid JSON.
                }
              }}
              placeholder='{"headers":["A","B"],"rows":[["1","2"]]}'
            />
          )}
        </div>
      ))}
    </div>
  );
}

export default BlockEditor;
