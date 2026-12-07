import { useMemo, useState } from 'react'
import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet'
import L from 'leaflet'
import { Search, Heart, MapPin, Clock, Navigation, Info, X } from 'lucide-react'

const spots = [
  { id: 1, name: '赤崁樓', category: '古蹟', lat: 23.0013, lng: 120.2035, address: '台南市中西區民族路二段212號', time: '08:30–21:30', duration: '45分鐘', image: 'https://images.unsplash.com/photo-1590559899731-a382839e5549?auto=format&fit=crop&w=900&q=80', desc: '荷蘭人於1660年代興建的普羅民遮城，歷經清代文昌閣、海神廟與近代修復，見證台南從殖民、王朝到現代的層疊城市記憶。' },
  { id: 2, name: '臺南孔廟', category: '祀廊', lat: 23.0015, lng: 120.2071, address: '台南市中西區南門路2號', time: '08:30–17:00', duration: '60分鐘', image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=900&q=80', desc: '全台首座孔廟，素有「全臺首學」之稱，園區保存明清建築與學術文化場域。' },
  { id: 3, name: '祀典武廟', category: '廟宇', lat: 23.0018, lng: 120.2048, address: '台南市中西區永福路二段225號', time: '06:00–21:30', duration: '30分鐘', image: 'https://images.unsplash.com/photo-1548094990-c16ca90f1f0d?auto=format&fit=crop&w=900&q=80', desc: '主祀關聖帝君，為台南重要的武廟之一，歷史可追溯至明鄭時期。' },
  { id: 4, name: '延平郡王祠', category: '祠廟', lat: 23.0012, lng: 120.2087, address: '台南市中西區南門路1號', time: '08:30–17:30', duration: '30分鐘', image: 'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=900&q=80', desc: '紀念鄭成功的祠廟建築，坐落於台南古城南門附近。' },
]

const icon = L.divIcon({ className: 'custom-pin', html: '<span>古</span>', iconSize: [42, 42], iconAnchor: [21, 42], popupAnchor: [0, -38] })

function App() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('全部')
  const [favorites, setFavorites] = useState([])
  const [selected, setSelected] = useState(null)
  const [mapOpen, setMapOpen] = useState(false)

  const filtered = useMemo(() => spots.filter((spot) =>
    (category === '全部' || spot.category === category) &&
    `${spot.name} ${spot.address}`.includes(query)
  ), [query, category])

  const toggleFavorite = (id) => setFavorites((items) => items.includes(id) ? items.filter((item) => item !== id) : [...items, id])

  return (
    <div className="app">
      <aside className="sidebar">
        <header className="brand">
          <div className="brand-mark">南</div>
          <div><p>台南古蹟導覽</p><span>中西區 · 赤崁里</span></div>
        </header>

        <div className="search"><Search size={18}/><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="搜尋景點或地址" /></div>
        <div className="filters">
          {['全部', '古蹟', '廟宇', '祠廟', '祀廊'].map((item) => <button key={item} className={category === item ? 'active' : ''} onClick={() => setCategory(item)}>{item}</button>)}
        </div>

        <div className="list-head"><strong>{filtered.length} 個景點</strong><button onClick={() => setMapOpen(true)}><Navigation size={15}/> 短程路線</button></div>
        <main className="spot-list">
          {filtered.map((spot, index) => (
            <article className="spot-card" key={spot.id} onClick={() => setSelected(spot)}>
              <img src={spot.image} alt={spot.name} />
              <div className="spot-info">
                <div className="eyebrow"><span>{String(index + 1).padStart(2, '0')}</span><em>{spot.category}</em></div>
                <h2>{spot.name}</h2>
                <p><MapPin size={14}/>{spot.address}</p>
                <p><Clock size={14}/>{spot.time} · 約 {spot.duration}</p>
              </div>
              <button className="heart" aria-label="收藏" onClick={(event) => { event.stopPropagation(); toggleFavorite(spot.id) }}><Heart size={20} fill={favorites.includes(spot.id) ? '#b8684a' : 'none'} /></button>
            </article>
          ))}
        </main>
      </aside>

      <section className="map-wrap">
        <MapContainer center={[23.0015, 120.2055]} zoom={16} scrollWheelZoom>
          <TileLayer attribution='&copy; OpenStreetMap' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
          {filtered.map((spot) => <Marker key={spot.id} position={[spot.lat, spot.lng]} icon={icon}><Popup><strong>{spot.name}</strong><br />{spot.category}</Popup></Marker>)}
          {mapOpen && <Polyline positions={filtered.map((spot) => [spot.lat, spot.lng])} pathOptions={{ color: '#9a5c43', weight: 3, dashArray: '8 8' }} />}
        </MapContainer>
        {selected && <div className="detail-panel">
          <button className="close" onClick={() => setSelected(null)}><X size={20}/></button>
          <img src={selected.image} alt={selected.name} />
          <div className="detail-body"><em>{selected.category}</em><h2>{selected.name}</h2><p>{selected.desc}</p><dl><dt><Clock size={16}/> 開放時間</dt><dd>{selected.time}</dd><dt><MapPin size={16}/> 地址</dt><dd>{selected.address}</dd></dl></div>
        </div>}
      </section>
      <button className="mobile-route" onClick={() => setMapOpen(!mapOpen)}><Info size={16}/>{mapOpen ? '隱藏路線' : '顯示步行路線'}</button>
    </div>
  )
}

export default App
