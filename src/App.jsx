import React, { useEffect, useState } from "react";

function App() {
  const [view, setView] = useState("students");

  return (
    <div className="min-h-screen bg-red-50 text-gray-800 p-6 ">
      <header className="max-w-6xl mx-auto mb-6">
        <h1 className="text-3xl font-extrabold text-sky-600">STUDENT MANAGEMENT SYSTEM</h1>
        <p className="text-sm text-gray-500">Cheap but important</p>
        <nav className="mt-4 flex flex-wrap gap-2">
          {[
            ["students", "Students"],
            ["products", "Products"],
            ["tasks", "Tasks"],
            ["teachers", "Teachers"],
            ["cart", "Cart"],
            ["books", "Books"],
          ].map(([key, label]) => (
            <button
              key={key}
              onClick={() => setView(key)}
              className={`px-3 py-1 rounded-md text-sm font-medium ${
                view === key ? "bg-sky-600 text-white" : "bg-white border text-sky-600"
              }`}
            >
              {label}
            </button>
          ))}
        </nav>
      </header>

      <main className="max-w-6xl mx-auto">
        {view === "students" && <StudentsApp />}
        {view === "products" && <ProductsApp />}
        {view === "tasks" && <TasksApp />}
        {view === "teachers" && <TeachersApp />}
        {view === "cart" && <CartApp />}
        {view === "books" && <BooksApp />}
      </main>
    </div>
  );
}


function StudentsApp() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ name: "", age: "", class: "" });
  const [editingId, setEditingId] = useState(null);

  function reset() {
    setForm({ name: "", age: "", class: "" });
    setEditingId(null);
  }

  function save(e) {
    e.preventDefault();
    if (!form.name) return;
    if (editingId) {
      setStudents((s) => s.map((st) => (st.id === editingId ? { ...st, ...form } : st)));
    } else {
      setStudents((s) => [...s, { ...form, id: Date.now() }]);
    }
    reset();
  }

  return (
    <section className="bg-white shadow rounded p-4">
      <h2 className="text-xl font-semibold mb-3">Student Management</h2>
      <form onSubmit={save} className="flex gap-2 flex-wrap mb-4">
        <input className="border p-2 rounded flex-1" placeholder="Name" value={form.name} onChange={(e)=>setForm({...form,name:e.target.value})} />
        <input className="border p-2 rounded w-24" placeholder="Age" value={form.age} onChange={(e)=>setForm({...form,age:e.target.value})} />
        <input className="border p-2 rounded w-36" placeholder="Class" value={form.class} onChange={(e)=>setForm({...form,class:e.target.value})} />
        <button className="bg-sky-600 text-white px-4 py-2 rounded">{editingId?"Update":"Add"}</button>
        {editingId && <button type="button" onClick={reset} className="px-3 py-2 border rounded">Cancel</button>}
      </form>

      <div className="grid md:grid-cols-3 gap-3">
        {students.length===0 && <p className="text-gray-500">No students yet</p>}
        {students.map((st) => (
          <div key={st.id} className="border rounded p-3 bg-slate-50">
            <div className="font-semibold">{st.name}</div>
            <div className="text-sm text-gray-600">Age: {st.age} • Class: {st.class}</div>
            <div className="mt-2 flex gap-2">
              <button onClick={()=>{setEditingId(st.id); setForm({name:st.name,age:st.age,class:st.class})}} className="text-sm px-2 py-1 bg-yellow-400 rounded">Edit</button>
              <button onClick={()=>setStudents(s=>s.filter(x=>x.id!==st.id))} className="text-sm px-2 py-1 bg-red-500 text-white rounded">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}


function ProductsApp() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: "", price: "", quantity: "" });
  const [editing, setEditing] = useState(null);

  function save(e) {
    e.preventDefault();
    if (!form.name) return;
    const p = { ...form, price: Number(form.price), quantity: Number(form.quantity) };
    if (editing) {
      setProducts((s) => s.map((it) => (it.id === editing ? { ...it, ...p } : it)));
    } else {
      setProducts((s) => [...s, { ...p, id: Date.now() }]);
    }
    setForm({ name: "", price: "", quantity: "" });
    setEditing(null);
  }

  return (
    <section className="bg-white shadow rounded p-4">
      <h2 className="text-xl font-semibold mb-3">Product Inventory</h2>
      <form onSubmit={save} className="flex gap-2 flex-wrap mb-4">
        <input className="border p-2 rounded flex-1" placeholder="Name" value={form.name} onChange={(e)=>setForm({...form,name:e.target.value})} />
        <input className="border p-2 rounded w-28" placeholder="Price" value={form.price} onChange={(e)=>setForm({...form,price:e.target.value})} />
        <input className="border p-2 rounded w-28" placeholder="Qty" value={form.quantity} onChange={(e)=>setForm({...form,quantity:e.target.value})} />
        <button className="bg-sky-600 text-white px-4 py-2 rounded">{editing?"Update":"Add"}</button>
      </form>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
        {products.map((p) => (
          <div key={p.id} className={`p-3 rounded border bg-white`}> 
            <div className="font-bold">{p.name}</div>
            <div className="text-sm text-gray-600">${p.price.toFixed(2)} • Qty: <span className={p.quantity<5?"text-red-600 font-semibold":""}>{p.quantity}</span></div>
            <div className="mt-2 flex gap-2">
              <button onClick={()=>{setEditing(p.id); setForm({name:p.name, price:p.price, quantity:p.quantity})}} className="px-2 py-1 bg-yellow-400 rounded text-sm">Edit</button>
              <button onClick={()=>setProducts(s=>s.filter(x=>x.id!==p.id))} className="px-2 py-1 bg-red-500 text-white rounded text-sm">Delete</button>
            </div>
          </div>
        ))}
        {products.length===0 && <p className="text-gray-500">No products yet</p>}
      </div>
    </section>
  );
}


