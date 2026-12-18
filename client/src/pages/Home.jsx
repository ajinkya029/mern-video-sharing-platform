import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../api'; import VideoCard from '../components/VideoCard';
const categories = ['All','Technology','Education','Entertainment','Travel','Lifestyle','Gaming','Music'];
export default function Home() {
 const [videos,setVideos]=useState([]); const [loading,setLoading]=useState(true); const [params,setParams]=useSearchParams();
 const category=params.get('category')||'All', q=params.get('q')||'';
 useEffect(()=>{setLoading(true);api.get('/videos',{params:{category,q}}).then(r=>setVideos(r.data)).catch(()=>setVideos([])).finally(()=>setLoading(false));},[category,q]);
 return <><section className="welcome"><div><p className="eyebrow">YOUR NEXT FAVORITE VIDEO</p><h1>Watch what<br/><em>moves you.</em></h1><p className="muted">Fresh perspectives, creative minds, and stories worth sharing.</p></div><div className="welcome-art"><div className="art-circle">▶</div><span className="art-tag">PLAY SOMETHING GOOD</span></div></section>
 <div className="category-row">{categories.map(c=><button key={c} className={`chip ${category===c?'active':''}`} onClick={()=>setParams(c==='All'?{}:{category:c})}>{c}</button>)}</div>
 <div className="section-heading"><div><h2>{q?`Results for “${q}”`:category==='All'?'Recommended for you':category}</h2><p className="muted small">{videos.length} videos to explore</p></div><select value="newest" onChange={()=>{}}><option>Newest first</option></select></div>
 {loading?<div className="loading">Loading videos...</div>:videos.length?<div className="video-grid">{videos.map(v=><VideoCard key={v._id} video={v}/>)}</div>:<div className="empty">No videos found. Try another search or category.</div>}
 </>;
}
