type Block = {
  _type: string
  _key: string
  style?: string
  listItem?: string
  children?: {text?: string}[]
}
export const plain = (block?: Block) =>
  block?.children?.map(span => span.text ?? "").join("").trim() ?? ""

// Only restore flattened sections in the original article. Never mutate Sanity data.
export function formatBody(slug: string, body: Block[]) {
  if (slug !== "excel-vs-tally-vs-erp-which-is-right-for-your-retail-business") return body
  const result: Block[] = []
  for (let i = 0; i < body.length; i++) {
    const block = body[i]
    const key = plain(block)
    const count = key === "Feature" && plain(body[i+1]) === "Excel" ? 44 :
      key === "Your situation" && plain(body[i+1]) === "Best fit" ? 16 :
      key.startsWith("Stock never matches") ? 7 : key.startsWith("List your pain points") ? 5 : 0
    const cells = body.slice(i,i+count)
    if (!count || cells.length !== count || !cells.every(c => c._type === "block" &&
      (!c.style || c.style === "normal") && !c.listItem && plain(c))) {
      result.push(block)
      continue
    }
    if (count < 8) {
      result.push(...cells.map(c => ({...c, listItem: "number", level: 1})))
    } else {
      const columns = count === 44 ? 4 : 2
      const rows = Array.from({length: count / columns}, (_,r) => cells.slice(r*columns,(r+1)*columns))
      const table = {_key: block._key, _type: "comparisonTable", rows}
      result.push(table)
    }
    i += count - 1
  }
  return result
}
