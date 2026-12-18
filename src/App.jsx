import { useEffect, useMemo, useState } from 'react'
import { MapContainer, Marker, Polyline, Popup, TileLayer, useMap } from 'react-leaflet'
import L from 'leaflet'
import {
  ArrowDownUp,
  ArrowLeft,
  ArrowUpRight,
  Bookmark,
  Check,
  Clock3,
  Plus,
  Footprints,
  Heart,
  Info,
  LocateFixed,
  MapPin,
  Navigation,
  Search,
  SlidersHorizontal,
  ShoppingBag,
  Sparkles,
  Utensils,
  X,
} from 'lucide-react'

const places = [
  {
    id: 'chihkan',
    name: '赤崁樓',
    subtitle: '普羅民遮城・承載府城記憶',
    category: '古蹟',
    lat: 22.9977,
    lng: 120.2027,
    address: '台南市中西區民族路二段 212 號',
    hours: '09:00–21:00（以現場公告為準）',
    visit: 50,
    description: '從荷蘭時期的普羅民遮城，到今日的赤崁樓，城樓與碑刻記錄了台南城市發展的不同篇章。',
    color: '#b55b3d',
    symbol: '樓',
  },
  {
    id: 'grand-ma-tsu',
    name: '祀典大天后宮',
    subtitle: '台灣首座官建媽祖廟',
    category: '廟宇',
    lat: 22.9967,
    lng: 120.2021,
    address: '台南市中西區永福路二段 227 巷 18 號',
    hours: '約 06:00–21:00（以現場公告為準）',
    visit: 25,
    description: '宮廟格局莊嚴，木雕、彩繪與香火共同構成府城日常風景；參訪時請留意廟方禮儀。',
    color: '#b6534b',
    symbol: '天',
  },
  {
    id: 'wumiao',
    name: '祀典武廟',
    subtitle: '府城信仰與工藝交會之處',
    category: '廟宇',
    lat: 22.9978,
    lng: 120.2023,
    address: '台南市中西區永福路二段 229 號',
    hours: '約 05:00–21:00（以現場公告為準）',
    visit: 25,
    description: '主祀關聖帝君的歷史廟宇，與周邊街巷、商家相連，是認識府城信仰文化的好起點。',
    color: '#8b6342',
    symbol: '武',
  },
  {
    id: 'jin-hua-fu-fu',
    name: '金華府',
    subtitle: '巷弄裡的在地信仰',
    category: '廟宇',
    lat: 22.9986,
    lng: 120.2012,
    address: '台南市中西區中和街一帶',
    hours: '依廟方開放時間為準',
    visit: 15,
    description: '沿著赤崁周邊巷弄慢行，看看地方廟宇如何融入街區生活。實際開放狀況請以現場為準。',
    color: '#697b5b',
    symbol: '府',
  },
  {
    id: 'shennong',
    name: '神農街',
    subtitle: '老街屋與巷弄生活',
    category: '街區',
    lat: 22.9971,
    lng: 120.1979,
    address: '台南市中西區神農街',
    hours: '街區全天開放；店家各自營業',
    visit: 35,
    description: '沿著老街屋散步，感受巷弄尺度與新舊店家交織的日常。傍晚後部分店家才開始營業。',
    color: '#9b744c',
    symbol: '街',
  },
  {
    id: 'luocheng-rice-cake', name: '落成米糕', subtitle: '赤崁商圈的府城米糕老味道', category: '美食',
    lat: 22.9976, lng: 120.2023, address: '台南市中西區民族路二段 241 號',
    hours: '約 10:30–18:30；週三公休（出發前請再確認）', visit: 35,
    description: '以米糕與四神湯聞名，適合安排在赤崁樓散步途中。營業時間、售完狀況與品項請以店家現場公告為準。',
    color: '#b87943', symbol: '糕', sourceUrl: 'https://rankedfood.com/restaurant/落成米糕/',
  },
  {
    id: 'chihkan-squid-soup', name: '赤崁樓浮水花枝羹', subtitle: '台南經典浮水羹小吃', category: '美食',
    lat: 22.9977, lng: 120.2025, address: '台南市中西區民族路二段 216 號',
    hours: '約 10:00–21:00（以店家公告為準）', visit: 30,
    description: '想吃一碗熱呼呼的府城小吃，可以把浮水花枝羹排進赤崁商圈散步路線。實際營業時間與供應品項請以現場為準。',
    color: '#b87943', symbol: '羹',
  },
  {
    id: 'mama-pot-noodle', name: '李媽媽民族鍋燒老店', subtitle: '古早味鍋燒意麵', category: '美食',
    lat: 22.9986, lng: 120.2032, address: '台南市中西區忠義路二段 197 號',
    hours: '約 10:30–20:00（以店家公告為準）', visit: 40,
    description: '以古早味鍋燒麵食為主，適合想坐下來好好吃一餐的旅人。地址與營業狀態請出發前再次確認。',
    color: '#b87943', symbol: '麵',
  },
  {
    id: 'jinfu-peanut', name: '進福大灣花生糖・赤崁店', subtitle: '手工花生糖，府城人氣伴手禮', category: '伴手禮',
    lat: 22.9974, lng: 120.2019, address: '台南市中西區民族路二段 327 號',
    hours: '約 09:00–22:00（以店家公告為準）', visit: 20,
    description: '以手工大灣花生糖聞名，適合散步行程尾聲採買。易碎或需保存的商品請依包裝標示處理。',
    color: '#a77b43', symbol: '糖', sourceUrl: 'https://www.klook.com/zh-TW/blog/must-buy-souvenir-tainan-taiwan/',
  },
  {
    id: 'hanjin-pudding', name: '韓金婆婆赤崁門市', subtitle: '焦糖布丁、豆腐酪與冰品', category: '特色店家',
    lat: 22.9979, lng: 120.2020, address: '台南市中西區赤嵌街 1 號',
    hours: '平日 10:00–18:00；假日 10:00–21:00（連假可能調整）', visit: 25,
    description: '赤崁樓旁的甜點休息站，可品嚐布丁、豆腐酪與季節冰品。節假日營業時間可能不同。',
    color: '#9d7165', symbol: '布', sourceUrl: 'https://www.hanjin.com.tw/pages/storec',
  },
  {
    id: 'rhalife-sugar', name: 'rhalife 赤崁糖', subtitle: '台灣甘蔗原糖與特色糖品', category: '伴手禮',
    lat: 22.9958, lng: 120.2014, address: '台南市中西區永福路二段 184 號 1 樓',
    hours: '約 10:00–20:00（以店家公告為準）', visit: 20,
    description: '以台灣甘蔗原糖與台南風味糖品為特色，適合尋找較有地方辨識度的伴手禮。',
    color: '#a77b43', symbol: '甜', sourceUrl: 'https://www.twtainan.net/file/32312/#page=32',
  },
  {
    id: 'sinyui-tea-snack', name: '信裕軒赤崁本舖', subtitle: '百年手作茶食與傳統糕餅', category: '伴手禮',
    lat: 22.9972, lng: 120.2014, address: '台南市中西區民族路二段 389 號',
    hours: '營業時間請依店家公告確認', visit: 20,
    description: '府城傳統手作茶食老舖，可留意烏糖香餅、花生糖等茶點伴手禮。',
    color: '#a77b43', symbol: '餅', sourceUrl: 'https://www.sinyui.com.tw/Web/news.php?lang=1',
  },
]

