import React, { useState, useMemo } from 'react';

// ── CATEGORIES ──────────────────────────────────────────────────────────────
const CATEGORIES = [
  {
    id: 'furniture',
    label: 'Furniture',
    icon: '🛋',
    color: '#c8a96e',
    fields: ['room', 'style'],
  },
  {
    id: 'clothes',
    label: 'Clothes',
    icon: '👗',
    color: '#e8a0bf',
    fields: ['gender', 'style'],
  },
  {
    id: 'accessories',
    label: 'Accessories',
    icon: '💍',
    color: '#a8d8ea',
    fields: ['type', 'style'],
  },
  {
    id: 'shoes',
    label: 'Shoes',
    icon: '👠',
    color: '#b8e0b0',
    fields: ['type', 'style'],
  },
  {
    id: 'hair',
    label: 'Hair',
    icon: '💇',
    color: '#ddb892',
    fields: ['length', 'style'],
  },
  {
    id: 'vehicles',
    label: 'Vehicles',
    icon: '🚗',
    color: '#adb5bd',
    fields: ['type', 'style'],
  },
  {
    id: 'decor',
    label: 'Decor & Plants',
    icon: '🌿',
    color: '#95d5b2',
    fields: ['room', 'style'],
  },
  {
    id: 'animations',
    label: 'Animations & AOs',
    icon: '🎭',
    color: '#c9b1ff',
    fields: ['type', 'style'],
  },
];

const CATEGORY_OPTIONS = {
  furniture: {
    room: [
      'Living Room',
      'Bedroom',
      'Dining Room',
      'Kitchen',
      'Office',
      'Bathroom',
      'Outdoor',
      'Other',
    ],
    style: [
      'Modern',
      'Victorian',
      'Coastal',
      'Cyberpunk',
      'Fantasy',
      'Minimalist',
      'Rustic',
      'Art Deco',
      'Industrial',
      'Other',
    ],
  },
  clothes: {
    gender: ['Female', 'Male', 'Unisex', 'Non-binary'],
    style: [
      'Casual',
      'Formal',
      'Fantasy',
      'Cyberpunk',
      'Vintage',
      'Streetwear',
      'Swimwear',
      'Lingerie',
      'Other',
    ],
  },
  accessories: {
    type: [
      'Necklace',
      'Earrings',
      'Ring',
      'Bracelet',
      'Belt',
      'Bag',
      'Hat',
      'Glasses',
      'Other',
    ],
    style: ['Modern', 'Vintage', 'Fantasy', 'Luxury', 'Casual', 'Other'],
  },
  shoes: {
    type: [
      'Heels',
      'Boots',
      'Sneakers',
      'Sandals',
      'Flats',
      'Platform',
      'Other',
    ],
    style: ['Casual', 'Formal', 'Fantasy', 'Streetwear', 'Other'],
  },
  hair: {
    length: ['Short', 'Medium', 'Long', 'Extra Long', 'Updo', 'Other'],
    style: ['Straight', 'Wavy', 'Curly', 'Braided', 'Textured', 'Other'],
  },
  vehicles: {
    type: [
      'Car',
      'Motorcycle',
      'Boat',
      'Plane',
      'Spaceship',
      'Fantasy',
      'Other',
    ],
    style: ['Modern', 'Vintage', 'Futuristic', 'Fantasy', 'Other'],
  },
  decor: {
    room: [
      'Living Room',
      'Bedroom',
      'Garden',
      'Office',
      'Kitchen',
      'Bathroom',
      'Outdoor',
      'Other',
    ],
    style: ['Modern', 'Rustic', 'Fantasy', 'Coastal', 'Minimalist', 'Other'],
  },
  animations: {
    type: ['AO', 'Dance', 'Pose', 'Couples', 'Sit', 'Stand', 'Other'],
    style: ['Realistic', 'Stylized', 'Fantasy', 'Casual', 'Formal', 'Other'],
  },
};

const PERMISSIONS = [
  'Copy',
  'Transfer',
  'Copy/Trans',
  'No Copy',
  'No Transfer',
];

// ── STORAGE ──────────────────────────────────────────────────────────────────
function loadItems(catId) {
  try {
    const s = localStorage.getItem('sl_inv_' + catId);
    return s ? JSON.parse(s) : [];
  } catch (e) {
    return [];
  }
}
function saveItems(catId, items) {
  try {
    localStorage.setItem('sl_inv_' + catId, JSON.stringify(items));
  } catch (e) {}
}
function loadNextId() {
  try {
    const s = localStorage.getItem('sl_inv_nextid');
    return s ? parseInt(s) : 1;
  } catch (e) {
    return 1;
  }
}
function saveNextId(id) {
  try {
    localStorage.setItem('sl_inv_nextid', String(id));
  } catch (e) {}
}

