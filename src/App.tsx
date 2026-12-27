import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  BookOpen,
  Lock,
  Unlock,
  Search,
  Upload,
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
  Edit3,
  Share2,
  Check,
  X,
  Eye,
  ShieldAlert,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  SlidersHorizontal,
  Image as ImageIcon,
  Sun,
  Moon,
  Maximize2,
  Minimize2,
  RotateCcw,
  AlertTriangle,
  Layers
} from 'lucide-react';

/**
 * Helper to generate crisp inline SVG data URLs for sample manhwa panels
 * so the app has rich, runnable visual chapters with zero external asset failures.
 */
function createSamplePanelSvg(title, subtitle, accentHex, bgHex, panelNumber) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="800" height="1220" viewBox="0 0 800 1220">
      <defs>
        <linearGradient id="bgGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="${bgHex}"/>
          <stop offset="100%" stop-color="#090b10"/>
        </linearGradient>
        <radialGradient id="glow" cx="50%" cy="38%" r="48%">
          <stop offset="0%" stop-color="${accentHex}" stop-opacity="0.45"/>
          <stop offset="100%" stop-color="${accentHex}" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="800" height="1220" fill="url(#bgGrad)"/>
      <rect width="800" height="1220" fill="url(#glow)"/>
      <g stroke="${accentHex}" stroke-opacity="0.22" stroke-width="2" fill="none">
        <rect x="38" y="38" width="724" height="1144" rx="22"/>
        <line x1="38" y1="120" x2="762" y2="120"/>
      </g>
      <text x="72" y="92" fill="${accentHex}" font-family="sans-serif" font-size="24" font-weight="700" letter-spacing="4">PANEL ${String(panelNumber).padStart(2, '0')}</text>
      <text x="728" y="92" text-anchor="end" fill="#cbd5e1" font-family="sans-serif" font-size="20" opacity="0.75">WEBTOON PREVIEW</text>
      <circle cx="400" cy="490" r="190" fill="${accentHex}" fill-opacity="0.14" stroke="${accentHex}" stroke-opacity="0.55" stroke-width="3"/>
      <polygon points="400,335 445,455 570,465 472,542 504,665 400,595 296,665 328,542 230,465 355,455" fill="${accentHex}" fill-opacity="0.32" stroke="#ffffff" stroke-opacity="0.5" stroke-width="2"/>
      <rect x="92" y="790" width="616" height="240" rx="20" fill="#0f172a" fill-opacity="0.82" stroke="${accentHex}" stroke-opacity="0.4" stroke-width="2"/>
      <text x="128" y="852" fill="#f8fafc" font-family="sans-serif" font-size="38" font-weight="800">${escapeXml(title)}</text>
      <text x="128" y="908" fill="#cbd5e1" font-family="sans-serif" font-size="25">${escapeXml(subtitle)}</text>
      <text x="128" y="985" fill="${accentHex}" font-family="sans-serif" font-size="20" font-weight="600">Swipe / Scroll to continue reading...</text>
    </svg>
  `.trim();
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

const DEFAULT_PIN = '1234';

const INITIAL_SERIES = [
  {
    id: 'series-neon-ronin',
    title: 'Neon Ronin of Manila',
    synopsis:
      'In a rain-drenched cyber-district above Pasig, a retired courier awakens a spirit blade to protect street artists from memory brokers.',
    tags: ['Action', 'Sci-Fi', 'Cyberpunk'],
    status: 'Ongoing',
    rating: 'Teen',
    coverColor: '#38bdf8',
    chapters: [
      {
        id: 'ch-nr-1',
        number: 1,
        title: 'Ep. 1 — Rain Over Escolta',
        panels: [
                 {
            id: 'p-nr-1',
            name: '1.jpeg',
            dataUrl: '/mahwa-images/1.jpeg'
          },
          {
            id: 'p-nr-2',
            name: '2.jpeg',
            dataUrl: '/mahwa-images/2.jpeg'
          },
          {
            id: 'p-nr-3',
            name: '3.jpeg',
            dataUrl: '/mahwa-images/3.jpeg'
          },
          {
            id: 'p-nr-4',
            name: '4.jpeg',
            dataUrl: '/mahwa-images/4.jpeg'
          },
          {
            id: 'p-nr-5',
            name: '5.jpeg',
            dataUrl: '/mahwa-images/5.jpeg'
          },
          {
            id: 'p-nr-6',
            name: '6.jpeg',
            dataUrl: '/mahwa-images/6.jpeg'
          },
          {
            id: 'p-nr-7',
            name: '7.jpeg',
            dataUrl: '/mahwa-images/7.jpeg'
          },
          {
            id: 'p-nr-8',
            name: '8.jpeg',
            dataUrl: '/mahwa-images/8.jpeg'
          },
          {
            id: 'p-nr-9',
            name: '9.jpeg',
            dataUrl: '/mahwa-images/9.jpeg'
          },
          {
            id: 'p-nr-10',
            name: '10.jpeg',
            dataUrl: '/mahwa-images/10.jpeg'
          },
          {
            id: 'p-nr-11',
            name: '11.jpeg',
            dataUrl: '/mahwa-images/11.jpeg'
          },
          {
            id: 'p-nr-12',
            name: '12.jpeg',
            dataUrl: '/mahwa-images/12.jpeg'
          },
          {
            id: 'p-nr-13',
            name: '13.jpeg',
            dataUrl: '/mahwa-images/13.jpeg'
          }
          ]
      },
      {
        id: 'ch-nr-2',
        number: 2,
        title: 'Ep. 2 — Ghost Frequencies',
        panels: [
          {
            id: 'p-nr-4',
            name: 'esc-04.svg',
            dataUrl: createSamplePanelSvg('GHOST FREQUENCIES', 'Rooftop drones sweep the alleyways.', '#38bdf8', '#0b1120', 1)
          },
          {
            id: 'p-nr-5',
            name: 'esc-05.svg',
            dataUrl: createSamplePanelSvg('COUNTER-STEP', 'One breath before the shutters drop.', '#f472b6', '#181028', 2)
          }
        ]
      }
    ]
  },
  {
    id: 'series-cafe-moon',
    title: 'Midnight Kopi & Spirits',
    synopsis:
      'A cozy slice-of-life fantasy about a late-night café that only serves warm drinks to tired travelers between worlds.',
    tags: ['Slice of Life', 'Fantasy', 'Cozy'],
    status: 'Ongoing',
    rating: 'All Ages',
    coverColor: '#fbbf24',
    chapters: [
      {
        id: 'ch-cm-1',
        number: 1,
        title: 'Ep. 1 — Table by the Lantern',
        panels: [
          {
            id: 'p-cm-1',
            name: 'kopi-01.svg',
            dataUrl: createSamplePanelSvg('TABLE BY THE LANTERN', 'Steam curls upward under amber paper lamps.', '#fbbf24', '#1c1917', 1)
          },
          {
            id: 'p-cm-2',
            name: 'kopi-02.svg',
            dataUrl: createSamplePanelSvg('UNSENT LETTER', 'A fox spirit leaves a folded note by the saucer.', '#fb923c', '#1f1612', 2)
          }
        ]
      }
    ]
  },
  {
    id: 'series-crimson-pact',
    title: 'Crimson Pact: Ash Court',
    synopsis:
      'Political intrigue and brutal sword duels inside a gilded palace where every favor carries a blood price.',
    tags: ['Drama', 'Dark Fantasy', 'Royalty'],
    status: 'Completed',
    rating: 'Mature',
    coverColor: '#f43f5e',
    chapters: [
      {
        id: 'ch-cp-1',
        number: 1,
        title: 'Ep. 1 — The Sealed Throne',
        panels: [
          {
            id: 'p-cp-1',
            name: 'pact-01.svg',
            dataUrl: createSamplePanelSvg('THE SEALED THRONE', 'Crimson banners hang motionless in the hall.', '#f43f5e', '#1f0b12', 1)
          },
          {
            id: 'p-cp-2',
            name: 'pact-02.svg',
            dataUrl: createSamplePanelSvg('OATH OF ASH', 'The regent signs with a quill of iron.', '#fb7185', '#17090e', 2)
          }
        ]
      }
    ]
  }
];

const STORAGE_KEY = 'manhwa_studio_data_v1';
const PIN_STORAGE_KEY = 'manhwa_studio_pin_v1';
const AUTH_SESSION_KEY = 'manhwa_studio_unlocked_v1';

function estimateStorageUsageBytes() {
  try {
    let total = 0;
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      const v = localStorage.getItem(k) || '';
      total += (k.length + v.length) * 2;
    }
    return total;
  } catch {
    return 0;
  }
}

function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

/**
 * Simple Error Boundary for resilient rendering in collaborative previews.
 */
class StudioErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, errorMessage: error?.message || 'Unexpected rendering error' };
  }
  componentDidCatch(error) {
    console.error('StudioErrorBoundary caught:', error);
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-slate-950 text-slate-100 p-6">
          <div className="max-w-md w-full rounded-2xl border border-rose-500/40 bg-slate-900 p-6 space-y-3">
            <div className="flex items-center gap-2 text-rose-400 font-semibold">
              <AlertTriangle className="w-5 h-5" />
              <span>Reader Renderer Recovered</span>
            </div>
            <p className="text-sm text-slate-300">{this.state.errorMessage}</p>
            <button
              onClick={() => window.location.reload()}
              className="px-4 py-2 rounded-xl bg-rose-500 hover:bg-rose-400 text-white text-sm font-medium transition"
            >
              Reload Studio
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function ManhwaStudioApp() {
  // Check URL query param `?mode=reader` or hash for reader-link sharing
  const initialReaderForced = useMemo(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      return params.get('mode') === 'reader' || window.location.hash.includes('reader');
    } catch {
      return false;
    }
  }, []);

  const [theme, setTheme] = useState('dark');
  const [seriesList, setSeriesList] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (err) {
      console.warn('Failed to read saved manhwa data:', err);
    }
    return INITIAL_SERIES;
  });

  const [creatorPin, setCreatorPin] = useState(() => {
    try {
      return localStorage.getItem(PIN_STORAGE_KEY) || DEFAULT_PIN;
    } catch {
      return DEFAULT_PIN;
    }
  });

  const [isCreatorUnlocked, setIsCreatorUnlocked] = useState(() => {
    if (initialReaderForced) return false;
    try {
      return sessionStorage.getItem(AUTH_SESSION_KEY) === 'true';
    } catch {
      return false;
    }
  });

  // Active view: 'reader' (default for anyone opening link) or 'creator' (only when unlocked)
  const [activeMode, setActiveMode] = useState('reader');

  // Selection state
  const [selectedSeriesId, setSelectedSeriesId] = useState(() => seriesList[0]?.id || '');
  const [selectedChapterId, setSelectedChapterId] = useState(() => seriesList[0]?.chapters?.[0]?.id || '');

  // Reader filters & controls
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [selectedRating, setSelectedRating] = useState('All');
  const [fitWidth, setFitWidth] = useState('webtoon'); // 'webtoon' | 'compact' | 'full'
  const [readProgress, setReadProgress] = useState(0);
  const [matureAck, setMatureAck] = useState(false);

  // Modals & notifications
  const [showPinModal, setShowPinModal] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');
  const [newPinInput, setNewPinInput] = useState('');
  const [toast, setToast] = useState(null);
  const [copiedLink, setCopiedLink] = useState(false);

  // Creator editing state
  const [creatorTab, setCreatorTab] = useState('panels'); // 'panels' | 'chapters' | 'metadata'
  const [isDragOver, setIsDragOver] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [newSeriesTitle, setNewSeriesTitle] = useState('');
  const [newSeriesSynopsis, setNewSeriesSynopsis] = useState('');
  const [newSeriesRating, setNewSeriesRating] = useState('Teen');
  const [newSeriesStatus, setNewSeriesStatus] = useState('Ongoing');
  const [newSeriesTags, setNewSeriesTags] = useState('Action, Fantasy');
  const [newChapterTitle, setNewChapterTitle] = useState('');

  // Metadata draft state
  const [metaDraft, setMetaDraft] = useState({
    title: '',
    synopsis: '',
    tagsText: '',
    status: 'Ongoing',
    rating: 'Teen'
  });

  const readerScrollRef = useRef(null);
  const fileInputRef = useRef(null);

  const showToast = (message, tone = 'info') => {
    setToast({ message, tone });
    window.clearTimeout(window.__manhwaToastTimer);
    window.__manhwaToastTimer = window.setTimeout(() => setToast(null), 3200);
  };

  // Persist series to localStorage with quota error handling
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(seriesList));
    } catch (err) {
      console.error('Storage quota exceeded:', err);
      showToast('Storage full! Delete some panels or use smaller images.', 'error');
    }
  }, [seriesList]);

  // Keep selected series & chapter valid
  const selectedSeries = useMemo(
    () => seriesList.find((s) => s.id === selectedSeriesId) || seriesList[0] || null,
    [seriesList, selectedSeriesId]
  );

  const selectedChapter = useMemo(() => {
    if (!selectedSeries) return null;
    return (
      selectedSeries.chapters.find((c) => c.id === selectedChapterId) ||
      selectedSeries.chapters[0] ||
      null
    );
  }, [selectedSeries, selectedChapterId]);

  useEffect(() => {
    if (selectedSeries && selectedSeries.id !== selectedSeriesId) {
      setSelectedSeriesId(selectedSeries.id);
    }
    if (selectedSeries && selectedChapter && selectedChapter.id !== selectedChapterId) {
      setSelectedChapterId(selectedChapter.id);
    }
  }, [selectedSeries, selectedChapter, selectedSeriesId, selectedChapterId]);

  // Sync metadata draft when switching series in Creator Mode
  useEffect(() => {
    if (selectedSeries) {
      setMetaDraft({
        title: selectedSeries.title,
        synopsis: selectedSeries.synopsis,
        tagsText: (selectedSeries.tags || []).join(', '),
        status: selectedSeries.status || 'Ongoing',
        rating: selectedSeries.rating || 'Teen'
      });
    }
  }, [selectedSeries]);

  // All unique tags for filter bar
  const allTags = useMemo(() => {
    const set = new Set();
    seriesList.forEach((s) => (s.tags || []).forEach((t) => set.add(t)));
    return ['All', ...Array.from(set)];
  }, [seriesList]);

  // Filtered series list
  const filteredSeries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return seriesList.filter((s) => {
      const matchesQuery =
        !q ||
        s.title.toLowerCase().includes(q) ||
        s.synopsis.toLowerCase().includes(q) ||
        (s.tags || []).some((t) => t.toLowerCase().includes(q));
      const matchesTag = selectedTag === 'All' || (s.tags || []).includes(selectedTag);
      const matchesStatus = selectedStatus === 'All' || s.status === selectedStatus;
      const matchesRating = selectedRating === 'All' || s.rating === selectedRating;
      return matchesQuery && matchesTag && matchesStatus && matchesRating;
    });
  }, [seriesList, searchQuery, selectedTag, selectedStatus, selectedRating]);

  // Reading progress listener
  useEffect(() => {
    const el = readerScrollRef.current;
    if (!el) return;
    const onScroll = () => {
      const max = el.scrollHeight - el.clientHeight;
      if (max <= 0) {
        setReadProgress(100);
        return;
      }
      const pct = Math.min(100, Math.max(0, Math.round((el.scrollTop / max) * 100)));
      setReadProgress(pct);
    };
    onScroll();
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => el.removeEventListener('scroll', onScroll);
  }, [selectedChapter?.id, activeMode, fitWidth]);

  // Storage usage stats
  const storageBytes = useMemo(() => estimateStorageUsageBytes(), [seriesList, creatorPin]);
  const isNearQuota = storageBytes > 3.5 * 1024 * 1024; // ~3.5MB warning threshold

  // PIN unlock / lock handlers
  const handleCreatorButtonClick = () => {
    if (activeMode === 'creator') {
      setActiveMode('reader');
      return;
    }
    if (isCreatorUnlocked) {
      setActiveMode('creator');
    } else {
      setPinInput('');
      setPinError('');
      setShowPinModal(true);
    }
  };

  const handleUnlockSubmit = (e) => {
    e.preventDefault();
    if (pinInput.trim() === creatorPin) {
      setIsCreatorUnlocked(true);
      try {
        sessionStorage.setItem(AUTH_SESSION_KEY, 'true');
      } catch {}
      setShowPinModal(false);
      setActiveMode('creator');
      setPinError('');
      showToast('Creator Mode unlocked. Only you see editing controls here.', 'success');
    } else {
      setPinError('Incorrect Creator PIN. Default preview PIN is 1234.');
    }
  };

  const handleLockCreator = () => {
    setIsCreatorUnlocked(false);
    setActiveMode('reader');
    try {
      sessionStorage.removeItem(AUTH_SESSION_KEY);
    } catch {}
    showToast('Locked back to Reader Mode.', 'info');
  };

  const handleUpdatePin = () => {
    const clean = newPinInput.trim();
    if (clean.length < 4) {
      showToast('PIN must be at least 4 characters.', 'error');
      return;
    }
    setCreatorPin(clean);
    try {
      localStorage.setItem(PIN_STORAGE_KEY, clean);
    } catch {}
    setNewPinInput('');
    showToast('Creator PIN updated for this browser.', 'success');
  };

  // Shareable Reader Link
  const handleCopyReaderLink = async () => {
    const base = window.location.href.split('?')[0].split('#')[0];
    const shareUrl = `${base}?mode=reader`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      showToast('Reader-only link copied! Viewers open in read-only mode.', 'success');
      window.setTimeout(() => setCopiedLink(false), 2500);
    } catch {
      showToast(`Reader link: ${shareUrl}`, 'info');
    }
  };

  // Image file upload -> base64 data URLs
  const processFilesToPanels = async (fileList) => {
    if (!isCreatorUnlocked || !selectedSeries || !selectedChapter) return;
    const files = Array.from(fileList || []).filter((f) => f.type.startsWith('image/'));
    if (files.length === 0) {
      showToast('Please drop or select image files (PNG, JPG, WEBP).', 'error');
      return;
    }

    const largeFiles = files.filter((f) => f.size > 1.2 * 1024 * 1024);
    if (largeFiles.length > 0) {
      showToast(
        `${largeFiles.length} large image(s) detected (>1.2MB). Base64 localStorage may fill up fast.`,
        'warn'
      );
    }

    setIsUploading(true);
    try {
      const readFile = (file) =>
        new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () =>
            resolve({
              id: `panel-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
              name: file.name,
              dataUrl: reader.result
            });
          reader.onerror = () => reject(new Error(`Failed to read ${file.name}`));
          reader.readAsDataURL(file);
        });

      const uploadedPanels = await Promise.all(files.map(readFile));

      setSeriesList((prev) =>
        prev.map((s) => {
          if (s.id !== selectedSeries.id) return s;
          return {
            ...s,
            chapters: s.chapters.map((c) =>
              c.id === selectedChapter.id
                ? { ...c, panels: [...c.panels, ...uploadedPanels] }
                : c
            )
          };
        })
      );
      showToast(`Added ${uploadedPanels.length} panel(s) to ${selectedChapter.title}.`, 'success');
    } catch (err) {
      console.error(err);
      showToast('Could not upload one or more images.', 'error');
    } finally {
      setIsUploading(false);
    }
  };

  // Panel reorder & delete
  const movePanel = (index, direction) => {
    if (!isCreatorUnlocked || !selectedSeries || !selectedChapter) return;
    const targetIdx = index + direction;
    if (targetIdx < 0 || targetIdx >= selectedChapter.panels.length) return;

    setSeriesList((prev) =>
      prev.map((s) => {
        if (s.id !== selectedSeries.id) return s;
        return {
          ...s,
          chapters: s.chapters.map((c) => {
            if (c.id !== selectedChapter.id) return c;
            const next = [...c.panels];
            const [moved] = next.splice(index, 1);
            next.splice(targetIdx, 0, moved);
            return { ...c, panels: next };
          })
        };
      })
    );
  };

  const deletePanel = (panelId) => {
    if (!isCreatorUnlocked || !selectedSeries || !selectedChapter) return;
    setSeriesList((prev) =>
      prev.map((s) => {
        if (s.id !== selectedSeries.id) return s;
        return {
          ...s,
          chapters: s.chapters.map((c) =>
            c.id === selectedChapter.id
              ? { ...c, panels: c.panels.filter((p) => p.id !== panelId) }
              : c
          )
        };
      })
    );
    showToast('Panel removed.', 'info');
  };

  // Chapter create & delete
  const handleAddChapter = (e) => {
    e.preventDefault();
    if (!isCreatorUnlocked || !selectedSeries) return;
    const nextNum = (selectedSeries.chapters?.length || 0) + 1;
    const title = newChapterTitle.trim() || `Ep. ${nextNum} — Untitled Chapter`;
    const newCh = {
      id: `ch-${Date.now()}`,
      number: nextNum,
      title,
      panels: []
    };
    setSeriesList((prev) =>
      prev.map((s) =>
        s.id === selectedSeries.id ? { ...s, chapters: [...s.chapters, newCh] } : s
      )
    );
    setSelectedChapterId(newCh.id);
    setNewChapterTitle('');
    showToast(`Created ${title}.`, 'success');
  };

  const handleDeleteChapter = (chapterId) => {
    if (!isCreatorUnlocked || !selectedSeries) return;
    if (selectedSeries.chapters.length <= 1) {
      showToast('Keep at least one chapter in the series.', 'error');
      return;
    }
    setSeriesList((prev) =>
      prev.map((s) =>
        s.id === selectedSeries.id
          ? { ...s, chapters: s.chapters.filter((c) => c.id !== chapterId) }
          : s
      )
    );
    showToast('Chapter deleted.', 'info');
  };

  // Series create & metadata save
  const handleCreateSeries = (e) => {
    e.preventDefault();
    if (!isCreatorUnlocked) return;
    const title = newSeriesTitle.trim();
    if (!title) {
      showToast('Please enter a manhwa title.', 'error');
      return;
    }
    const tags = newSeriesTags
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);
    const palette = ['#38bdf8', '#a78bfa', '#34d399', '#fbbf24', '#f472b6'];
    const coverColor = palette[seriesList.length % palette.length];
    const firstChapterId = `ch-${Date.now()}`;

    const newSeries = {
      id: `series-${Date.now()}`,
      title,
      synopsis:
        newSeriesSynopsis.trim() ||
        'A newly created manhwa series ready for vertical panel uploads.',
      tags: tags.length > 0 ? tags : ['Original'],
      status: newSeriesStatus,
      rating: newSeriesRating,
      coverColor,
      chapters: [
        {
          id: firstChapterId,
          number: 1,
          title: 'Ep. 1 — Prologue',
          panels: [
            {
              id: `p-${Date.now()}`,
              name: 'prologue.svg',
              dataUrl: createSamplePanelSvg(
                title.toUpperCase(),
                'Upload your own PNG/JPG panels in Creator Mode.',
                coverColor,
                '#0f172a',
                1
              )
            }
          ]
        }
      ]
    };

    setSeriesList((prev) => [newSeries, ...prev]);
    setSelectedSeriesId(newSeries.id);
    setSelectedChapterId(firstChapterId);
    setNewSeriesTitle('');
    setNewSeriesSynopsis('');
    showToast(`Created "${title}"!`, 'success');
  };

  const handleSaveMetadata = (e) => {
    e.preventDefault();
    if (!isCreatorUnlocked || !selectedSeries) return;
    const tags = metaDraft.tagsText
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    setSeriesList((prev) =>
      prev.map((s) =>
        s.id === selectedSeries.id
          ? {
              ...s,
              title: metaDraft.title.trim() || s.title,
              synopsis: metaDraft.synopsis.trim(),
              tags: tags.length > 0 ? tags : ['Original'],
              status: metaDraft.status,
              rating: metaDraft.rating
            }
          : s
      )
    );
    showToast('Series details updated.', 'success');
  };

  const handleResetSamples = () => {
    if (!isCreatorUnlocked) return;
    setSeriesList(INITIAL_SERIES);
    setSelectedSeriesId(INITIAL_SERIES[0].id);
    setSelectedChapterId(INITIAL_SERIES[0].chapters[0].id);
    showToast('Restored default sample manhwa series.', 'info');
  };

  // Chapter navigation helpers
  const chapterIndex = useMemo(() => {
    if (!selectedSeries || !selectedChapter) return -1;
    return selectedSeries.chapters.findIndex((c) => c.id === selectedChapter.id);
  }, [selectedSeries, selectedChapter]);

  const goToChapterOffset = (delta) => {
    if (!selectedSeries || chapterIndex < 0) return;
    const target = selectedSeries.chapters[chapterIndex + delta];
    if (target) {
      setSelectedChapterId(target.id);
      if (readerScrollRef.current) readerScrollRef.current.scrollTop = 0;
    }
  };

  // Theme tokens
  const isDark = theme === 'dark';
  const shellBg = isDark ? 'bg-slate-950 text-slate-100' : 'bg-stone-100 text-stone-900';
  const surfaceBg = isDark ? 'bg-slate-900/85 border-slate-800' : 'bg-white border-stone-200';
  const mutedText = isDark ? 'text-slate-400' : 'text-stone-500';
  const inputBg = isDark
    ? 'bg-slate-950/80 border-slate-700 text-slate-100 placeholder:text-slate-500'
    : 'bg-stone-50 border-stone-300 text-stone-900 placeholder:text-stone-400';

  const requiresMatureGate =
    selectedSeries?.rating === 'Mature' && !matureAck && activeMode === 'reader';

  const panelWidthClass =
    fitWidth === 'full'
      ? 'max-w-4xl'
      : fitWidth === 'compact'
      ? 'max-w-lg'
      : 'max-w-2xl';

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-200 ${shellBg}`}>
      {/* Reading progress bar in Reader Mode */}
      {activeMode === 'reader' && (
        <div className="fixed top-0 left-0 right-0 z-50 h-1 bg-transparent pointer-events-none">
          <div
            className="h-full bg-gradient-to-r from-sky-400 via-indigo-400 to-fuchsia-400 transition-all duration-150"
            style={{ width: `${readProgress}%` }}
          />
        </div>
      )}

      {/* Top Navigation Header */}
      <header className={`sticky top-0 z-40 border-b backdrop-blur-md ${surfaceBg}`}>
        <div className="max-w-7xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-500 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-sky-500/20 shrink-0">
              <BookOpen className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="font-bold text-sm sm:text-base tracking-tight truncate">
                  Manhwa Studio
                </h1>
                <span
                  className={`text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full border ${
                    activeMode === 'creator'
                      ? 'bg-amber-500/15 text-amber-400 border-amber-500/30'
                      : 'bg-sky-500/15 text-sky-400 border-sky-500/30'
                  }`}
                >
                  {activeMode === 'creator' ? 'Creator Mode' : 'Read-Only'}
                </span>
              </div>
              <p className={`text-[11px] truncate hidden sm:block ${mutedText}`}>
                {activeMode === 'creator'
                  ? 'Upload panels, reorder chapters, and copy a reader-only link'
                  : 'Vertical webtoon reader • Viewers cannot edit or upload'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Theme Toggle */}
            <button
              onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
              title="Toggle light/dark reader theme"
              className={`p-2.5 rounded-xl border transition ${surfaceBg} hover:border-sky-400/60`}
            >
              {isDark ? <Sun className="w-4 h-4 text-amber-300" /> : <Moon className="w-4 h-4 text-slate-700" />}
            </button>

            {/* Creator PIN Lock / Mode Toggle */}
            <button
              onClick={handleCreatorButtonClick}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-medium border transition ${
                activeMode === 'creator'
                  ? 'bg-amber-500 text-slate-950 border-amber-400 hover:bg-amber-400'
                  : isCreatorUnlocked
                  ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/40 hover:bg-emerald-500/25'
                  : `${surfaceBg} hover:border-sky-400/60`
              }`}
            >
              {activeMode === 'creator' ? (
                <>
                  <Eye className="w-4 h-4" />
                  <span>Reader View</span>
                </>
              ) : isCreatorUnlocked ? (
                <>
                  <Unlock className="w-4 h-4" />
                  <span>Creator Studio</span>
                </>
              ) : (
                <>
                  <Lock className="w-4 h-4" />
                  <span>Creator PIN</span>
                </>
              )}
            </button>

            {isCreatorUnlocked && (
              <button
                onClick={handleLockCreator}
                title="Lock Creator Mode"
                className="p-2.5 rounded-xl border border-rose-500/30 bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 transition"
              >
                <Lock className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content Grid */}
      <div className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 py-4 grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left Sidebar: Filter, Search & Series Catalog */}
        <aside className="lg:col-span-4 xl:col-span-3 space-y-4">
          <div className={`rounded-2xl border p-4 space-y-3.5 ${surfaceBg}`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-semibold text-sm">
                <SlidersHorizontal className="w-4 h-4 text-sky-400" />
                <span>Filter & Catalog</span>
              </div>
              <span className={`text-xs ${mutedText}`}>{filteredSeries.length} series</span>
            </div>

            {/* Search */}
            <div className="relative">
              <Search className={`w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 ${mutedText}`} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search title, tag, plot..."
                className={`w-full pl-9 pr-3 py-2 rounded-xl border text-sm outline-none focus:ring-2 focus:ring-sky-500/40 ${inputBg}`}
              />
            </div>

            {/* Content Rating & Status Filters */}
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className={`block text-[11px] font-medium mb-1 ${mutedText}`}>Rating</label>
                <select
                  value={selectedRating}
                  onChange={(e) => setSelectedRating(e.target.value)}
                  className={`w-full px-2.5 py-2 rounded-xl border text-xs outline-none ${inputBg}`}
                >
                  <option value="All">All Ratings</option>
                  <option value="All Ages">All Ages</option>
                  <option value="Teen">Teen</option>
                  <option value="Mature">Mature</option>
                </select>
              </div>
              <div>
                <label className={`block text-[11px] font-medium mb-1 ${mutedText}`}>Status</label>
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className={`w-full px-2.5 py-2 rounded-xl border text-xs outline-none ${inputBg}`}
                >
                  <option value="All">All Status</option>
                  <option value="Ongoing">Ongoing</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>
            </div>

            {/* Tag Pills */}
            <div className="flex flex-wrap gap-1.5">
              {allTags.map((tag) => {
                const active = selectedTag === tag;
                return (
                  <button
                    key={tag}
                    onClick={() => setSelectedTag(tag)}
                    className={`px-2.5 py-1 rounded-full text-xs font-medium transition ${
                      active
                        ? 'bg-sky-500 text-slate-950'
                        : isDark
                        ? 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                        : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                    }`}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Series Cards */}
          <div className="space-y-2.5 max-h-[540px] overflow-y-auto pr-1">
            {filteredSeries.length === 0 ? (
              <div className={`rounded-2xl border p-6 text-center text-sm ${surfaceBg} ${mutedText}`}>
                No manhwa matches your current filters.
              </div>
            ) : (
              filteredSeries.map((s) => {
                const isSelected = selectedSeries?.id === s.id;
                return (
                  <button
                    key={s.id}
                    onClick={() => {
                      setSelectedSeriesId(s.id);
                      setSelectedChapterId(s.chapters?.[0]?.id || '');
                      setMatureAck(false);
                    }}
                    className={`w-full text-left rounded-2xl border p-3.5 transition flex items-start gap-3 ${
                      isSelected
                        ? 'border-sky-500 bg-sky-500/10 ring-1 ring-sky-500/40'
                        : `${surfaceBg} hover:border-sky-400/50`
                    }`}
                  >
                    <div
                      className="w-12 h-16 rounded-xl shrink-0 flex items-center justify-center text-slate-950 font-black text-xs shadow-inner"
                      style={{ backgroundColor: s.coverColor || '#38bdf8' }}
                    >
                      {s.chapters?.length || 0}EP
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-semibold text-sm truncate">{s.title}</h3>
                        <span
                          className={`text-[10px] px-1.5 py-0.5 rounded-md font-semibold shrink-0 ${
                            s.rating === 'Mature'
                              ? 'bg-rose-500/20 text-rose-400'
                              : s.rating === 'Teen'
                              ? 'bg-amber-500/20 text-amber-300'
                              : 'bg-emerald-500/20 text-emerald-300'
                          }`}
                        >
                          {s.rating}
                        </span>
                      </div>
                      <p className={`text-xs line-clamp-2 mt-1 ${mutedText}`}>{s.synopsis}</p>
                      <div className="flex items-center gap-1.5 mt-2 flex-wrap">
                        <span className={`text-[10px] ${mutedText}`}>{s.status}</span>
                        {(s.tags || []).slice(0, 2).map((t) => (
                          <span
                            key={t}
                            className={`text-[10px] px-1.5 py-0.5 rounded ${
                              isDark ? 'bg-slate-800 text-slate-300' : 'bg-stone-100 text-stone-600'
                            }`}
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </aside>

        {/* Right Main Stage: Reader Mode OR Creator Studio */}
        <main className="lg:col-span-8 xl:col-span-9 flex flex-col min-w-0">
          {activeMode === 'creator' && isCreatorUnlocked ? (
            /* ================= CREATOR MODE ================= */
            <section className="space-y-4">
              {/* Creator Top Toolbar */}
              <div className={`rounded-2xl border p-4 flex flex-wrap items-center justify-between gap-3 ${surfaceBg}`}>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-amber-400" />
                    <h2 className="font-bold text-base">Creator Studio</h2>
                  </div>
                  <p className={`text-xs ${mutedText}`}>
                    Local storage used: <strong className={isNearQuota ? 'text-amber-400' : ''}>{formatBytes(storageBytes)}</strong>
                    {isNearQuota && ' — Warning: getting close to browser storage limits.'}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={handleCopyReaderLink}
                    className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs sm:text-sm font-semibold transition"
                  >
                    {copiedLink ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
                    <span>{copiedLink ? 'Copied Link!' : 'Copy Reader Link'}</span>
                  </button>
                  <button
                    onClick={handleResetSamples}
                    className={`flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-medium transition ${surfaceBg} hover:border-amber-400/60`}
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset Samples</span>
                  </button>
                </div>
              </div>

              {/* Creator Sub-tabs */}
              <div className="flex flex-wrap gap-2">
                {[
                  { id: 'panels', label: 'Panels & Upload', icon: ImageIcon },
                  { id: 'chapters', label: 'Chapters', icon: Layers },
                  { id: 'metadata', label: 'Metadata & New Series', icon: Edit3 }
                ].map((tab) => {
                  const Icon = tab.icon;
                  const active = creatorTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setCreatorTab(tab.id)}
                      className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium border transition ${
                        active
                          ? 'bg-amber-500 text-slate-950 border-amber-400'
                          : `${surfaceBg} hover:border-amber-400/50`
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Active Series & Chapter Selector Bar */}
              {selectedSeries && (
                <div className={`rounded-2xl border p-4 grid grid-cols-1 sm:grid-cols-2 gap-3 ${surfaceBg}`}>
                  <div>
                    <label className={`block text-xs font-medium mb-1 ${mutedText}`}>Active Series</label>
                    <select
                      value={selectedSeries.id}
                      onChange={(e) => {
                        setSelectedSeriesId(e.target.value);
                        const found = seriesList.find((s) => s.id === e.target.value);
                        setSelectedChapterId(found?.chapters?.[0]?.id || '');
                      }}
                      className={`w-full px-3 py-2 rounded-xl border text-sm outline-none ${inputBg}`}
                    >
                      {seriesList.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.title}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className={`block text-xs font-medium mb-1 ${mutedText}`}>Active Chapter</label>
                    <select
                      value={selectedChapter?.id || ''}
                      onChange={(e) => setSelectedChapterId(e.target.value)}
                      className={`w-full px-3 py-2 rounded-xl border text-sm outline-none ${inputBg}`}
                    >
                      {selectedSeries.chapters.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.title} ({c.panels.length} panels)
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              )}

              {/* Tab 1: Panels & Drag-and-Drop Upload */}
              {creatorTab === 'panels' && selectedChapter && (
                <div className="space-y-4">
                  <div
                    onDragOver={(e) => {
                      e.preventDefault();
                      setIsDragOver(true);
                    }}
                    onDragLeave={() => setIsDragOver(false)}
                    onDrop={(e) => {
                      e.preventDefault();
                      setIsDragOver(false);
                      processFilesToPanels(e.dataTransfer.files);
                    }}
                    className={`rounded-2xl border-2 border-dashed p-8 text-center transition ${
                      isDragOver
                        ? 'border-sky-400 bg-sky-500/10'
                        : isDark
                        ? 'border-slate-700 bg-slate-900/60 hover:border-slate-500'
                        : 'border-stone-300 bg-white hover:border-stone-400'
                    }`}
                  >
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      multiple
                      className="hidden"
                      onChange={(e) => processFilesToPanels(e.target.files)}
                    />
                    <Upload className="w-9 h-9 mx-auto text-sky-400 mb-2.5" />
                    <p className="font-semibold text-sm sm:text-base">
                      {isUploading
                        ? 'Encoding panels...'
                        : 'Drag & drop manhwa panels here'}
                    </p>
                    <p className={`text-xs mt-1 max-w-md mx-auto ${mutedText}`}>
                      Images are stored as base64 in localStorage for instant preview. Compress large PNGs to WEBP/JPG to avoid quota limits.
                    </p>
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 text-sm font-semibold transition"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Select Image Files</span>
                    </button>
                  </div>

                  {/* Panel List with Reorder & Delete */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5">
                    {selectedChapter.panels.map((panel, idx) => (
                      <div
                        key={panel.id}
                        className={`rounded-2xl border overflow-hidden flex flex-col ${surfaceBg}`}
                      >
                        <div className="relative aspect-[3/4] bg-slate-950 overflow-hidden">
                          <img
                            src={panel.dataUrl}
                            alt={panel.name}
                            className="w-full h-full object-cover"
                          />
                          <span className="absolute top-2 left-2 px-2 py-0.5 rounded-lg bg-slate-950/80 text-white text-xs font-bold">
                            #{idx + 1}
                          </span>
                        </div>
                        <div className="p-3 flex items-center justify-between gap-2">
                          <span className="text-xs font-medium truncate">{panel.name}</span>
                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              onClick={() => movePanel(idx, -1)}
                              disabled={idx === 0}
                              title="Move up"
                              className="p-1.5 rounded-lg border border-slate-700/60 disabled:opacity-30 hover:bg-sky-500/20"
                            >
                              <ArrowUp className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => movePanel(idx, 1)}
                              disabled={idx === selectedChapter.panels.length - 1}
                              title="Move down"
                              className="p-1.5 rounded-lg border border-slate-700/60 disabled:opacity-30 hover:bg-sky-500/20"
                            >
                              <ArrowDown className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => deletePanel(panel.id)}
                              title="Delete panel"
                              className="p-1.5 rounded-lg border border-rose-500/30 text-rose-400 hover:bg-rose-500/20"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tab 2: Chapters */}
              {creatorTab === 'chapters' && selectedSeries && (
                <div className={`rounded-2xl border p-5 space-y-4 ${surfaceBg}`}>
                  <form onSubmit={handleAddChapter} className="flex flex-col sm:flex-row gap-2.5">
                    <input
                      type="text"
                      value={newChapterTitle}
                      onChange={(e) => setNewChapterTitle(e.target.value)}
                      placeholder={`Ep. ${selectedSeries.chapters.length + 1} — New Chapter Title`}
                      className={`flex-1 px-3.5 py-2.5 rounded-xl border text-sm outline-none ${inputBg}`}
                    />
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-sm font-semibold transition"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Add Chapter</span>
                    </button>
                  </form>

                  <div className="divide-y divide-slate-800/60">
                    {selectedSeries.chapters.map((ch) => (
                      <div key={ch.id} className="py-3 flex items-center justify-between gap-3">
                        <div>
                          <p className="font-medium text-sm">{ch.title}</p>
                          <p className={`text-xs ${mutedText}`}>{ch.panels.length} panels</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => {
                              setSelectedChapterId(ch.id);
                              setCreatorTab('panels');
                            }}
                            className="px-3 py-1.5 rounded-lg bg-sky-500/15 text-sky-400 text-xs font-medium hover:bg-sky-500/25"
                          >
                            Edit Panels
                          </button>
                          <button
                            onClick={() => handleDeleteChapter(ch.id)}
                            className="p-2 rounded-lg text-rose-400 hover:bg-rose-500/15"
                            title="Delete chapter"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tab 3: Metadata & Create New Series */}
              {creatorTab === 'metadata' && (
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
                  {selectedSeries && (
                    <form onSubmit={handleSaveMetadata} className={`rounded-2xl border p-5 space-y-3.5 ${surfaceBg}`}>
                      <h3 className="font-bold text-sm">Edit Current Series Metadata</h3>
                      <div>
                        <label className={`block text-xs mb-1 ${mutedText}`}>Title</label>
                        <input
                          type="text"
                          value={metaDraft.title}
                          onChange={(e) => setMetaDraft((d) => ({ ...d, title: e.target.value }))}
                          className={`w-full px-3 py-2 rounded-xl border text-sm outline-none ${inputBg}`}
                        />
                      </div>
                      <div>
                        <label className={`block text-xs mb-1 ${mutedText}`}>Synopsis</label>
                        <textarea
                          rows={3}
                          value={metaDraft.synopsis}
                          onChange={(e) => setMetaDraft((d) => ({ ...d, synopsis: e.target.value }))}
                          className={`w-full px-3 py-2 rounded-xl border text-sm outline-none ${inputBg}`}
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-2.5">
                        <div>
                          <label className={`block text-xs mb-1 ${mutedText}`}>Rating Filter</label>
                          <select
                            value={metaDraft.rating}
                            onChange={(e) => setMetaDraft((d) => ({ ...d, rating: e.target.value }))}
                            className={`w-full px-3 py-2 rounded-xl border text-sm outline-none ${inputBg}`}
                          >
                            <option value="All Ages">All Ages</option>
                            <option value="Teen">Teen</option>
                            <option value="Mature">Mature</option>
                          </select>
                        </div>
                        <div>
                          <label className={`block text-xs mb-1 ${mutedText}`}>Status</label>
                          <select
                            value={metaDraft.status}
                            onChange={(e) => setMetaDraft((d) => ({ ...d, status: e.target.value }))}
                            className={`w-full px-3 py-2 rounded-xl border text-sm outline-none ${inputBg}`}
                          >
                            <option value="Ongoing">Ongoing</option>
                            <option value="Completed">Completed</option>
                          </select>
                        </div>
                      </div>
                      <div>
                        <label className={`block text-xs mb-1 ${mutedText}`}>Tags (comma separated)</label>
                        <input
                          type="text"
                          value={metaDraft.tagsText}
                          onChange={(e) => setMetaDraft((d) => ({ ...d, tagsText: e.target.value }))}
                          className={`w-full px-3 py-2 rounded-xl border text-sm outline-none ${inputBg}`}
                        />
                      </div>
                      <button
                        type="submit"
                        className="w-full py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 text-sm font-semibold transition"
                      >
                        Save Metadata
                      </button>
                    </form>
                  )}

                  <form onSubmit={handleCreateSeries} className={`rounded-2xl border p-5 space-y-3.5 ${surfaceBg}`}>
                    <h3 className="font-bold text-sm">Create New Manhwa Series</h3>
                    <div>
                      <label className={`block text-xs mb-1 ${mutedText}`}>Series Title</label>
                      <input
                        type="text"
                        value={newSeriesTitle}
                        onChange={(e) => setNewSeriesTitle(e.target.value)}
                        placeholder="e.g., Starlight Courier"
                        className={`w-full px-3 py-2 rounded-xl border text-sm outline-none ${inputBg}`}
                      />
                    </div>
                    <div>
                      <label className={`block text-xs mb-1 ${mutedText}`}>Synopsis</label>
                      <textarea
                        rows={3}
                        value={newSeriesSynopsis}
                        onChange={(e) => setNewSeriesSynopsis(e.target.value)}
                        placeholder="Short hook for your readers..."
                        className={`w-full px-3 py-2 rounded-xl border text-sm outline-none ${inputBg}`}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2.5">
                      <div>
                        <label className={`block text-xs mb-1 ${mutedText}`}>Rating</label>
                        <select
                          value={newSeriesRating}
                          onChange={(e) => setNewSeriesRating(e.target.value)}
                          className={`w-full px-3 py-2 rounded-xl border text-sm outline-none ${inputBg}`}
                        >
                          <option value="All Ages">All Ages</option>
                          <option value="Teen">Teen</option>
                          <option value="Mature">Mature</option>
                        </select>
                      </div>
                      <div>
                        <label className={`block text-xs mb-1 ${mutedText}`}>Status</label>
                        <select
                          value={newSeriesStatus}
                          onChange={(e) => setNewSeriesStatus(e.target.value)}
                          className={`w-full px-3 py-2 rounded-xl border text-sm outline-none ${inputBg}`}
                        >
                          <option value="Ongoing">Ongoing</option>
                          <option value="Completed">Completed</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className={`block text-xs mb-1 ${mutedText}`}>Tags</label>
                      <input
                        type="text"
                        value={newSeriesTags}
                        onChange={(e) => setNewSeriesTags(e.target.value)}
                        className={`w-full px-3 py-2 rounded-xl border text-sm outline-none ${inputBg}`}
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-sm font-semibold transition"
                    >
                      Create Series
                    </button>
                  </form>
                </div>
              )}

              {/* Creator PIN Management Footer */}
              <div className={`rounded-2xl border p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${surfaceBg}`}>
                <div className="text-xs">
                  <p className="font-semibold">Change Browser Creator PIN</p>
                  <p className={mutedText}>Current default is 1234 unless customized.</p>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="password"
                    value={newPinInput}
                    onChange={(e) => setNewPinInput(e.target.value)}
                    placeholder="New PIN (4+ chars)"
                    className={`px-3 py-2 rounded-xl border text-xs outline-none w-36 ${inputBg}`}
                  />
                  <button
                    type="button"
                    onClick={handleUpdatePin}
                    className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-medium"
                  >
                    Update PIN
                  </button>
                </div>
              </div>
            </section>
          ) : (
            /* ================= READER MODE (DEFAULT, STRICTLY READ-ONLY) ================= */
            <section className={`rounded-2xl border overflow-hidden flex flex-col ${surfaceBg}`}>
              {/* Reader Controls Bar */}
              <div className="p-4 border-b border-inherit flex flex-wrap items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h2 className="font-bold text-base sm:text-lg truncate">
                      {selectedSeries?.title || 'Select a Manhwa'}
                    </h2>
                    {selectedSeries?.rating && (
                      <span
                        className={`text-[11px] px-2 py-0.5 rounded-full font-semibold ${
                          selectedSeries.rating === 'Mature'
                            ? 'bg-rose-500/20 text-rose-400'
                            : selectedSeries.rating === 'Teen'
                            ? 'bg-amber-500/20 text-amber-300'
                            : 'bg-emerald-500/20 text-emerald-300'
                        }`}
                      >
                        {selectedSeries.rating}
                      </span>
                    )}
                  </div>
                  <p className={`text-xs mt-0.5 ${mutedText}`}>
                    Progress: {readProgress}% • {selectedChapter?.panels?.length || 0} panels
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {/* Chapter Selector */}
                  {selectedSeries && (
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => goToChapterOffset(-1)}
                        disabled={chapterIndex <= 0}
                        className="p-2 rounded-xl border border-inherit disabled:opacity-35 hover:border-sky-400"
                        title="Previous episode"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <select
                        value={selectedChapter?.id || ''}
                        onChange={(e) => {
                          setSelectedChapterId(e.target.value);
                          if (readerScrollRef.current) readerScrollRef.current.scrollTop = 0;
                        }}
                        className={`px-3 py-2 rounded-xl border text-xs sm:text-sm outline-none ${inputBg}`}
                      >
                        {selectedSeries.chapters.map((ch) => (
                          <option key={ch.id} value={ch.id}>
                            {ch.title}
                          </option>
                        ))}
                      </select>
                      <button
                        onClick={() => goToChapterOffset(1)}
                        disabled={chapterIndex >= selectedSeries.chapters.length - 1}
                        className="p-2 rounded-xl border border-inherit disabled:opacity-35 hover:border-sky-400"
                        title="Next episode"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  )}

                  {/* Fit Width Toggle */}
                  <button
                    onClick={() =>
                      setFitWidth((prev) =>
                        prev === 'webtoon' ? 'full' : prev === 'full' ? 'compact' : 'webtoon'
                      )
                    }
                    className={`flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-medium ${surfaceBg} hover:border-sky-400`}
                    title="Cycle reader width"
                  >
                    {fitWidth === 'full' ? (
                      <Minimize2 className="w-3.5 h-3.5" />
                    ) : (
                      <Maximize2 className="w-3.5 h-3.5" />
                    )}
                    <span className="capitalize">{fitWidth}</span>
                  </button>
                </div>
              </div>

              {/* Vertical Scrolling Canvas */}
              <div
                ref={readerScrollRef}
                className={`overflow-y-auto max-h-[74vh] px-2 sm:px-6 py-6 ${
                  isDark ? 'bg-slate-950/70' : 'bg-stone-200/60'
                }`}
              >
                {requiresMatureGate ? (
                  <div className="max-w-md mx-auto my-12 rounded-2xl border border-rose-500/40 bg-slate-900 text-slate-100 p-6 text-center space-y-4">
                    <ShieldAlert className="w-10 h-10 text-rose-400 mx-auto" />
                    <h3 className="font-bold text-lg">Mature Content Filter</h3>
                    <p className="text-sm text-slate-300">
                      This series is tagged <strong>Mature</strong>. Confirm you want to view these panels.
                    </p>
                    <button
                      onClick={() => setMatureAck(true)}
                      className="px-5 py-2.5 rounded-xl bg-rose-500 hover:bg-rose-400 text-white text-sm font-semibold"
                    >
                      Continue to Chapter
                    </button>
                  </div>
                ) : !selectedChapter || selectedChapter.panels.length === 0 ? (
                  <div className={`text-center py-20 text-sm ${mutedText}`}>
                    No panels uploaded for this chapter yet.
                  </div>
                ) : (
                  <div className={`${panelWidthClass} mx-auto flex flex-col items-center gap-0 select-none`}>
                    {selectedChapter.panels.map((panel, idx) => (
                      <img
                        key={panel.id}
                        src={panel.dataUrl}
                        alt={`${selectedSeries?.title} panel ${idx + 1}`}
                        loading="lazy"
                        draggable={false}
                        className="w-full h-auto block shadow-2xl"
                      />
                    ))}

                    {/* End of Episode Footer */}
                    <div className={`w-full mt-8 rounded-2xl border p-6 text-center space-y-3 ${surfaceBg}`}>
                      <p className="font-bold text-sm">End of {selectedChapter.title}</p>
                      <div className="flex items-center justify-center gap-3">
                        <button
                          onClick={() => goToChapterOffset(-1)}
                          disabled={chapterIndex <= 0}
                          className="px-4 py-2 rounded-xl border border-inherit text-xs font-medium disabled:opacity-40"
                        >
                          Previous Ep
                        </button>
                        <button
                          onClick={() => goToChapterOffset(1)}
                          disabled={chapterIndex >= selectedSeries.chapters.length - 1}
                          className="px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-semibold disabled:opacity-40"
                        >
                          Next Ep
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </section>
          )}
        </main>
      </div>

      {/* Creator PIN Unlock Modal */}
      {showPinModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className={`max-w-md w-full rounded-2xl border p-6 space-y-4 shadow-2xl ${surfaceBg}`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Lock className="w-5 h-5 text-amber-400" />
                <h3 className="font-bold text-base">Unlock Creator Mode</h3>
              </div>
              <button
                onClick={() => setShowPinModal(false)}
                className="p-1.5 rounded-lg hover:bg-slate-800/60"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleUnlockSubmit} className="space-y-3">
              <div>
                <label className={`block text-xs mb-1 ${mutedText}`}>
                  Enter Creator PIN (default: 1234)
                </label>
                <input
                  type="password"
                  autoFocus
                  value={pinInput}
                  onChange={(e) => setPinInput(e.target.value)}
                  placeholder="••••"
                  className={`w-full px-4 py-2.5 rounded-xl border text-sm tracking-widest outline-none focus:ring-2 focus:ring-amber-400/50 ${inputBg}`}
                />
                {pinError && <p className="text-xs text-rose-400 mt-1.5">{pinError}</p>}
              </div>
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-sm font-semibold transition"
              >
                Unlock Studio
              </button>
            </form>

            {/* Security Note */}
            <div className={`rounded-xl border p-3 text-xs leading-relaxed ${isDark ? 'bg-slate-950/70 border-slate-800 text-slate-300' : 'bg-stone-50 border-stone-200 text-stone-600'}`}>
              <strong className="text-amber-400">Security note:</strong> Browser-only PIN locks hide editing controls for sharing previews, but anyone inspecting page code can bypass client-side locks. For truly private hosting and real access control, use a backend with authentication (such as Firebase or Supabase).
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 max-w-sm">
          <div
            className={`px-4 py-3 rounded-2xl border shadow-xl text-xs sm:text-sm font-medium flex items-center gap-2 ${
              toast.tone === 'error'
                ? 'bg-rose-950 border-rose-500/50 text-rose-100'
                : toast.tone === 'warn'
                ? 'bg-amber-950 border-amber-500/50 text-amber-100'
                : toast.tone === 'success'
                ? 'bg-emerald-950 border-emerald-500/50 text-emerald-100'
                : 'bg-slate-900 border-sky-500/40 text-slate-100'
            }`}
          >
            <span>{toast.message}</span>
          </div>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <StudioErrorBoundary>
      <ManhwaStudioApp />
    </StudioErrorBoundary>
  );
}