const categories = ['全部', '古蹟', '廟宇', '街區', '美食', '特色店家', '伴手禮']
const center = [22.9975, 120.2005]
const defaultRoute = places.filter((place) => ['古蹟', '廟宇', '街區'].includes(place.category)).map((place) => place.id)

function addMinutesToTime(time, minutes) {
  const [hours, mins] = time.split(':').map(Number)
  const date = new Date(2000, 0, 1, hours, mins + minutes)
  return date.toTimeString().slice(0, 5)
}

function formatDuration(minutes) {
  const hours = Math.floor(minutes / 60)
  const remainder = minutes % 60
  return hours ? `${hours} 小時 ${remainder} 分` : `${remainder} 分鐘`
}

const pinIcon = (color, symbol, active = false) => L.divIcon({
  className: 'map-pin-wrap',
  html: `<div class="map-pin${active ? ' is-active' : ''}" style="--pin-color:${color}"><span>${symbol}</span></div>`,
  iconSize: [42, 50],
  iconAnchor: [21, 45],
  popupAnchor: [0, -42],
})

function MapFocus({ place, userPosition }) {
  const map = useMap()
  useEffect(() => {
    if (place) map.flyTo([place.lat, place.lng], 17, { duration: 0.7 })
  }, [map, place])
  useEffect(() => {
    if (!place && userPosition) map.flyTo([userPosition.lat, userPosition.lng], 16, { duration: 0.7 })
  }, [map, place, userPosition])
  return null
}

function distanceKm(a, b) {
  const radians = (value) => (value * Math.PI) / 180
  const dLat = radians(b.lat - a.lat)
  const dLng = radians(b.lng - a.lng)
  const value = Math.sin(dLat / 2) ** 2
    + Math.cos(radians(a.lat)) * Math.cos(radians(b.lat)) * Math.sin(dLng / 2) ** 2
  return 6371 * 2 * Math.atan2(Math.sqrt(value), Math.sqrt(1 - value))
}