// ── ICONS ────────────────────────────────────────────────────────────────────
const PlusIcon = () => (
  <svg
    width="15"
    height="15"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
  >
    <path d="M12 5v14M5 12h14" />
  </svg>
);
const SearchIcon = () => (
  <svg
    width="15"
    height="15"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.35-4.35" />
  </svg>
);
const TrashIcon = () => (
  <svg
    width="13"
    height="13"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <polyline points="3,6 5,6 21,6" />
    <path d="M19,6v14a2,2 0 0 1-2,2H7a2,2 0 0 1-2-2V6m3,0V4a2,2 0 0 1 2-2h4a2,2 0 0 1 2,2v2" />
  </svg>
);
const EditIcon = () => (
  <svg
    width="13"
    height="13"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
  </svg>
);
const CloseIcon = () => (
  <svg
    width="17"
    height="17"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
  >
    <path d="M18 6 6 18M6 6l12 12" />
  </svg>
);
const BackIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="m15 18-6-6 6-6" />
  </svg>
);
const ImageIcon = () => (
  <svg
    width="28"
    height="28"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    opacity="0.25"
  >
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <circle cx="9" cy="9" r="2" />
    <path d="m21 15-5-5L5 21" />
  </svg>
);

const permColor = (p) => {
  if (p === 'Copy') return '#4ade80';
  if (p === 'Transfer') return '#60a5fa';
  if (p === 'Copy/Trans') return '#c8a96e';
  return '#f87171';
};
const inputStyle = {
  width: '100%',
  background: 'rgba(255,255,255,0.05)',
  border: '1px solid rgba(255,255,255,0.12)',
  borderRadius: '4px',
  padding: '9px 12px',
  color: '#e8dcc8',
  fontSize: '13px',
  fontFamily: 'inherit',
  outline: 'none',
  boxSizing: 'border-box',
};
const EMPTY_FORM = {
  name: '',
  brand: '',
  color: '',
  field1: '',
  field2: '',
  permissions: 'Copy',
  purchaseDate: '',
  price: '',
  landImpact: '',
  imageUrl: '',
  notes: '',
  tags: '',
};

// ── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [screen, setScreen] = useState('dashboard');
  const [activeCat, setActiveCat] = useState(null);
  const [allItems, setAllItems] = useState(() => {
    const obj = {};
    CATEGORIES.forEach((c) => {
      obj[c.id] = loadItems(c.id);
    });
    return obj;
  });
  const [nextId, setNextId] = useState(loadNextId);
  const [search, setSearch] = useState('');
  const [filterPerm, setFilterPerm] = useState('All');
  const [sortField, setSortField] = useState('name');
  const [sortDir, setSortDir] = useState('asc');
  const [viewMode, setViewMode] = useState('grid');
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [detailItem, setDetailItem] = useState(null);

  const cat = CATEGORIES.find((c) => c.id === activeCat);
  const items = activeCat ? allItems[activeCat] || [] : [];

  const updateItems = (catId, newItems) => {
    setAllItems((prev) => ({ ...prev, [catId]: newItems }));
    saveItems(catId, newItems);
  };

  const filtered = useMemo(() => {
    if (!activeCat) return [];
    let arr = items.filter((item) => {
      const q = search.toLowerCase();
      const matchSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        (item.brand || '').toLowerCase().includes(q) ||
        (item.notes || '').toLowerCase().includes(q) ||
        (item.color || '').toLowerCase().includes(q);
      const matchPerm = filterPerm === 'All' || item.permissions === filterPerm;
      return matchSearch && matchPerm;
    });
    arr.sort((a, b) => {
      let va = a[sortField] || '',
        vb = b[sortField] || '';
      if (typeof va === 'string') va = va.toLowerCase();
      if (typeof vb === 'string') vb = vb.toLowerCase();
      if (va < vb) return sortDir === 'asc' ? -1 : 1;
      if (va > vb) return sortDir === 'asc' ? 1 : -1;
      return 0;
    });
    return arr;
  }, [items, search, filterPerm, sortField, sortDir, activeCat]);

  const openCat = (catId) => {
    setActiveCat(catId);
    setScreen('category');
    setSearch('');
    setFilterPerm('All');
  };
  const openAdd = () => {
    const opts = CATEGORY_OPTIONS[activeCat] || {};
    const [, v1] = Object.entries(opts)[0] || ['', []];
    const [, v2] = Object.entries(opts)[1] || ['', []];
    setEditItem(null);
    setForm({ ...EMPTY_FORM, field1: v1[0] || '', field2: v2[0] || '' });
    setShowModal(true);
  };
  const openEdit = (item) => {
    setEditItem(item);
    setForm({ ...item, tags: (item.tags || []).join(', ') });
    setShowModal(true);
  };
  const handleSave = () => {
    const parsed = {
      ...form,
      price: Number(form.price) || 0,
      landImpact: Number(form.landImpact) || 0,
      tags: form.tags
        ? form.tags
            .split(',')
            .map((t) => t.trim())
            .filter(Boolean)
        : [],
    };
    if (editItem) {
      const updated = items.map((i) =>
        i.id === editItem.id ? { ...parsed, id: editItem.id } : i
      );
      updateItems(activeCat, updated);
    } else {
      const newItems = [...items, { ...parsed, id: nextId }];
      const newId = nextId + 1;
      updateItems(activeCat, newItems);
      setNextId(newId);
      saveNextId(newId);
    }
    setShowModal(false);
  };
  const handleDelete = (id) => {
    updateItems(
      activeCat,
      items.filter((i) => i.id !== id)
    );
  };
  const handleSort = (f) => {
    if (sortField === f) setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    else {
      setSortField(f);
      setSortDir('asc');
    }
  };

  const totalAllItems = CATEGORIES.reduce(
    (s, c) => s + (allItems[c.id] || []).length,
    0
  );
  const totalAllValue = CATEGORIES.reduce(
    (s, c) =>
      s +
      (allItems[c.id] || []).reduce((ss, i) => ss + (Number(i.price) || 0), 0),
    0
  );

  const bgBase = {
    minHeight: '100vh',
    background: 'linear-gradient(135deg,#0a0812 0%,#12091a 40%,#0d0f1a 100%)',
    fontFamily: "'Georgia','Times New Roman',serif",
    color: '#e8dcc8',
    padding: '0 24px 60px',
    boxSizing: 'border-box',
  };

  // ── DASHBOARD ──────────────────────────────────────────────────────────────
  if (screen === 'dashboard')
    return (
      <div style={bgBase}>
        <div
          style={{
            position: 'fixed',
            inset: 0,
            pointerEvents: 'none',
            zIndex: 0,
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: '-20%',
              left: '-10%',
              width: '60%',
              height: '60%',
              background:
                'radial-gradient(ellipse,rgba(120,60,200,0.12) 0%,transparent 70%)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              bottom: '-10%',
              right: '-10%',
              width: '50%',
              height: '50%',
              background:
                'radial-gradient(ellipse,rgba(200,140,60,0.08) 0%,transparent 70%)',
            }}
          />
        </div>
        <div
          style={{
            position: 'relative',
            zIndex: 1,
            maxWidth: '1200px',
            margin: '0 auto',
          }}
        >
          <div
            style={{
              padding: '48px 0 40px',
              borderBottom: '1px solid rgba(200,169,110,0.2)',
              marginBottom: '40px',
            }}
          >
            <div
              style={{
                fontSize: '11px',
                letterSpacing: '4px',
                color: '#c8a96e',
                textTransform: 'uppercase',
                marginBottom: '8px',
                opacity: 0.8,
              }}
            >
              Second Life
            </div>
            <h1
              style={{
                fontSize: 'clamp(28px,4vw,52px)',
                fontWeight: 'normal',
                margin: '0 0 8px',
                color: '#f0e6d0',
                letterSpacing: '-0.5px',
              }}
            >
              My{' '}
              <span style={{ color: '#c8a96e', fontStyle: 'italic' }}>
                Inventory
              </span>
            </h1>
            <div
              style={{
                fontSize: '13px',
                color: 'rgba(232,220,200,0.45)',
                letterSpacing: '1px',
              }}
            >
              {totalAllItems} items across {CATEGORIES.length} categories · L$
              {totalAllValue.toLocaleString()} total value
            </div>
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill,minmax(240px,1fr))',
              gap: '16px',
            }}
          >
            {CATEGORIES.map((c) => {
              const count = (allItems[c.id] || []).length;
              const value = (allItems[c.id] || []).reduce(
                (s, i) => s + (Number(i.price) || 0),
                0
              );
              return (
                <div
                  key={c.id}
                  onClick={() => openCat(c.id)}
                  style={{
                    background:
                      'linear-gradient(145deg,rgba(255,255,255,0.06) 0%,rgba(255,255,255,0.02) 100%)',
                    border: `1px solid ${c.color}22`,
                    borderRadius: '12px',
                    padding: '28px 24px',
                    cursor: 'pointer',
                    transition: 'all 0.25s',
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-4px)';
                    e.currentTarget.style.borderColor = c.color + '66';
                    e.currentTarget.style.boxShadow = `0 16px 40px rgba(0,0,0,0.4),0 0 20px ${c.color}15`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'none';
                    e.currentTarget.style.borderColor = c.color + '22';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  <div
                    style={{
                      position: 'absolute',
                      top: '-10px',
                      right: '-10px',
                      fontSize: '64px',
                      opacity: 0.07,
                      pointerEvents: 'none',
                    }}
                  >
                    {c.icon}
                  </div>
                  <div style={{ fontSize: '32px', marginBottom: '14px' }}>
                    {c.icon}
                  </div>
                  <div
                    style={{
                      fontSize: '16px',
                      color: '#f0e6d0',
                      marginBottom: '6px',
                    }}
                  >
                    {c.label}
                  </div>
                  <div
                    style={{
                      fontSize: '12px',
                      color: c.color,
                      marginBottom: '4px',
                      letterSpacing: '1px',
                    }}
                  >
                    {count} {count === 1 ? 'item' : 'items'}
                  </div>
                  <div
                    style={{
                      fontSize: '11px',
                      color: 'rgba(232,220,200,0.35)',
                    }}
                  >
                    L${value.toLocaleString()}
                  </div>
                  <div
                    style={{
                      position: 'absolute',
                      bottom: '0',
                      left: '0',
                      right: '0',
                      height: '2px',
                      background: `linear-gradient(90deg,transparent,${c.color}44,transparent)`,
                    }}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );

  // ── CATEGORY VIEW ──────────────────────────────────────────────────────────
  const catOpts = CATEGORY_OPTIONS[activeCat] || {};
  const entries = Object.entries(catOpts);
  const [f1key, f1opts] = entries[0] || ['type', []];
  const [f2key, f2opts] = entries[1] || ['style', []];
  const f1label = f1key.charAt(0).toUpperCase() + f1key.slice(1);
  const f2label = f2key.charAt(0).toUpperCase() + f2key.slice(1);
  const totalValue = filtered.reduce((s, i) => s + (Number(i.price) || 0), 0);
  const totalLI = filtered.reduce((s, i) => s + (Number(i.landImpact) || 0), 0);

  return (
    <div style={bgBase}>
      <div
        style={{
          position: 'fixed',
          inset: 0,
          pointerEvents: 'none',
          zIndex: 0,
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: '-20%',
            left: '-10%',
            width: '60%',
            height: '60%',
            background: `radial-gradient(ellipse,${cat.color}18 0%,transparent 70%)`,
          }}
        />
      </div>
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          maxWidth: '1400px',
          margin: '0 auto',
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: '36px 0 28px',
            borderBottom: `1px solid ${cat.color}33`,
            marginBottom: '24px',
          }}
        >
          <button
            onClick={() => setScreen('dashboard')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              background: 'none',
              border: 'none',
              color: 'rgba(232,220,200,0.4)',
              cursor: 'pointer',
              fontSize: '11px',
              letterSpacing: '2px',
              textTransform: 'uppercase',
              fontFamily: 'inherit',
              padding: '0 0 16px',
              transition: 'color 0.2s',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = cat.color)}
            onMouseLeave={(e) =>
              (e.currentTarget.style.color = 'rgba(232,220,200,0.4)')
            }
          >
            <BackIcon /> All Categories
          </button>
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '16px',
            }}
          >
            <div>
              <div
                style={{
                  fontSize: '11px',
                  letterSpacing: '4px',
                  color: cat.color,
                  textTransform: 'uppercase',
                  marginBottom: '6px',
                  opacity: 0.8,
                }}
              >
                Second Life · {cat.icon}
              </div>
              <h1
                style={{
                  fontSize: 'clamp(24px,3.5vw,44px)',
                  fontWeight: 'normal',
                  margin: '0 0 6px',
                  color: '#f0e6d0',
                }}
              >
                {cat.label}{' '}
                <span style={{ color: cat.color, fontStyle: 'italic' }}>
                  Registry
                </span>
              </h1>
              <div
                style={{
                  fontSize: '13px',
                  color: 'rgba(232,220,200,0.4)',
                  letterSpacing: '1px',
                }}
              >
                {filtered.length} items
                {activeCat === 'furniture' ? ` · ${totalLI} LI` : ''} · L$
                {totalValue.toLocaleString()}
              </div>
            </div>
            <button
              onClick={openAdd}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                background: `linear-gradient(135deg,${cat.color},${cat.color}aa)`,
                color: '#1a0f05',
                border: 'none',
                borderRadius: '4px',
                padding: '11px 22px',
                fontSize: '12px',
                letterSpacing: '1.5px',
                textTransform: 'uppercase',
                fontWeight: 'bold',
                cursor: 'pointer',
                fontFamily: 'inherit',
                boxShadow: `0 4px 20px ${cat.color}40`,
              }}
            >
              <PlusIcon /> Add Item
            </button>
          </div>
        </div>

        {/* Filters */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '10px',
            alignItems: 'center',
            marginBottom: '24px',
          }}
        >
          <div
            style={{
              position: 'relative',
              flexGrow: 1,
              minWidth: '180px',
              maxWidth: '280px',
            }}
          >
            <span
              style={{
                position: 'absolute',
                left: '11px',
                top: '50%',
                transform: 'translateY(-50%)',
                opacity: 0.35,
              }}
            >
              <SearchIcon />
            </span>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search…"
              style={{ ...inputStyle, paddingLeft: '34px' }}
            />
          </div>
          <select
            value={filterPerm}
            onChange={(e) => setFilterPerm(e.target.value)}
            style={{ ...inputStyle, width: 'auto', cursor: 'pointer' }}
          >
            <option value="All" style={{ background: '#1a1025' }}>
              All Permissions
            </option>
            {PERMISSIONS.map((p) => (
              <option key={p} value={p} style={{ background: '#1a1025' }}>
                {p}
              </option>
            ))}
          </select>
          <div
            style={{
              marginLeft: 'auto',
              display: 'flex',
              gap: '4px',
              background: 'rgba(255,255,255,0.05)',
              borderRadius: '4px',
              padding: '3px',
            }}
          >
            {[
              ['grid', '⊞'],
              ['list', '≡'],
            ].map(([mode, icon]) => (
              <button
                key={mode}
                onClick={() => setViewMode(mode)}
                style={{
                  background:
                    viewMode === mode ? `${cat.color}33` : 'transparent',
                  border: 'none',
                  color:
                    viewMode === mode ? cat.color : 'rgba(232,220,200,0.35)',
                  padding: '5px 11px',
                  borderRadius: '3px',
                  cursor: 'pointer',
                  fontSize: '15px',
                }}
              >
                {icon}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        {viewMode === 'grid' && (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill,minmax(240px,1fr))',
              gap: '14px',
            }}
          >
            {filtered.map((item) => (
              <div
                key={item.id}
                onClick={() => setDetailItem(item)}
                style={{
                  background:
                    'linear-gradient(145deg,rgba(255,255,255,0.06) 0%,rgba(255,255,255,0.02) 100%)',
                  border: `1px solid ${cat.color}22`,
                  borderRadius: '8px',
                  overflow: 'hidden',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-3px)';
                  e.currentTarget.style.borderColor = cat.color + '55';
                  e.currentTarget.style.boxShadow =
                    '0 10px 30px rgba(0,0,0,0.35)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'none';
                  e.currentTarget.style.borderColor = cat.color + '22';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <div
                  style={{
                    height: '140px',
                    background: 'rgba(0,0,0,0.3)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                >
                  {item.imageUrl ? (
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                      }}
                      onError={(e) => (e.target.style.display = 'none')}
                    />
                  ) : (
                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '6px',
                      }}
                    >
                      <ImageIcon />
                      <span
                        style={{
                          fontSize: '10px',
                          letterSpacing: '2px',
                          textTransform: 'uppercase',
                          opacity: 0.25,
                        }}
                      >
                        No Image
                      </span>
                    </div>
                  )}
                  <div
                    style={{
                      position: 'absolute',
                      top: '8px',
                      right: '8px',
                      background: 'rgba(0,0,0,0.7)',
                      borderRadius: '3px',
                      padding: '2px 7px',
                      fontSize: '10px',
                      color: permColor(item.permissions),
                      fontFamily: 'monospace',
                    }}
                  >
                    {item.permissions}
                  </div>
                </div>
                <div style={{ padding: '14px' }}>
                  <div
                    style={{
                      fontSize: '10px',
                      color: cat.color,
                      letterSpacing: '2px',
                      textTransform: 'uppercase',
                      marginBottom: '3px',
                      opacity: 0.8,
                    }}
                  >
                    {item.brand}
                  </div>
                  <div
                    style={{
                      fontSize: '14px',
                      marginBottom: '8px',
                      color: '#f0e6d0',
                      lineHeight: 1.3,
                    }}
                  >
                    {item.name}
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      gap: '6px',
                      flexWrap: 'wrap',
                      marginBottom: '8px',
                    }}
                  >
                    {item.field1 && (
                      <span
                        style={{
                          fontSize: '10px',
                          background: `${cat.color}18`,
                          border: `1px solid ${cat.color}33`,
                          borderRadius: '3px',
                          padding: '2px 7px',
                          color: 'rgba(232,220,200,0.65)',
                        }}
                      >
                        {item.field1}
                      </span>
                    )}
                    {item.field2 && (
                      <span
                        style={{
                          fontSize: '10px',
                          background: 'rgba(120,60,200,0.1)',
                          border: '1px solid rgba(120,60,200,0.22)',
                          borderRadius: '3px',
                          padding: '2px 7px',
                          color: 'rgba(180,140,230,0.75)',
                        }}
                      >
                        {item.field2}
                      </span>
                    )}
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontSize: '11px',
                      color: 'rgba(232,220,200,0.4)',
                    }}
                  >
                    {activeCat === 'furniture' && (
                      <span>{item.landImpact || 0} LI</span>
                    )}
                    <span style={{ color: cat.color, marginLeft: 'auto' }}>
                      L${(item.price || 0).toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
            ))}
            {filtered.length === 0 && (
              <div
                style={{
                  gridColumn: '1/-1',
                  textAlign: 'center',
                  padding: '70px 20px',
                  opacity: 0.35,
                }}
              >
                <div style={{ fontSize: '36px', marginBottom: '12px' }}>
                  {cat.icon}
                </div>
                <div
                  style={{
                    fontSize: '13px',
                    letterSpacing: '2px',
                    textTransform: 'uppercase',
                  }}
                >
                  No items yet — add your first!
                </div>
              </div>
            )}
          </div>
        )}

        {/* List */}
        {viewMode === 'list' && (
          <div
            style={{
              border: `1px solid ${cat.color}22`,
              borderRadius: '8px',
              overflow: 'hidden',
            }}
          >
            <table
              style={{
                width: '100%',
                borderCollapse: 'collapse',
                fontSize: '13px',
              }}
            >
              <thead>
                <tr
                  style={{
                    background: `${cat.color}12`,
                    borderBottom: `1px solid ${cat.color}28`,
                  }}
                >
                  {[
                    ['name', 'Name'],
                    ['brand', 'Brand'],
                    ['field1', f1label],
                    ['field2', f2label],
                    ['color', 'Color'],
                    ['price', 'Price (L$)'],
                    ['permissions', 'Perms'],
                  ].map(([f, label]) => (
                    <th
                      key={f}
                      onClick={() => handleSort(f)}
                      style={{
                        padding: '11px 14px',
                        textAlign: 'left',
                        cursor: 'pointer',
                        letterSpacing: '1.5px',
                        textTransform: 'uppercase',
                        fontSize: '10px',
                        color: `${cat.color}bb`,
                        fontWeight: 'normal',
                        whiteSpace: 'nowrap',
                        userSelect: 'none',
                      }}
                    >
                      {label}{' '}
                      {sortField === f ? (sortDir === 'asc' ? '↑' : '↓') : ''}
                    </th>
                  ))}
                  <th style={{ padding: '11px 14px', width: '70px' }}></th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((item, idx) => (
                  <tr
                    key={item.id}
                    onClick={() => setDetailItem(item)}
                    style={{
                      borderBottom: `1px solid ${cat.color}15`,
                      cursor: 'pointer',
                      background:
                        idx % 2 === 0
                          ? 'transparent'
                          : 'rgba(255,255,255,0.015)',
                      transition: 'background 0.15s',
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.background = `${cat.color}10`)
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.background =
                        idx % 2 === 0
                          ? 'transparent'
                          : 'rgba(255,255,255,0.015)')
                    }
                  >
                    <td style={{ padding: '11px 14px', color: '#f0e6d0' }}>
                      {item.name}
                    </td>
                    <td
                      style={{
                        padding: '11px 14px',
                        color: cat.color,
                        fontSize: '12px',
                      }}
                    >
                      {item.brand}
                    </td>
                    <td
                      style={{
                        padding: '11px 14px',
                        opacity: 0.65,
                        fontSize: '12px',
                      }}
                    >
                      {item.field1}
                    </td>
                    <td
                      style={{
                        padding: '11px 14px',
                        opacity: 0.65,
                        fontSize: '12px',
                      }}
                    >
                      {item.field2}
                    </td>
                    <td
                      style={{
                        padding: '11px 14px',
                        opacity: 0.55,
                        fontSize: '12px',
                      }}
                    >
                      {item.color}
                    </td>
                    <td
                      style={{
                        padding: '11px 14px',
                        color: cat.color,
                        fontFamily: 'monospace',
                      }}
                    >
                      {(item.price || 0).toLocaleString()}
                    </td>
                    <td style={{ padding: '11px 14px' }}>
                      <span
                        style={{
                          fontSize: '11px',
                          color: permColor(item.permissions),
                          fontFamily: 'monospace',
                        }}
                      >
                        {item.permissions}
                      </span>
                    </td>
                    <td
                      style={{ padding: '11px 14px' }}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div style={{ display: 'flex', gap: '6px' }}>
                        <button
                          onClick={() => openEdit(item)}
                          style={{
                            background: 'none',
                            border: `1px solid ${cat.color}44`,
                            borderRadius: '3px',
                            color: cat.color,
                            padding: '3px 7px',
                            cursor: 'pointer',
                          }}
                        >
                          <EditIcon />
                        </button>
                        <button
                          onClick={() => handleDelete(item.id)}
                          style={{
                            background: 'none',
                            border: '1px solid rgba(248,113,113,0.3)',
                            borderRadius: '3px',
                            color: '#f87171',
                            padding: '3px 7px',
                            cursor: 'pointer',
                          }}
                        >
                          <TrashIcon />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filtered.length === 0 && (
              <div
                style={{
                  textAlign: 'center',
                  padding: '50px',
                  opacity: 0.35,
                  fontSize: '13px',
                  letterSpacing: '2px',
                  textTransform: 'uppercase',
                }}
              >
                No items found
              </div>
            )}
          </div>
        )}
      </div>

      {/* Detail Modal */}
      {detailItem && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.85)',
            zIndex: 100,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
            backdropFilter: 'blur(8px)',
          }}
          onClick={() => setDetailItem(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: 'linear-gradient(145deg,#1a1025 0%,#12091a 100%)',
              border: `1px solid ${cat.color}44`,
              borderRadius: '12px',
              width: '100%',
              maxWidth: '520px',
              maxHeight: '90vh',
              overflow: 'auto',
            }}
          >
            <div
              style={{
                height: '190px',
                background: 'rgba(0,0,0,0.4)',
                borderRadius: '12px 12px 0 0',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {detailItem.imageUrl ? (
                <img
                  src={detailItem.imageUrl}
                  alt={detailItem.name}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              ) : (
                <div
                  style={{
                    opacity: 0.2,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '10px',
                  }}
                >
                  <ImageIcon />
                  <span
                    style={{
                      fontSize: '11px',
                      letterSpacing: '3px',
                      textTransform: 'uppercase',
                    }}
                  >
                    No Image
                  </span>
                </div>
              )}
              <button
                onClick={() => setDetailItem(null)}
                style={{
                  position: 'absolute',
                  top: '10px',
                  right: '10px',
                  background: 'rgba(0,0,0,0.6)',
                  border: '1px solid rgba(255,255,255,0.12)',
                  borderRadius: '50%',
                  width: '30px',
                  height: '30px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  color: '#e8dcc8',
                }}
              >
                <CloseIcon />
              </button>
            </div>
            <div style={{ padding: '24px' }}>
              <div
                style={{
                  fontSize: '10px',
                  color: cat.color,
                  letterSpacing: '3px',
                  textTransform: 'uppercase',
                  marginBottom: '5px',
                }}
              >
                {detailItem.brand}
              </div>
              <h2
                style={{
                  margin: '0 0 18px',
                  fontSize: '22px',
                  fontWeight: 'normal',
                  color: '#f0e6d0',
                }}
              >
                {detailItem.name}
              </h2>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '8px',
                  marginBottom: '14px',
                }}
              >
                {[
                  [f1label, detailItem.field1],
                  [f2label, detailItem.field2],
                  ['Color', detailItem.color],
                  ['Price', `L$${(detailItem.price || 0).toLocaleString()}`],
                  ['Permissions', detailItem.permissions],
                  ['Purchase Date', detailItem.purchaseDate || '—'],
                  ...(activeCat === 'furniture'
                    ? [['Land Impact', `${detailItem.landImpact || 0} LI`]]
                    : []),
                ]
                  .filter(([, v]) => v)
                  .map(([label, val]) => (
                    <div
                      key={label}
                      style={{
                        background: 'rgba(255,255,255,0.04)',
                        borderRadius: '5px',
                        padding: '10px',
                      }}
                    >
                      <div
                        style={{
                          fontSize: '9px',
                          color: `${cat.color}99`,
                          letterSpacing: '2px',
                          textTransform: 'uppercase',
                          marginBottom: '3px',
                        }}
                      >
                        {label}
                      </div>
                      <div style={{ fontSize: '13px', color: '#e8dcc8' }}>
                        {val}
                      </div>
                    </div>
                  ))}
              </div>
              {detailItem.notes && (
                <div
                  style={{
                    background: 'rgba(255,255,255,0.04)',
                    borderRadius: '5px',
                    padding: '12px',
                    marginBottom: '12px',
                  }}
                >
                  <div
                    style={{
                      fontSize: '9px',
                      color: `${cat.color}99`,
                      letterSpacing: '2px',
                      textTransform: 'uppercase',
                      marginBottom: '5px',
                    }}
                  >
                    Notes
                  </div>
                  <p
                    style={{
                      margin: 0,
                      fontSize: '13px',
                      lineHeight: 1.6,
                      color: 'rgba(232,220,200,0.75)',
                    }}
                  >
                    {detailItem.notes}
                  </p>
                </div>
              )}
              {detailItem.tags?.length > 0 && (
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '5px',
                    marginBottom: '14px',
                  }}
                >
                  {detailItem.tags.map((tag) => (
                    <span
                      key={tag}
                      style={{
                        fontSize: '10px',
                        background: 'rgba(120,60,200,0.15)',
                        border: '1px solid rgba(120,60,200,0.28)',
                        borderRadius: '20px',
                        padding: '2px 10px',
                        color: 'rgba(180,140,230,0.8)',
                      }}
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  onClick={() => {
                    openEdit(detailItem);
                    setDetailItem(null);
                  }}
                  style={{
                    flex: 1,
                    background: `${cat.color}22`,
                    border: `1px solid ${cat.color}55`,
                    borderRadius: '4px',
                    padding: '10px',
                    color: cat.color,
                    cursor: 'pointer',
                    fontSize: '11px',
                    letterSpacing: '2px',
                    textTransform: 'uppercase',
                    fontFamily: 'inherit',
                  }}
                >
                  Edit
                </button>
                <button
                  onClick={() => {
                    handleDelete(detailItem.id);
                    setDetailItem(null);
                  }}
                  style={{
                    flex: 1,
                    background: 'rgba(248,113,113,0.1)',
                    border: '1px solid rgba(248,113,113,0.28)',
                    borderRadius: '4px',
                    padding: '10px',
                    color: '#f87171',
                    cursor: 'pointer',
                    fontSize: '11px',
                    letterSpacing: '2px',
                    textTransform: 'uppercase',
                    fontFamily: 'inherit',
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add/Edit Modal */}
      {showModal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.88)',
            zIndex: 200,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
            backdropFilter: 'blur(8px)',
          }}
        >
          <div
            style={{
              background: 'linear-gradient(145deg,#1a1025 0%,#0f0918 100%)',
              border: `1px solid ${cat.color}44`,
              borderRadius: '12px',
              width: '100%',
              maxWidth: '520px',
              maxHeight: '92vh',
              overflow: 'auto',
            }}
          >
            <div
              style={{
                padding: '22px 26px',
                borderBottom: `1px solid ${cat.color}22`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <h3
                style={{
                  margin: 0,
                  fontSize: '16px',
                  fontWeight: 'normal',
                  color: '#f0e6d0',
                }}
              >
                {editItem ? 'Edit' : 'Add'} {cat.label} {cat.icon}
              </h3>
              <button
                onClick={() => setShowModal(false)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'rgba(232,220,200,0.45)',
                  cursor: 'pointer',
                }}
              >
                <CloseIcon />
              </button>
            </div>
            <div style={{ padding: '22px 26px', display: 'grid', gap: '13px' }}>
              {[
                ['name', 'Item Name', 'text', 'e.g. Silk Evening Gown'],
                ['brand', 'Brand / Creator', 'text', 'e.g. Blueberry'],
                ['color', 'Color / Material', 'text', 'e.g. Midnight Blue'],
                ['imageUrl', 'Image URL', 'url', 'Paste image URL…'],
                ['purchaseDate', 'Purchase Date', 'date', ''],
              ].map(([key, label, type, ph]) => (
                <div key={key}>
                  <label
                    style={{
                      display: 'block',
                      fontSize: '9px',
                      color: `${cat.color}99`,
                      letterSpacing: '2px',
                      textTransform: 'uppercase',
                      marginBottom: '5px',
                    }}
                  >
                    {label}
                  </label>
                  <input
                    type={type}
                    value={form[key] || ''}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, [key]: e.target.value }))
                    }
                    placeholder={ph}
                    style={inputStyle}
                  />
                </div>
              ))}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '13px',
                }}
              >
                <div>
                  <label
                    style={{
                      display: 'block',
                      fontSize: '9px',
                      color: `${cat.color}99`,
                      letterSpacing: '2px',
                      textTransform: 'uppercase',
                      marginBottom: '5px',
                    }}
                  >
                    {f1label}
                  </label>
                  <select
                    value={form.field1 || ''}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, field1: e.target.value }))
                    }
                    style={{ ...inputStyle, cursor: 'pointer' }}
                  >
                    {f1opts.map((o) => (
                      <option
                        key={o}
                        value={o}
                        style={{ background: '#1a1025' }}
                      >
                        {o}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label
                    style={{
                      display: 'block',
                      fontSize: '9px',
                      color: `${cat.color}99`,
                      letterSpacing: '2px',
                      textTransform: 'uppercase',
                      marginBottom: '5px',
                    }}
                  >
                    {f2label}
                  </label>
                  <select
                    value={form.field2 || ''}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, field2: e.target.value }))
                    }
                    style={{ ...inputStyle, cursor: 'pointer' }}
                  >
                    {f2opts.map((o) => (
                      <option
                        key={o}
                        value={o}
                        style={{ background: '#1a1025' }}
                      >
                        {o}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label
                    style={{
                      display: 'block',
                      fontSize: '9px',
                      color: `${cat.color}99`,
                      letterSpacing: '2px',
                      textTransform: 'uppercase',
                      marginBottom: '5px',
                    }}
                  >
                    Permissions
                  </label>
                  <select
                    value={form.permissions || 'Copy'}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, permissions: e.target.value }))
                    }
                    style={{ ...inputStyle, cursor: 'pointer' }}
                  >
                    {PERMISSIONS.map((p) => (
                      <option
                        key={p}
                        value={p}
                        style={{ background: '#1a1025' }}
                      >
                        {p}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label
                    style={{
                      display: 'block',
                      fontSize: '9px',
                      color: `${cat.color}99`,
                      letterSpacing: '2px',
                      textTransform: 'uppercase',
                      marginBottom: '5px',
                    }}
                  >
                    Price (L$)
                  </label>
                  <input
                    type="number"
                    value={form.price || ''}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, price: e.target.value }))
                    }
                    min="0"
                    style={inputStyle}
                  />
                </div>
                {activeCat === 'furniture' && (
                  <div>
                    <label
                      style={{
                        display: 'block',
                        fontSize: '9px',
                        color: `${cat.color}99`,
                        letterSpacing: '2px',
                        textTransform: 'uppercase',
                        marginBottom: '5px',
                      }}
                    >
                      Land Impact
                    </label>
                    <input
                      type="number"
                      value={form.landImpact || ''}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, landImpact: e.target.value }))
                      }
                      min="0"
                      style={inputStyle}
                    />
                  </div>
                )}
              </div>
              <div>
                <label
                  style={{
                    display: 'block',
                    fontSize: '9px',
                    color: `${cat.color}99`,
                    letterSpacing: '2px',
                    textTransform: 'uppercase',
                    marginBottom: '5px',
                  }}
                >
                  Tags (comma-separated)
                </label>
                <input
                  value={form.tags || ''}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, tags: e.target.value }))
                  }
                  placeholder="e.g. formal, mesh, fitted"
                  style={inputStyle}
                />
              </div>
              <div>
                <label
                  style={{
                    display: 'block',
                    fontSize: '9px',
                    color: `${cat.color}99`,
                    letterSpacing: '2px',
                    textTransform: 'uppercase',
                    marginBottom: '5px',
                  }}
                >
                  Notes
                </label>
                <textarea
                  value={form.notes || ''}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, notes: e.target.value }))
                  }
                  rows={3}
                  placeholder="HUD colors, sizes included, where you wear it…"
                  style={{ ...inputStyle, resize: 'vertical' }}
                />
              </div>
              <div style={{ display: 'flex', gap: '10px', paddingTop: '4px' }}>
                <button
                  onClick={() => setShowModal(false)}
                  style={{
                    flex: 1,
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    borderRadius: '4px',
                    padding: '10px',
                    color: 'rgba(232,220,200,0.5)',
                    cursor: 'pointer',
                    fontSize: '11px',
                    letterSpacing: '2px',
                    textTransform: 'uppercase',
                    fontFamily: 'inherit',
                  }}
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  disabled={!form.name}
                  style={{
                    flex: 2,
                    background: `linear-gradient(135deg,${cat.color},${cat.color}bb)`,
                    border: 'none',
                    borderRadius: '4px',
                    padding: '10px',
                    color: '#1a0f05',
                    cursor: form.name ? 'pointer' : 'not-allowed',
                    fontSize: '11px',
                    letterSpacing: '2px',
                    textTransform: 'uppercase',
                    fontFamily: 'inherit',
                    fontWeight: 'bold',
                    opacity: form.name ? 1 : 0.5,
                  }}
                >
                  {editItem ? 'Save Changes' : 'Add to Registry'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
