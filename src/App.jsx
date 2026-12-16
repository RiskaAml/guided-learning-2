import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [catatan, setCatatan] = useState(() => {
    const tersimpan = localStorage.getItem("catatan_react");
    return tersimpan ? JSON.parse(tersimpan) : [
      { id:1, teks: "Beli Kopi" },
      { id: 2, teks: "Belajar React" }
    ];
  });
  const [teksBaru, setTeksBaru] = useState("");

  useEffect(() => {
    localStorage.setItem("catatan_react", JSON.stringify(catatan)); 
  
  }, [catatan]);
  
  const tambahCatatan = () => {
    if (teksBaru.trim() === "") return;
    const itemBaru = { id: Date.now(), teks: teksBaru };
    setCatatan([...catatan, itemBaru]);
    setTeksBaru("");
  };

  const hapusCatatan = (idYangDihapus) => {
    const sisaCatatan = catatan.filter((item) => item.id !== idYangDihapus);
    setCatatan(sisaCatatan);
  };

  return (

    <div>
      <h1>Catatan Pertamaku</h1>

      <input
        value={teksBaru}
        onChange={(e) => setTeksBaru(e.target.value)}
        placeholder="Tulis catatan baru..."
      />
      <button onClick={tambahCatatan}>Tambah</button>

      <ul>
        {catatan.map((item) => (
          <li key={item.id}>
            {item.teks}{" "}
            <button onClick={() => hapusCatatan(item.id)}>Hapus</button>
          </li>
        ))}
      </ul>
    </div>
    
  )
}

export default App