function App() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('全部')
  const [favorites, setFavorites] = useState(() => {
    try { return JSON.parse(localStorage.getItem('chikan-favorites') || '[]') } catch { return [] }
  })
  const [favoritesOnly, setFavoritesOnly] = useState(false)
  const [selected, setSelected] = useState(null)
  const [routeActive, setRouteActive] = useState(true)
  const [routeOrder, setRouteOrder] = useState(defaultRoute)
  const [mobilePanel, setMobilePanel] = useState(false)
  const [startTime, setStartTime] = useState('09:00')
  const [walkingSpeed, setWalkingSpeed] = useState('4.2')
  const [breakMinutes, setBreakMinutes] = useState('5')
  const [exploreMode, setExploreMode] = useState('all')
  const [userPosition, setUserPosition] = useState(null)
  const [locationMessage, setLocationMessage] = useState('開啟定位，找附近推薦店家')
  const [customPlaces, setCustomPlaces] = useState(() => {
    try { return JSON.parse(localStorage.getItem('chikan-custom-places') || '[]') } catch { return [] }
  })
  const [showAddPlace, setShowAddPlace] = useState(false)
  const [editingPlaceId, setEditingPlaceId] = useState(null)
  const [formError, setFormError] = useState('')
  const [newPlace, setNewPlace] = useState({ name: '', category: '景點', address: '', lat: '', lng: '', hours: '依現場公告為準', visit: '30', description: '', photoData: '' })
  const allPlaces = useMemo(() => [...places, ...customPlaces], [customPlaces])

  useEffect(() => {
    localStorage.setItem('chikan-favorites', JSON.stringify(favorites))
  }, [favorites])

  useEffect(() => {
    localStorage.setItem('chikan-custom-places', JSON.stringify(customPlaces))
  }, [customPlaces])

  const filteredPlaces = useMemo(() => {
    let candidates = allPlaces.filter((place) => {
    const matchesMode = exploreMode === 'all'
      || (exploreMode === 'nearby' && ['美食', '特色店家', '伴手禮'].includes(place.category))
      || (exploreMode === 'meals' && place.category === '美食')
      || (exploreMode === 'souvenirs' && place.category === '伴手禮')
    const matchesCategory = category === '全部' || place.category === category
    const matchesQuery = `${place.name} ${place.subtitle} ${place.address}`.toLowerCase().includes(query.trim().toLowerCase())
    const matchesFavorite = !favoritesOnly || favorites.includes(place.id)
    return matchesMode && matchesCategory && matchesQuery && matchesFavorite
    })
    if (exploreMode === 'nearby' && userPosition) {
      candidates = [...candidates].sort((a, b) => distanceKm(userPosition, a) - distanceKm(userPosition, b))
    }
    return candidates
  }, [allPlaces, category, exploreMode, favorites, favoritesOnly, query, userPosition])

  const routePlaces = useMemo(() => routeOrder.map((id) => allPlaces.find((place) => place.id === id)).filter(Boolean), [allPlaces, routeOrder])
  // 直線距離乘以 1.25 粗估街區道路距離，實際以導航為準。
  const routeDistance = useMemo(() => routePlaces.slice(1).reduce((total, place, index) => total + distanceKm(routePlaces[index], place), 0) * 1.25, [routePlaces])
  const visitMinutes = routePlaces.reduce((total, place) => total + place.visit, 0)
  const walkMinutes = Math.round((routeDistance / Number(walkingSpeed)) * 60)
  const restTotal = Math.max(0, routePlaces.length - 1) * Number(breakMinutes)
  const totalMinutes = visitMinutes + walkMinutes + restTotal
  const itinerary = useMemo(() => {
    let elapsed = 0
    return routePlaces.map((place, index) => {
      if (index > 0) {
        const legKm = distanceKm(routePlaces[index - 1], place) * 1.25
        elapsed += Math.round((legKm / Number(walkingSpeed)) * 60)
      }
      const arrival = addMinutesToTime(startTime, elapsed)
      const departure = addMinutesToTime(startTime, elapsed + place.visit)
      elapsed += place.visit
      const item = { ...place, arrival, departure, legMinutes: index === 0 ? 0 : Math.round((distanceKm(routePlaces[index - 1], place) * 1.25 / Number(walkingSpeed)) * 60) }
      if (index < routePlaces.length - 1) elapsed += Number(breakMinutes)
      return item
    })
  }, [routePlaces, startTime, walkingSpeed, breakMinutes])

  const requestNearby = () => {
    if (!navigator.geolocation) {
      setLocationMessage('此瀏覽器不支援定位，仍可瀏覽赤崁商圈推薦')
      setExploreMode('nearby')
      setCategory('全部')
      return
    }
    setLocationMessage('正在取得位置…')
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setUserPosition({ lat: coords.latitude, lng: coords.longitude })
        setLocationMessage('已依距離排序附近推薦')
        setExploreMode('nearby')
        setCategory('全部')
      },
      () => setLocationMessage('無法取得定位，顯示赤崁商圈推薦清單'),
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 },
    )
  }

  const showMealRoute = () => {
    setRouteOrder(allPlaces.filter((place) => place.category === '美食').map((place) => place.id))
    setExploreMode('meals')
    setCategory('全部')
    setSelected(null)
  }

  const showSouvenirRoute = () => {
    setRouteOrder(allPlaces.filter((place) => place.category === '伴手禮').map((place) => place.id))
    setExploreMode('souvenirs')
    setCategory('全部')
    setSelected(null)
  }


  const addCustomPlace = (event) => {
    event.preventDefault()
    const lat = Number(newPlace.lat)
    const lng = Number(newPlace.lng)
    if (!newPlace.name.trim() || !newPlace.address.trim() || !newPlace.description.trim()) {
      setFormError('請填寫景點名稱、地址與簡介。')
      return
    }
    if (!Number.isFinite(lat) || lat < -90 || lat > 90 || !Number.isFinite(lng) || lng < -180 || lng > 180) {
      setFormError('請輸入有效的緯度與經度。緯度 -90 至 90，經度 -180 至 180。')
      return
    }
    const item = {
      id: editingPlaceId || 'custom-' + Date.now(),
      name: newPlace.name.trim(),
      subtitle: newPlace.description.trim().slice(0, 42),
      category: newPlace.category,
      address: newPlace.address.trim(),
      lat, lng,
      hours: newPlace.hours.trim() || '依現場公告為準',
      visit: Math.max(5, Math.min(600, Number(newPlace.visit) || 30)),
      description: newPlace.description.trim(),
      color: newPlace.category === '美食' ? '#b87943' : newPlace.category === '伴手禮' ? '#a77b43' : '#6f8067',
      symbol: newPlace.name.trim().slice(0, 1),
      isCustom: true,
      photoData: newPlace.photoData || '',
    }
    setCustomPlaces((current) => editingPlaceId ? current.map((place) => place.id === editingPlaceId ? item : place) : [...current, item])
    if (!editingPlaceId) setRouteOrder((current) => [...current, item.id])
    setSelected(item)
    setCategory('全部')
    setExploreMode('all')
    setFavoritesOnly(false)
    setQuery('')
    setNewPlace({ name: '', category: '景點', address: '', lat: '', lng: '', hours: '依現場公告為準', visit: '30', description: '', photoData: '' })
    setFormError('')
    setEditingPlaceId(null)
    setShowAddPlace(false)
  }

  const startEditPlace = (place) => {
    setNewPlace({ name: place.name, category: place.category, address: place.address, lat: String(place.lat), lng: String(place.lng), hours: place.hours, visit: String(place.visit), description: place.description, photoData: place.photoData || '' })
    setEditingPlaceId(place.id)
    setFormError('')
    setShowAddPlace(true)
  }

  const handlePhotoUpload = async (event) => {
    const file = event.target.files?.[0]
    if (!file) return
    if (!file.type.startsWith('image/')) {
      setFormError('請選擇圖片檔案。')
      event.target.value = ''
      return
    }
    if (file.size > 8 * 1024 * 1024) {
      setFormError('圖片原始檔案請小於 8 MB。')
      event.target.value = ''
      return
    }
    try {
      const image = await createImageBitmap(file)
      const scale = Math.min(1, 1200 / Math.max(image.width, image.height))
      const canvas = document.createElement('canvas')
      canvas.width = Math.round(image.width * scale)
      canvas.height = Math.round(image.height * scale)
      const context = canvas.getContext('2d')
      context.drawImage(image, 0, 0, canvas.width, canvas.height)
      image.close()
      const photoData = canvas.toDataURL('image/jpeg', 0.76)
      setNewPlace((current) => ({ ...current, photoData }))
      setFormError('')
    } catch {
      setFormError('圖片讀取失敗，請改用 JPG、PNG 或 WebP 圖片。')
    }
    event.target.value = ''
  }

  const fillCoordinatesFromLocation = () => {
    if (userPosition) {
      setNewPlace((current) => ({ ...current, lat: userPosition.lat.toFixed(6), lng: userPosition.lng.toFixed(6) }))
      return
    }
    if (!navigator.geolocation) {
      setFormError('此瀏覽器不支援定位，請手動輸入座標。')
      return
    }
    setFormError('正在取得目前位置…')
    navigator.geolocation.getCurrentPosition(({ coords }) => {
      setNewPlace((current) => ({ ...current, lat: coords.latitude.toFixed(6), lng: coords.longitude.toFixed(6) }))
      setFormError('')
    }, () => setFormError('無法取得定位，請允許瀏覽器定位或手動輸入座標。'), { enableHighAccuracy: true, timeout: 10000 })
  }

  const removeCustomPlace = (id) => {
    setCustomPlaces((current) => current.filter((place) => place.id !== id))
    setRouteOrder((current) => current.filter((stopId) => stopId !== id))
    setFavorites((current) => current.filter((favorite) => favorite !== id))
    setSelected(null)
  }

  const toggleFavorite = (id) => setFavorites((current) => current.includes(id)
    ? current.filter((favorite) => favorite !== id)
    : [...current, id])

  const toggleRouteStop = (id) => setRouteOrder((current) => current.includes(id)
    ? current.filter((stopId) => stopId !== id)
    : [...current, id])

  const moveStop = (id, direction) => {
    setRouteOrder((current) => {
      const index = current.indexOf(id)
      const nextIndex = index + direction
      if (index < 0 || nextIndex < 0 || nextIndex >= current.length) return current
      const reordered = [...current]
      ;[reordered[index], reordered[nextIndex]] = [reordered[nextIndex], reordered[index]]
      return reordered
    })
  }

  const openDirections = () => {
    if (routePlaces.length < 2) return
    const origin = `${routePlaces[0].lat},${routePlaces[0].lng}`
    const destination = `${routePlaces.at(-1).lat},${routePlaces.at(-1).lng}`
    const waypoints = routePlaces.slice(1, -1).map((place) => `${place.lat},${place.lng}`).join('|')
    const url = `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${destination}&travelmode=walking${waypoints ? `&waypoints=${waypoints}` : ''}`
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#home" aria-label="赤崁慢行首頁">
          <span className="brand-seal">赤</span>
          <span className="brand-copy"><strong>赤崁慢行</strong><small>CHIKAN WALKING GUIDE</small></span>
        </a>
        <div className="topbar-note"><span className="status-dot" /> 台南・中西區 <span className="topbar-divider">/</span> 步行探索</div>
        <button className={`saved-button${favoritesOnly ? ' active' : ''}`} onClick={() => setFavoritesOnly(!favoritesOnly)}>
          <Bookmark size={16} /> 我的收藏 <span>{favorites.length}</span>
        </button>
      </header>

      <main id="home" className="layout">
        <section className={`explore-panel${mobilePanel ? ' mobile-open' : ''}`} aria-label="景點與路線">
          <div className="panel-scroll">
            <div className="intro-block">
              <div className="eyebrow-label"><span /> A WALK THROUGH HISTORY</div>
              <h1>走進赤崁，<br /><em>慢慢認識府城。</em></h1>
              <p>穿梭古蹟、廟埕與老街巷，<br />用自己的步調，遇見台南的日常。</p>
              <div className="intro-meta"><span><MapPin size={14} /> 台南市中西區</span><span className="meta-divider" /><span><Footprints size={15} /> 建議步行路線</span></div>
            </div>

            <div className="search-box"><Search size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="搜尋景點、街區…" aria-label="搜尋景點" />{query && <button aria-label="清除搜尋" onClick={() => setQuery('')}><X size={15} /></button>}<kbd>⌘ K</kbd></div>

            <section className="food-explorer" aria-label="美食探索模式">
              <div className="food-explorer-heading"><div><span className="section-kicker">TASTE TAINAN</span><h2>府城美食探索</h2></div><span className="food-explorer-note">把散步變成一場小旅行</span></div>
              <div className="explore-mode-grid">
                <button className={exploreMode === 'nearby' ? 'active' : ''} onClick={requestNearby}><LocateFixed size={16} /><strong>附近推薦</strong><small>依距離排序</small></button>
                <button className={exploreMode === 'meals' ? 'active' : ''} onClick={showMealRoute}><Utensils size={16} /><strong>吃飯路線</strong><small>府城小吃巡禮</small></button>
                <button className={exploreMode === 'souvenirs' ? 'active' : ''} onClick={showSouvenirRoute}><ShoppingBag size={16} /><strong>伴手禮路線</strong><small>散步順路採買</small></button>
              </div>
              <div className="location-status"><MapPin size={12} /><span>{locationMessage}</span>{userPosition && <button onClick={() => { setUserPosition(null); setLocationMessage('已關閉距離排序'); setExploreMode('all') }}>清除定位</button>}</div>
            </section>


              <div className="add-place-toolbar">
                <div><strong>發現新的口袋景點？</strong><span>自己新增，加入地圖與散步行程</span></div>
                <button onClick={() => { if (showAddPlace) { setShowAddPlace(false); setEditingPlaceId(null) } else { setNewPlace({ name: '', category: '景點', address: '', lat: '', lng: '', hours: '依現場公告為準', visit: '30', description: '' }); setEditingPlaceId(null); setShowAddPlace(true) } setFormError('') }}><Plus size={15} /> 新增景點</button>
              </div>
              {showAddPlace && <form className="add-place-form" onSubmit={addCustomPlace}>
                <div className="add-form-heading"><div><span className="section-kicker">ADD A PLACE</span><h3>{editingPlaceId ? '編輯自訂景點' : '新增自己的景點'}</h3></div><button type="button" aria-label="關閉新增景點表單" onClick={() => setShowAddPlace(false)}><X size={16} /></button></div>
                <label>景點名稱<input required maxLength="60" value={newPlace.name} onChange={(event) => setNewPlace((current) => ({ ...current, name: event.target.value }))} placeholder="例如：巷弄咖啡店" /></label>
                <div className="add-form-two">
                  <label>分類<select value={newPlace.category} onChange={(event) => setNewPlace((current) => ({ ...current, category: event.target.value }))}>{['景點', '古蹟', '廟宇', '街區', '美食', '特色店家', '伴手禮'].map((item) => <option key={item}>{item}</option>)}</select></label>
                  <label>建議停留（分鐘）<input type="number" min="5" max="600" value={newPlace.visit} onChange={(event) => setNewPlace((current) => ({ ...current, visit: event.target.value }))} /></label>
                </div>
                <label>地址或位置描述<input required maxLength="120" value={newPlace.address} onChange={(event) => setNewPlace((current) => ({ ...current, address: event.target.value }))} placeholder="台南市中西區……" /></label>
                <div className="add-form-two coordinate-fields">
                  <label>緯度（Latitude）<input required type="number" step="any" min="-90" max="90" value={newPlace.lat} onChange={(event) => setNewPlace((current) => ({ ...current, lat: event.target.value }))} placeholder="22.9977" /></label>
                  <label>經度（Longitude）<input required type="number" step="any" min="-180" max="180" value={newPlace.lng} onChange={(event) => setNewPlace((current) => ({ ...current, lng: event.target.value }))} placeholder="120.2027" /></label>
                </div>
                <button className="coordinate-button" type="button" onClick={fillCoordinatesFromLocation}><LocateFixed size={13} /> 使用目前位置填入座標</button>
                <label>營業時間／開放時間<input maxLength="100" value={newPlace.hours} onChange={(event) => setNewPlace((current) => ({ ...current, hours: event.target.value }))} placeholder="依現場公告為準" /></label>
                <div className="photo-upload-field">
                  <label>景點照片（選填）<input type="file" accept="image/*" onChange={handlePhotoUpload} /></label>
                  {newPlace.photoData && <div className="photo-preview"><img src={newPlace.photoData} alt="景點照片預覽" /><button type="button" onClick={() => setNewPlace((current) => ({ ...current, photoData: '' }))}>移除照片</button></div>}
                  <small>圖片會自動縮小後儲存在這台裝置，建議使用清晰的 JPG、PNG 或 WebP。</small>
                </div>
                <label>景點介紹<textarea required maxLength="500" rows="3" value={newPlace.description} onChange={(event) => setNewPlace((current) => ({ ...current, description: event.target.value }))} placeholder="分享這個地方的特色……" /></label>
                {formError && <p className="add-form-error" role="alert">{formError}</p>}
                <div className="add-form-actions"><button type="button" onClick={() => { setShowAddPlace(false); setEditingPlaceId(null); setFormError('') }}>取消</button><button type="submit">{editingPlaceId ? <Check size={14} /> : <Plus size={14} />}{editingPlaceId ? '儲存修改' : '儲存並加入行程'}</button></div>
                <p className="add-form-hint">新增資料只會儲存在目前這台裝置的瀏覽器，不會自動分享給其他使用者。座標可從 Google 地圖地點資訊取得。</p>
              </form>}
            <div className="category-row" aria-label="景點分類">
              {categories.map((item) => <button key={item} className={category === item ? 'selected' : ''} onClick={() => setCategory(item)}>{item}</button>)}
              <button className={`filter-icon${favoritesOnly ? ' selected' : ''}`} aria-label="切換收藏篩選" onClick={() => setFavoritesOnly(!favoritesOnly)}><SlidersHorizontal size={15} /></button>
            </div>

            <div className="section-heading"><div><span className="section-kicker">DISCOVER</span><h2>{favoritesOnly ? '我的收藏' : '沿途好地方'} <span>{filteredPlaces.length}</span></h2></div><button className="sort-button" onClick={() => setRouteOrder((current) => [...current].reverse())} title="反轉路線順序"><ArrowDownUp size={15} /> 路線順序</button></div>

            <div className="place-list">
              {filteredPlaces.length ? filteredPlaces.map((place, index) => {
                const routeIndex = routeOrder.indexOf(place.id)
                return (
                  <article className={`place-card${selected?.id === place.id ? ' is-selected' : ''}`} key={place.id} onClick={() => { setSelected(place); setMobilePanel(false) }}>
                    <div className={`place-art${place.photoData ? ' has-photo' : ''}`} style={{ '--art-color': place.color }}>{place.photoData && <img className="place-photo" src={place.photoData} alt={`${place.name}照片`} />}<span className="art-index">{String(index + 1).padStart(2, '0')}</span><span className="art-symbol">{place.symbol}</span><span className="art-category">{place.category}</span><button className={`favorite-toggle${favorites.includes(place.id) ? ' is-favorite' : ''}`} aria-label={favorites.includes(place.id) ? `取消收藏${place.name}` : `收藏${place.name}`} onClick={(event) => { event.stopPropagation(); toggleFavorite(place.id) }}><Heart size={16} fill={favorites.includes(place.id) ? 'currentColor' : 'none'} /></button></div>
                    <div className="place-card-content"><div className="place-card-title"><h3>{place.name}</h3>{routeIndex >= 0 && <span className="route-number">路線 {String(routeIndex + 1).padStart(2, '0')}</span>}</div><p>{place.subtitle}</p><div className="place-card-meta"><span><Clock3 size={13} /> 約 {place.visit} 分鐘</span><span><MapPin size={13} /> {place.category}</span>{exploreMode === 'nearby' && userPosition && <span className="nearby-distance">{distanceKm(userPosition, place).toFixed(1)} km</span>}</div><button className="quick-route-add" onClick={(event) => { event.stopPropagation(); toggleRouteStop(place.id) }}>{routeOrder.includes(place.id) ? '已在行程 · 移除' : '＋ 加入行程'}</button></div>
                  </article>
                )
              }) : <div className="empty-state"><Search size={22} /><strong>找不到符合的景點</strong><span>試試其他關鍵字或分類。</span><button onClick={() => { setQuery(''); setCategory('全部'); setFavoritesOnly(false) }}>清除篩選</button></div>}
            </div>

            <section className="route-card">
              <div className="route-heading"><div className="route-icon"><Navigation size={17} /></div><div><span className="section-kicker">CURATED WALK</span><h2>赤崁散策路線</h2></div><button className={`route-switch${routeActive ? ' on' : ''}`} aria-label={routeActive ? '隱藏地圖路線' : '顯示地圖路線'} aria-pressed={routeActive} onClick={() => setRouteActive(!routeActive)}><span /></button></div>
              <div className="route-stats"><span><Footprints size={14} /> 約 {routeDistance.toFixed(1)} km</span><span><Clock3 size={14} /> 約 {formatDuration(totalMinutes)}</span></div>
              <div className="planner-controls">
                <label><span>出發時間</span><input type="time" value={startTime} onChange={(event) => setStartTime(event.target.value)} /></label>
                <label><span>步行速度</span><select value={walkingSpeed} onChange={(event) => setWalkingSpeed(event.target.value)}><option value="3.2">悠閒慢走</option><option value="4.2">一般步行</option><option value="5">稍快步行</option></select></label>
                <label><span>每站休息</span><select value={breakMinutes} onChange={(event) => setBreakMinutes(event.target.value)}><option value="0">不休息</option><option value="5">5 分鐘</option><option value="10">10 分鐘</option><option value="15">15 分鐘</option></select></label>
              </div>
              <div className="itinerary-heading"><div><span className="section-kicker">YOUR DAY, YOUR PACE</span><h3>預估行程時間表</h3></div><span>{itinerary.length} 個停留點</span></div>
              <div className="itinerary-list">
                {itinerary.map((item, index) => <div className="itinerary-item" key={item.id}>
                  <div className="itinerary-time"><strong>{item.arrival}</strong><span>{item.departure}</span></div>
                  <div className="itinerary-track"><i className={index === itinerary.length - 1 ? "last" : ""} /></div>
                  <div className="itinerary-place"><strong>{item.name}</strong><span>停留約 {item.visit} 分鐘{index > 0 ? ` · 步行約 ${item.legMinutes} 分鐘` : " · 起點"}</span></div>
                </div>)}
              </div>
              <div className="route-stops">{routePlaces.map((place, index) => <div className="route-stop" key={place.id}><span className="stop-marker">{String(index + 1).padStart(2, '0')}</span><span>{place.name}</span><div className="stop-controls"><button disabled={index === 0} title="往前移" aria-label={`將${place.name}往前移`} onClick={() => moveStop(place.id, -1)}><ArrowLeft size={13} /></button><button disabled={index === routePlaces.length - 1} title="往後移" aria-label={`將${place.name}往後移`} onClick={() => moveStop(place.id, 1)}><ArrowUpRight size={13} /></button></div></div>)}</div>
              <button className="directions-button" onClick={openDirections} disabled={routePlaces.length < 2}><Navigation size={15} /> 在 Google 地圖開啟步行導航 <ArrowUpRight size={14} /></button>
              <p className="route-disclaimer"><Info size={13} /> 路程以景點間直線距離推估道路距離；未計入排隊、用餐及店家等候時間，請依當日狀況調整。</p>
            </section>

            <footer className="panel-footer"><span>走慢一點，台南會告訴你更多。</span><Sparkles size={14} /></footer>
          </div>
        </section>

        <section className="map-panel" aria-label="赤崁景點地圖">
          <MapContainer center={center} zoom={16} scrollWheelZoom className="leaflet-map" zoomControl={false}>
            <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
            <MapFocus place={selected} userPosition={userPosition} />
            {userPosition && <Marker position={[userPosition.lat, userPosition.lng]} icon={L.divIcon({ className: 'user-location-pin', html: '<span></span>', iconSize: [20, 20], iconAnchor: [10, 10] })}><Popup>你目前的位置</Popup></Marker>}{allPlaces.map((place) => <Marker key={place.id} position={[place.lat, place.lng]} icon={pinIcon(place.color, place.symbol, selected?.id === place.id)} eventHandlers={{ click: () => setSelected(place) }}><Popup><strong>{place.name}</strong><br />{place.category}・約 {place.visit} 分鐘</Popup></Marker>)}
            {routeActive && routePlaces.length > 1 && <Polyline positions={routePlaces.map((place) => [place.lat, place.lng])} pathOptions={{ color: '#b56346', weight: 3, opacity: 0.85, dashArray: '5 8', lineCap: 'round' }} />}
          </MapContainer>
          <div className="map-overlay-top"><div className="map-location"><span className="location-pulse" /><div><strong>赤崁文化散策區</strong><small>TAINAN, TAIWAN</small></div></div><button className="map-layer-button" onClick={() => setRouteActive(!routeActive)}><Footprints size={15} /> {routeActive ? '路線顯示中' : '顯示路線'}</button></div>
          <div className="map-legend"><span><i className="legend-pin" /> 景點</span><span><i className="legend-route" /> 建議步行路線</span><span><Check size={14} /> 共 {allPlaces.length} 個停留點</span></div>
          {selected && <aside className="detail-card"><button className="detail-close" aria-label="關閉景點資訊" onClick={() => setSelected(null)}><X size={17} /></button><div className={`detail-card-art${selected.photoData ? ' has-photo' : ''}`} style={{ '--art-color': selected.color }}>{selected.photoData && <img src={selected.photoData} alt={`${selected.name}照片`} />}<span>{selected.symbol}</span><small>{selected.category}</small></div><div className="detail-content"><span className="section-kicker">A LITTLE HISTORY</span><h2>{selected.name}</h2><p className="detail-subtitle">{selected.subtitle}</p><p className="detail-description">{selected.description}</p><div className="detail-info-row"><Clock3 size={15} /><span>{selected.hours}</span></div><div className="detail-info-row"><MapPin size={15} /><span>{selected.address}</span></div><div className="detail-actions"><button onClick={() => toggleFavorite(selected.id)} className={favorites.includes(selected.id) ? 'saved' : ''}><Heart size={15} fill={favorites.includes(selected.id) ? 'currentColor' : 'none'} />{favorites.includes(selected.id) ? '已收藏' : '收藏景點'}</button><button className={routeOrder.includes(selected.id) ? 'saved' : ''} onClick={() => toggleRouteStop(selected.id)}>{routeOrder.includes(selected.id) ? '移出行程' : '加入行程'}</button><a href={`https://www.google.com/maps/search/?api=1&query=${selected.lat},${selected.lng}`} target="_blank" rel="noreferrer">前往此處 <ArrowUpRight size={14} /></a>{selected.isCustom && <button className="edit-custom-place" onClick={() => startEditPlace(selected)}>編輯景點</button>}{selected.isCustom && <button className="delete-custom-place" onClick={() => removeCustomPlace(selected.id)}>刪除此自訂景點</button>}{selected.sourceUrl && <a className="source-link" href={selected.sourceUrl} target="_blank" rel="noreferrer">資訊來源 <ArrowUpRight size={14} /></a>}</div></div></aside>}
          <button className="mobile-map-button" onClick={() => setMobilePanel(!mobilePanel)}>{mobilePanel ? <X size={17} /> : <MapPin size={17} />}{mobilePanel ? '關閉景點列表' : '探索景點列表'}</button>
          <div className="map-credit">Designed for curious walkers <span>·</span> 台南赤崁</div>
        </section>
      </main>
    </div>
  )
}

export default App
