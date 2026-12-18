import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Menu, Search, Video, UserCircle, LogOut, PlusCircle } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
export default function Layout({ children }) {
  const { user, logout } = useAuth(); const [q, setQ] = useState(''); const nav = useNavigate();
  const submit = e => { e.preventDefault(); nav(`/?q=${encodeURIComponent(q)}`); };
  return <div className="app-shell">
    <header className="topbar">
      <Link to="/" className="brand"><span className="brand-mark"><Video size={21}/></span>stream<span>tube</span></Link>
      <form className="searchbar" onSubmit={submit}><input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search videos, creators..." /><button aria-label="Search"><Search size={19}/></button></form>
      <div className="top-actions">{user ? <><Link className="upload-link" to="/upload"><PlusCircle size={18}/> <span>Create</span></Link><Link className="avatar" to={`/channel/${user.id}`}>{user.name?.[0]?.toUpperCase()}</Link><button className="icon-btn" title="Sign out" onClick={()=>logout().then(()=>nav('/'))}><LogOut size={18}/></button></> : <Link className="sign-in" to="/login">Sign in</Link>}</div>
    </header>
    <aside className="sidebar"><NavLink to="/" end><Menu size={19}/> Home</NavLink><NavLink to="/?category=Technology"><Video size={19}/> Technology</NavLink><NavLink to="/upload"><PlusCircle size={19}/> Upload</NavLink>{user && <NavLink to={`/channel/${user.id}`}><UserCircle size={19}/> Your channel</NavLink>}<div className="side-note">Your daily dose of<br/>something worth watching.</div></aside>
    <main className="main-content">{children}</main>
  </div>;
}
