import { useState, useEffect } from "react";
import Search from "./Search";
import Movies from "./Movies";
import Modal from "./Modal";
import "./styles.css";


function App() {
  const [q, sq] = useState("");
  const [m, sm] = useState([]);
  const [s, ss] = useState(null);
  const [l, sl] = useState(false);
  const [e, se] = useState(null);

  useEffect(() => {
    if (!q) return;

    const f = async () => {
      sl(true);
      se(null);
      try {
        const r = await fetch(`https://www.omdbapi.com/?apikey=8dbff20d&s=${q}`);
        if (!r.ok) throw new Error("HTTP " + r.status);

        const j = await r.json();
        if (j.Response === "False") throw new Error(j.Error);

        sm(j.Search);
      } catch (err) {
        se(err.message);
      } finally {
        sl(false);
      }
    };

    f();
  }, [q]);

  return (
  <div>
  <Search sq={sq} />

  {l && <div className="loading">Загрузка...</div>}
  {e && <div className="error">Ошибка: {e}</div>}

  <Movies m={m} ss={ss} />

  {s && <Modal s={s} ss={ss} />}
</div>

  );
}

export default App;
