import { ArrowUpRight } from "lucide-react";

type Experiment = { title: string; category: string; summary: string; url: string };
type Labels = { all: string; filter: string };

// CSS-only filter (radio + :has), so it works before hydration and without JavaScript.
// Categories come from the content; globals.css covers up to four of them.
export function Experiments({ items, labels }: { items: Experiment[]; labels: Labels }) {
  const categories = [...new Set(items.map(item => item.category))];
  const keyOf = (category: string) => `c${categories.indexOf(category)}`;
  return <div className="experiment-filter">
    <fieldset className="chip-filters">
      <legend className="sr-only">{labels.filter}</legend>
      {[labels.all, ...categories].map((label, index) => <label key={label}>
        <input type="radio" name="experiment-filter" value={index === 0 ? "all" : keyOf(label)} defaultChecked={index === 0}/>
        <span>{label}</span>
      </label>)}
    </fieldset>
    <ul className="experiment-list">
      {items.map(item => <li key={item.url} data-exp={keyOf(item.category)}>
        <a href={item.url} rel="noopener noreferrer">
          <span className="experiment-category">{item.category}</span>
          <h3>{item.title}<ArrowUpRight size={20} aria-hidden="true"/></h3>
          <p>{item.summary}</p>
        </a>
      </li>)}
    </ul>
  </div>;
}
