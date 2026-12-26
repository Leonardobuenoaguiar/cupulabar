import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { IconChevronLeft, IconChevronRight } from "./icons";

type TabsProps = {
  label: string;
  items: string[];
  panel: string;
  value: number;
  onChange: (value: number) => void;
};

export default function Tabs({ label, items, panel, value, onChange }: TabsProps) {
  const list = useRef<HTMLDivElement>(null);
  const [overflow, setOverflow] = useState(false);

  useEffect(() => {
    const row = list.current!;
    const observer = new ResizeObserver(() => {
      setOverflow(row.scrollWidth > row.parentElement!.clientWidth + 1);
    });
    observer.observe(row.parentElement!);
    observer.observe(row.children[0]);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!overflow) return;
    const row = list.current!;
    const target = row.children[value] as HTMLElement;
    row.scrollTo({ left: target.offsetLeft - (row.clientWidth - target.offsetWidth) / 2 });
  }, [value, overflow]);

  function navigate(event: KeyboardEvent) {
    let next: number;
    switch (event.key) {
      case "ArrowRight": next = (value + 1) % items.length; break;
      case "ArrowLeft": next = (value - 1 + items.length) % items.length; break;
      case "Home": next = 0; break;
      case "End": next = items.length - 1; break;
      default: return;
    }
    event.preventDefault();
    onChange(next);
    (list.current!.children[next] as HTMLElement).focus({ preventScroll: true });
  }

  return (
    <div className="tabs">
      {overflow && (
        <button aria-label="Categoria anterior" className="tab-step" onClick={() => onChange((value - 1 + items.length) % items.length)}>
          <IconChevronLeft />
        </button>
      )}
      <div ref={list} className="tabs-list no-scrollbar" role="tablist" aria-label={label} onKeyDown={navigate}>
        {items.map((item, index) => (
          <button
            key={item}
            id={`${panel}-${index}`}
            type="button"
            role="tab"
            aria-selected={value === index}
            aria-controls={panel}
            tabIndex={value === index ? 0 : -1}
            onClick={() => onChange(index)}
          >
            {item}
          </button>
        ))}
      </div>
      {overflow && (
        <button aria-label="Próxima categoria" className="tab-step" onClick={() => onChange((value + 1) % items.length)}>
          <IconChevronRight />
        </button>
      )}
    </div>
  );
}