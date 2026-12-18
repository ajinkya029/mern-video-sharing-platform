import { useEffect,useState } from 'react';import { useParams } from 'react-router-dom';import api from '../api';import { useAuth } from '../context/AuthContext';import VideoCard from '../components/VideoCard';
export default function Channel(){const {id}=useParams(),{user}=useAuth();const [data,setData]=useState(null),[sub,setSub]=useState(false);
 async function load(){const r=await api.get(`/channels/${id}`);setData(r.data);setSub(r.data.user.subscribers.some(x=>String(x)===user?.id));}
 useEffect(()=>{load().catch(()=>setData(null));},[id,user?.id]);
 async function toggle(){if(!user)return alert('Please sign in to subscribe');const r=await api.post(`/channels/${id}/subscribe`);setSub(r.data.subscribed);load();}
 if(!data)return <div className="loading">Loading channel...</div>;
 return <><div className="channel-banner"><div className="channel-big-avatar">{data.user.name[0]}</div><div><p className="eyebrow">CHANNEL</p><h1>{data.user.name}</h1><p className="muted">{data.user.subscribers.length} subscribers · {data.videos.length} videos</p></div>{user?.id!==id&&<button className={sub?'secondary-btn':'primary-btn'} onClick={toggle}>{sub?'Subscribed':'Subscribe'}</button>}</div><h2 className="section-title">Videos</h2>{data.videos.length?<div className="video-grid">{data.videos.map(v=><VideoCard key={v._id} video={{...v,owner:data.user}}/>)}</div>:<div className="empty">This channel hasn't uploaded any videos yet.</div>}</>;
}
