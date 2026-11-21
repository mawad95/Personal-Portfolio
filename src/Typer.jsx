import { useEffect, useState } from "react";
import { ROLES } from "./data.js";

export default function Typer() {
  const [i, setI] = useState(0);
  const [n, setN] = useState(0);
  const [del, setDel] = useState(false);

  useEffect(() => {
    const word = ROLES[i];
    const delay = !del && n === word.length ? 1400 : del ? 40 : 80;
    const id = setTimeout(() => {
      if (!del) {
        n < word.length ? setN(n + 1) : setDel(true);
      } else if (n > 0) {
        setN(n - 1);
      } else {
        setDel(false);
        setI((i + 1) % ROLES.length);
      }
    }, delay);
    return () => clearTimeout(id);
  }, [n, del, i]);

  return (
    <div className="role">
      {ROLES[i].slice(0, n)}
      <span>|</span>
    </div>
  );
}