function TasksApp(){
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [editing, setEditing] = useState(null);

  function add(e){
    e.preventDefault();
    if(!title) return;
    if(editing){
      setTasks(t=>t.map(td=> td.id===editing ? {...td, title}: td));
      setEditing(null);
    }else{
      setTasks(t=>[...t,{id:Date.now(), title, done:false}]);
    }
    setTitle("");
  }

  return (
    <section className="bg-white shadow rounded p-4">
      <h2 className="text-xl font-semibold mb-3">Tasks / To‑Do</h2>
      <form onSubmit={add} className="flex gap-2 mb-4">
        <input className="flex-1 border p-2 rounded" placeholder="New task" value={title} onChange={e=>setTitle(e.target.value)} />
        <button className="bg-sky-600 text-white px-4 py-2 rounded">{editing?"Save":"Add"}</button>
      </form>

      <ul className="space-y-2">
        {tasks.length===0 && <li className="text-gray-500">No tasks yet</li>}
        {tasks.map(t=> (
          <li key={t.id} className={`p-2 rounded flex items-center justify-between ${t.done?"bg-gray-100 line-through text-gray-500":"bg-white"}`}>
            <div className="flex items-center gap-3">
              <input type="checkbox" checked={t.done} onChange={()=>setTasks(ts=>ts.map(x=> x.id===t.id?{...x,done:!x.done}:x))} />
              <span>{t.title}</span>
            </div>
            <div className="flex gap-2">
              <button onClick={()=>{setEditing(t.id); setTitle(t.title)}} className="px-2 py-1 bg-yellow-400 rounded text-sm">Edit</button>
              <button onClick={()=>setTasks(ts=>ts.filter(x=>x.id!==t.id))} className="px-2 py-1 bg-red-500 text-white rounded text-sm">Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function TeachersApp(){
  const [teachers, setTeachers] = useState([]);
  const [form, setForm] = useState({name:'', subject:'', phone:''});
  const [editing, setEditing] = useState(null);
  const [q, setQ] = useState('');

  function save(e){
    e.preventDefault();
    if(!form.name) return;
    if(editing){
      setTeachers(t=>t.map(x=>x.id===editing?{...x,...form}:x));
    } else {
      setTeachers(t=>[...t,{...form,id:Date.now()}]);
    }
    setForm({name:'',subject:'',phone:''}); setEditing(null);
  }

  const filtered = teachers.filter(t=> t.name.toLowerCase().includes(q.toLowerCase()) || t.subject.toLowerCase().includes(q.toLowerCase()) || t.phone.includes(q));

  return (
    <section className="bg-white shadow rounded p-4">
      <h2 className="text-xl font-semibold mb-3">Teacher Records</h2>
      <div className="mb-3 flex gap-2">
        <input placeholder="Search teachers..." value={q} onChange={e=>setQ(e.target.value)} className="border p-2 rounded flex-1" />
      </div>

      <form onSubmit={save} className="flex gap-2 flex-wrap mb-4">
        <input className="border p-2 rounded" placeholder="Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} />
        <input className="border p-2 rounded" placeholder="Subject" value={form.subject} onChange={e=>setForm({...form,subject:e.target.value})} />
        <input className="border p-2 rounded" placeholder="Phone" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} />
        <button className="bg-sky-600 text-white px-4 py-2 rounded">{editing?"Update":"Add"}</button>
      </form>

      <div className="overflow-x-auto">
        <table className="w-full table-auto border-collapse">
          <thead>
            <tr className="text-left text-gray-600 text-sm">
              <th className="p-2">Name</th>
              <th className="p-2">Subject</th>
              <th className="p-2">Phone</th>
              <th className="p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(t=> (
              <tr key={t.id} className="bg-white border-t">
                <td className="p-2">{t.name}</td>
                <td className="p-2">{t.subject}</td>
                <td className="p-2">{t.phone}</td>
                <td className="p-2 flex gap-2">
                  <button onClick={()=>{setEditing(t.id); setForm({name:t.name,subject:t.subject,phone:t.phone})}} className="px-2 py-1 bg-yellow-400 rounded text-sm">Edit</button>
                  <button onClick={()=>setTeachers(ts=>ts.filter(x=>x.id!==t.id))} className="px-2 py-1 bg-red-500 text-white rounded text-sm">Delete</button>
                </td>
              </tr>
            ))}
            {filtered.length===0 && <tr><td colSpan={4} className="p-3 text-gray-500">No matching teachers</td></tr>}
          </tbody>
        </table>
      </div>
    </section>
  );
}


function CartApp(){
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({name:'', price:'', quantity:'1'});

  function add(e){
    e.preventDefault();
    if(!form.name) return;
    const i = {id:Date.now(), name:form.name, price: Number(form.price||0), quantity: Number(form.quantity||1)};
    setItems(it=>[...it,i]);
    setForm({name:'',price:'',quantity:'1'});
  }

  function changeQty(id, delta){
    setItems(it=>it.map(x=> x.id===id?{...x, quantity: Math.max(0, x.quantity+delta)}:x));
  }

  const total = items.reduce((s,i)=> s + i.price * i.quantity, 0);

  return (
    <section className="bg-white shadow rounded p-4">
      <h2 className="text-xl font-semibold mb-3">Cart Manager</h2>
      <form onSubmit={add} className="flex gap-2 mb-4">
        <input className="border p-2 rounded flex-1" placeholder="Item name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} />
        <input className="border p-2 rounded w-28" placeholder="Price" value={form.price} onChange={e=>setForm({...form,price:e.target.value})} />
        <input className="border p-2 rounded w-28" placeholder="Qty" value={form.quantity} onChange={e=>setForm({...form,quantity:e.target.value})} />
        <button className="bg-sky-600 text-white px-4 py-2 rounded">Add</button>
      </form>

      <div className="grid md:grid-cols-2 gap-3">
        <div>
          {items.length===0 && <p className="text-gray-500">Cart is empty</p>}
          {items.map(it=> (
            <div key={it.id} className="flex items-center justify-between p-2 border rounded mb-2 bg-white">
              <div>
                <div className="font-semibold">{it.name}</div>
                <div className="text-sm text-gray-600">${it.price.toFixed(2)} x {it.quantity} = ${(it.price*it.quantity).toFixed(2)}</div>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={()=>changeQty(it.id,-1)} className="px-2 py-1 bg-gray-200 rounded">-</button>
                <button onClick={()=>changeQty(it.id,1)} className="px-2 py-1 bg-gray-200 rounded">+</button>
                <button onClick={()=>setItems(s=>s.filter(x=>x.id!==it.id))} className="px-2 py-1 bg-red-500 text-white rounded">Remove</button>
              </div>
            </div>
          ))}
        </div>

        <aside className="p-4 border rounded bg-slate-50">
          <h3 className="font-semibold">Summary</h3>
          <div className="mt-2 text-lg font-bold">Total: ${total.toFixed(2)}</div>
          <div className="text-sm text-gray-600 mt-2">Items: {items.length}</div>
        </aside>
      </div>
    </section>
  );
}


function BooksApp(){
  const [books, setBooks] = useState([]);
  const [form, setForm] = useState({title:'', author:'', year:''});
  const [editing, setEditing] = useState(null);
  const [filterAuthor, setFilterAuthor] = useState('');
  const [filterYear, setFilterYear] = useState('');

  function save(e){
    e.preventDefault();
    if(!form.title) return;
    if(editing){
      setBooks(b=>b.map(x=> x.id===editing?{...x,...form}:x));
    } else {
      setBooks(b=>[...b,{...form,id:Date.now()}]);
    }
    setForm({title:'',author:'',year:''}); setEditing(null);
  }

  const filtered = books.filter(b=> (filterAuthor? b.author.toLowerCase().includes(filterAuthor.toLowerCase()):true) && (filterYear? String(b.year).includes(filterYear): true));

  return (
    <section className="bg-white shadow rounded p-4">
      <h2 className="text-xl font-semibold mb-3">Book Library</h2>
      <form onSubmit={save} className="flex gap-2 flex-wrap mb-3">
        <input className="border p-2 rounded flex-1" placeholder="Title" value={form.title} onChange={e=>setForm({...form,title:e.target.value})} />
        <input className="border p-2 rounded" placeholder="Author" value={form.author} onChange={e=>setForm({...form,author:e.target.value})} />
        <input className="border p-2 rounded w-28" placeholder="Year" value={form.year} onChange={e=>setForm({...form,year:e.target.value})} />
        <button className="bg-sky-600 text-white px-4 py-2 rounded">{editing?"Update":"Add"}</button>
      </form>

      <div className="mb-3 flex gap-2">
        <input placeholder="Filter by author" className="border p-2 rounded flex-1" value={filterAuthor} onChange={e=>setFilterAuthor(e.target.value)} />
        <input placeholder="Filter by year" className="border p-2 rounded w-36" value={filterYear} onChange={e=>setFilterYear(e.target.value)} />
      </div>

      <div className="space-y-2">
        {filtered.length===0 && <p className="text-gray-500">No books found</p>}
        {filtered.map(b=> (
          <div key={b.id} className="p-3 border rounded bg-white flex items-center justify-between">
            <div>
              <div className="font-semibold">{b.title}</div>
              <div className="text-sm text-gray-600">{b.author} • {b.year}</div>
            </div>
            <div className="flex gap-2">
              <button onClick={()=>{setEditing(b.id); setForm({title:b.title, author:b.author, year:b.year})}} className="px-2 py-1 bg-yellow-400 rounded text-sm">Edit</button>
              <button onClick={()=>setBooks(bs=>bs.filter(x=>x.id!==b.id))} className="px-2 py-1 bg-red-500 text-white rounded text-sm">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default App;