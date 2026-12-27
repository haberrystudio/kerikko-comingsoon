export function PaperTitle({ lines, twoTapes = false }: { lines: string[]; twoTapes?: boolean }) {
  return (
    <div className="torn">
      <div>
        <h1>
          <span>{lines[0]}</span> <span>{lines[1]}</span>
        </h1>
      </div>
      <i className="tape" />
      {twoTapes && <i className="tape y" />}
    </div>
  );
}
