import { useEffect, useState } from "react";
import axios from "axios";

const API = "https://jsonplaceholder.typicode.com/posts";

function Products() {
  const [products, setProducts] = useState([]);
  const [title, setTitle] = useState("");

  useEffect(() => {
    axios.get(API).then(res => setProducts(res.data.slice(0, 5)));
  }, []);

  const add = async () => {
    const res = await axios.post(API, { title });
    setProducts([...products, res.data]);
  };

  const remove = async (id) => {
    await axios.delete(`${API}/${id}`);
    setProducts(products.filter(p => p.id !== id));
  };

  return (
    <div>
      <input onChange={e => setTitle(e.target.value)} />
      <button onClick={add}>Add</button>

      <ul>
        {products.map(p => (
          <li key={p.id}>
            {p.title}
            <button onClick={() => remove(p.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Products;
