import { Link } from 'react-router-dom';
function formatViews(n=0) { return n >= 1e6 ? `${(n/1e6).toFixed(1)}M views` : n >= 1000 ? `${(n/1000).toFixed(1)}K views` : `${n} views`; }
export default function VideoCard({ video }) {
 const thumb = video.thumbnailUrl?.startsWith('/') ? video.thumbnailUrl : video.thumbnailUrl;
 return <article className="video-card"><Link to={`/watch/${video._id}`} className="thumb-wrap"><img src={thumb || 'https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?w=900'} alt={video.title}/><span className="duration">{video.duration || 'Video'}</span></Link><div className="video-meta"><div className="channel-avatar">{video.owner?.name?.[0] || 'S'}</div><div><Link className="video-title" to={`/watch/${video._id}`}>{video.title}</Link><Link className="channel-name" to={`/channel/${video.owner?._id}`}>{video.owner?.name || 'Creator'}</Link><p className="muted small">{formatViews(video.views)} · {new Date(video.createdAt).toLocaleDateString()}</p></div></div></article>;
}
