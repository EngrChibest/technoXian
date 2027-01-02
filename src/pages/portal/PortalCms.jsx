import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  Building2,
  Calendar,
  Eye,
  EyeOff,
  ExternalLink,
  Image as ImageIcon,
  Loader2,
  MapPin,
  MessageSquareQuote,
  PenLine,
  Plus,
  Save,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { cmsApi } from '../../utils/siteCms';
import { useToast } from '../../context/ToastContext';

const CMS_TABS = [
  { key: 'partners', label: 'Partner Logos', icon: Building2 },
  { key: 'events', label: 'Events & Updates', icon: Calendar },
  { key: 'stories', label: 'Community Stories', icon: MessageSquareQuote },
  { key: 'gallery', label: 'Gallery Snapshots', icon: ImageIcon },
];

const PLACEMENT_LABELS = {
  both: 'Home & About',
  home: 'Home Page Only',
  about: 'About Page Only',
};

function ImageUploader({ label, value, onChange, category, disabled }) {
  const fileRef = useRef(null);
  const { showToast } = useToast();
  const [uploading, setUploading] = useState(false);

  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      showToast('Please choose an image smaller than 5 MB.', 'error');
      return;
    }
    setUploading(true);
    const res = await cmsApi.uploadImage(file, category);
    setUploading(false);
    if (fileRef.current) fileRef.current.value = '';
    if (res.ok && res.url) {
      onChange(res.url);
      showToast('Image uploaded! Click Save to publish.', 'success');
    } else {
      showToast(res.message || 'Image upload failed.', 'error');
    }
  };

  return (
    <div className="space-y-2.5">
      <label className="block text-[11px] font-black uppercase tracking-wider text-text-muted">
        {label}
      </label>

      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
        <div className="h-20 w-28 rounded-2xl bg-bg-soft border border-border flex items-center justify-center overflow-hidden shrink-0">
          {value ? (
            <img
              src={value}
              alt="Preview"
              className="max-h-full max-w-full object-contain p-1.5"
            />
          ) : (
            <ImageIcon size={24} className="text-slate-300" />
          )}
        </div>

        <div className="flex-1 w-full space-y-2">
          <div className="flex flex-wrap gap-2">
            <input
              ref={fileRef}
              type="file"
              accept="image/png,image/jpeg,image/webp,image/gif"
              onChange={handleFile}
              disabled={disabled || uploading}
              className="hidden"
            />
            <button
              type="button"
              disabled={disabled || uploading}
              onClick={() => fileRef.current?.click()}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-primary-dark font-black text-xs border border-emerald-200 transition-colors cursor-pointer disabled:opacity-50"
            >
              {uploading ? <Loader2 size={14} className="animate-spin" /> : <Upload size={14} />}
              <span>{uploading ? 'Uploading...' : 'Upload Image (PNG / JPG / WebP)'}</span>
            </button>
          </div>
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            disabled={disabled}
            placeholder="Or paste an image URL (/uploads/cms/... or https://...)"
            className="w-full bg-bg-soft border border-border rounded-xl px-3.5 py-2 text-xs font-semibold outline-none focus:border-primary"
          />
        </div>
      </div>
    </div>
  );
}

const PortalCms = ({ user }) => {
  const isReadOnly = Boolean(user?.readOnlyRestricted);
  const { showToast } = useToast();

  const [activeTab, setActiveTab] = useState('partners');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [partners, setPartners] = useState([]);
  const [events, setEvents] = useState([]);
  const [stories, setStories] = useState([]);
  const [gallery, setGallery] = useState([]);
  const [settings, setSettings] = useState({
    includeDefaultPartners: true,
    includeDefaultEvents: true,
    includeDefaultGallery: true,
  });

  // Modal editor state: { type: 'partners'|'events'|'stories'|'gallery', data: {...} } | null
  const [modal, setModal] = useState(null);

  const loadContent = useCallback(async () => {
    setLoading(true);
    const res = await cmsApi.getAdminContent();
    if (res.ok) {
      setPartners(res.partners || []);
      setEvents(res.events || []);
      setStories(res.stories || []);
      setGallery(res.gallery || []);
      if (res.settings) setSettings(res.settings);
    } else {
      showToast(res.message || 'Could not load website content.', 'error');
    }
    setLoading(false);
  }, [showToast]);

  useEffect(() => {
    loadContent();
  }, [loadContent]);

  const handleToggleSetting = async (key) => {
    if (isReadOnly) return;
    const next = { ...settings, [key]: !settings[key] };
    setSettings(next);
    const res = await cmsApi.saveSettings(next);
    if (res.ok) {
      showToast('Website display preference updated.', 'success');
    } else {
      setSettings(settings);
      showToast(res.message || 'Could not save setting.', 'error');
    }
  };

  const openNewModal = () => {
    if (activeTab === 'partners') {
      setModal({
        type: 'partners',
        data: { id: 0, name: '', logoUrl: '', websiteUrl: '', sortOrder: 0, isActive: true },
      });
    } else if (activeTab === 'events') {
      setModal({
        type: 'events',
        data: {
          id: 0,
          title: '',
          date: '',
          location: 'Abuja, Nigeria',
          description: '',
          imageUrl: '',
          linkUrl: '',
          sortOrder: 0,
          isActive: true,
        },
      });
    } else if (activeTab === 'stories') {
      setModal({
        type: 'stories',
        data: {
          id: 0,
          author: '',
          role: '',
          category: 'School Partnership',
          quote: '',
          sortOrder: 0,
          isActive: true,
        },
      });
    } else if (activeTab === 'gallery') {
      setModal({
        type: 'gallery',
        data: {
          id: 0,
          imageUrl: '',
          caption: '',
          placement: 'both',
          sortOrder: 0,
          isActive: true,
        },
      });
    }
  };

  const handleSaveModal = async (e) => {
    e.preventDefault();
    if (!modal || isReadOnly) return;
    setSaving(true);
    let res;
    if (modal.type === 'partners') res = await cmsApi.savePartner(modal.data);
    else if (modal.type === 'events') res = await cmsApi.saveEvent(modal.data);
    else if (modal.type === 'stories') res = await cmsApi.saveStory(modal.data);
    else if (modal.type === 'gallery') res = await cmsApi.saveGallery(modal.data);
    setSaving(false);

    if (res?.ok) {
      showToast(res.message || 'Saved to live website!', 'success');
      setModal(null);
      loadContent();
    } else {
      showToast(res?.message || 'Please check the required fields.', 'error');
    }
  };

  const handleToggleItemActive = async (type, item) => {
    if (isReadOnly) return;
    const updated = { ...item, isActive: !item.isActive };
    let res;
    if (type === 'partners') res = await cmsApi.savePartner(updated);
    else if (type === 'events') res = await cmsApi.saveEvent(updated);
    else if (type === 'stories') res = await cmsApi.saveStory(updated);
    else if (type === 'gallery') res = await cmsApi.saveGallery(updated);

    if (res?.ok) {
      showToast(updated.isActive ? 'Published on live website.' : 'Hidden from live website.', 'success');
      loadContent();
    } else {
      showToast(res?.message || 'Could not update visibility.', 'error');
    }
  };

  const handleDelete = async (type, id, label) => {
    if (isReadOnly) return;
    if (!window.confirm(`Permanently delete "${label}" from the website?`)) return;
    let res;
    if (type === 'partners') res = await cmsApi.deletePartner(id);
    else if (type === 'events') res = await cmsApi.deleteEvent(id);
    else if (type === 'stories') res = await cmsApi.deleteStory(id);
    else if (type === 'gallery') res = await cmsApi.deleteGallery(id);

    if (res?.ok) {
      showToast('Item deleted from website.', 'success');
      loadContent();
    } else {
      showToast(res?.message || 'Could not delete item.', 'error');
    }
  };

  const counts = {
    partners: partners.length,
    events: events.length,
    stories: stories.length,
    gallery: gallery.length,
  };

  const defaultSettingKey =
    activeTab === 'partners'
      ? 'includeDefaultPartners'
      : activeTab === 'events'
        ? 'includeDefaultEvents'
        : activeTab === 'gallery'
          ? 'includeDefaultGallery'
          : null;

  const defaultSettingLabel =
    activeTab === 'partners'
      ? 'Keep built-in 5 global partner logos alongside uploaded logos'
      : activeTab === 'events'
        ? 'Show built-in archive events below custom events'
        : activeTab === 'gallery'
          ? 'Keep built-in gallery photos alongside uploaded snapshots'
          : '';

  return (
    <div className="space-y-6">
      {/* Header & Tabs */}
      <div className="bg-white rounded-[2rem] border border-border/60 p-5 md:p-6 shadow-sm space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-lg font-black text-secondary">Website Content Manager</h1>
            <p className="text-xs text-text-muted mt-0.5">
              Upload sliding partner logos and update Events &amp; Updates, Community Stories, and
              Gallery Snapshots directly on the live website.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="tx-btn tx-btn-outline px-4 py-2.5 text-xs"
            >
              <ExternalLink size={14} /> View Live Website
            </a>
            {!isReadOnly && (
              <button
                id="cms-add-item-btn"
                type="button"
                onClick={openNewModal}
                className="tx-btn tx-btn-primary px-4 py-2.5 text-xs cursor-pointer"
              >
                <Plus size={15} />
                <span>
                  {activeTab === 'partners'
                    ? 'Upload Partner Logo'
                    : activeTab === 'events'
                      ? 'Add Event / Update'
                      : activeTab === 'stories'
                        ? 'Add Community Story'
                        : 'Upload Gallery Photo'}
                </span>
              </button>
            )}
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {CMS_TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                id={`cms-tab-${tab.key}`}
                type="button"
                onClick={() => setActiveTab(tab.key)}
                className={`px-4 py-2.5 rounded-xl text-xs font-black transition-all flex items-center gap-2 cursor-pointer ${
                  active
                    ? 'bg-primary text-white shadow-md shadow-primary/20'
                    : 'bg-bg-soft text-text-muted hover:text-secondary'
                }`}
              >
                <Icon size={15} />
                <span>{tab.label}</span>
                <span
                  className={`px-1.5 py-0.5 rounded-full text-[10px] ${
                    active ? 'bg-white/20 text-white' : 'bg-white text-secondary'
                  }`}
                >
                  {counts[tab.key]}
                </span>
              </button>
            );
          })}
        </div>

        {defaultSettingKey && (
          <div className="flex items-center justify-between gap-3 pt-3 border-t border-border/50">
            <p className="text-xs font-bold text-text-muted">{defaultSettingLabel}</p>
            <button
              type="button"
              disabled={isReadOnly}
              onClick={() => handleToggleSetting(defaultSettingKey)}
              className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors cursor-pointer disabled:opacity-50 ${
                settings[defaultSettingKey] ? 'bg-primary' : 'bg-slate-300'
              }`}
              aria-pressed={settings[defaultSettingKey]}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${
                  settings[defaultSettingKey] ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        )}
      </div>

      {/* Main Content Area */}
      {loading ? (
        <div className="bg-white rounded-[2rem] border border-border/60 py-20 flex flex-col items-center justify-center gap-2">
          <Loader2 size={28} className="animate-spin text-primary" />
          <p className="text-xs font-bold text-text-muted">Loading website content...</p>
        </div>
      ) : (
        <>
          {/* 1. PARTNER LOGOS TAB */}
          {activeTab === 'partners' && (
            <div className="bg-white rounded-[2rem] border border-border/60 p-6 shadow-sm space-y-5">
              {partners.length === 0 ? (
                <div className="py-12 text-center space-y-2">
                  <Building2 size={36} className="text-emerald-300 mx-auto" />
                  <p className="text-sm font-black text-secondary">No custom partner logos uploaded yet</p>
                  <p className="text-xs text-text-muted max-w-md mx-auto">
                    Upload partner or school logos here and they will automatically appear in the
                    sliding Partner Logos Marquee on both the Home and About pages.
                  </p>
                </div>
              ) : (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {partners.map((p) => (
                    <div
                      key={p.id}
                      className={`rounded-2xl border p-4 flex flex-col justify-between gap-4 transition-all ${
                        p.isActive ? 'bg-white border-border/80' : 'bg-slate-50 border-slate-200 opacity-70'
                      }`}
                    >
                      <div className="space-y-3">
                        <div className="h-24 rounded-xl bg-bg-soft border border-border/60 flex items-center justify-center p-3">
                          <img
                            src={p.logoUrl}
                            alt={p.name}
                            className="max-h-16 max-w-full object-contain"
                          />
                        </div>
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <p className="text-xs font-black text-secondary truncate">{p.name}</p>
                            <span
                              className={`px-2 py-0.5 rounded-full text-[10px] font-black ${
                                p.isActive
                                  ? 'bg-emerald-50 text-primary-dark'
                                  : 'bg-slate-200 text-slate-600'
                              }`}
                            >
                              {p.isActive ? 'Live' : 'Hidden'}
                            </span>
                          </div>
                          {p.websiteUrl && (
                            <p className="text-[11px] text-text-muted truncate mt-0.5">
                              {p.websiteUrl}
                            </p>
                          )}
                        </div>
                      </div>

                      {!isReadOnly && (
                        <div className="flex items-center justify-between gap-2 pt-3 border-t border-border/50">
                          <button
                            type="button"
                            onClick={() => handleToggleItemActive('partners', p)}
                            className="px-2.5 py-1.5 rounded-lg bg-bg-soft hover:bg-emerald-50 text-xs font-bold text-secondary flex items-center gap-1 cursor-pointer"
                          >
                            {p.isActive ? <EyeOff size={13} /> : <Eye size={13} />}
                            <span>{p.isActive ? 'Hide' : 'Show'}</span>
                          </button>
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => setModal({ type: 'partners', data: { ...p } })}
                              className="p-1.5 rounded-lg bg-bg-soft hover:bg-emerald-50 text-secondary cursor-pointer"
                              title="Edit"
                            >
                              <PenLine size={13} />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDelete('partners', p.id, p.name)}
                              className="p-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 cursor-pointer"
                              title="Delete"
                            >
                              <Trash2 size={13} />
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* 2. EVENTS & UPDATES TAB */}
          {activeTab === 'events' && (
            <div className="bg-white rounded-[2rem] border border-border/60 p-6 shadow-sm space-y-5">
              {events.length === 0 ? (
                <div className="py-12 text-center space-y-2">
                  <Calendar size={36} className="text-emerald-300 mx-auto" />
                  <p className="text-sm font-black text-secondary">No custom events published yet</p>
                  <p className="text-xs text-text-muted max-w-md mx-auto">
                    Add upcoming championships, bootcamps, awards, or seminars here. They appear
                    first under Events &amp; Updates on the Home page.
                  </p>
                </div>
              ) : (
                <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
                  {events.map((ev) => (
                    <div
                      key={ev.id}
                      className={`rounded-2xl border overflow-hidden flex flex-col justify-between ${
                        ev.isActive ? 'bg-white border-border/80' : 'bg-slate-50 border-slate-200 opacity-70'
                      }`}
                    >
                      <div>
                        <div className="relative h-40 bg-slate-100">
                          <img
                            src={ev.imageUrl}
                            alt={ev.title}
                            className="w-full h-full object-cover block"
                          />
                          <span
                            className={`absolute top-3 right-3 px-2.5 py-0.5 rounded-full text-[10px] font-black ${
                              ev.isActive
                                ? 'bg-emerald-600 text-white'
                                : 'bg-slate-700 text-white'
                            }`}
                          >
                            {ev.isActive ? 'Live' : 'Hidden'}
                          </span>
                        </div>
                        <div className="p-4 space-y-2">
                          <div className="flex flex-wrap gap-3 text-[11px] font-bold text-text-muted">
                            <span className="inline-flex items-center gap-1">
                              <Calendar size={12} className="text-primary" /> {ev.date}
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <MapPin size={12} className="text-primary" /> {ev.location}
                            </span>
                          </div>
                          <h3 className="text-sm font-black text-secondary">{ev.title}</h3>
                          <p className="text-xs text-text-muted line-clamp-3 leading-relaxed">
                            {ev.description}
                          </p>
                        </div>
                      </div>

                      {!isReadOnly && (
                        <div className="px-4 py-3 bg-bg-soft/60 border-t border-border/50 flex items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => handleToggleItemActive('events', ev)}
                            className="px-2.5 py-1.5 rounded-lg bg-white hover:bg-emerald-50 text-xs font-bold text-secondary flex items-center gap-1 border border-border/60 cursor-pointer"
                          >
                            {ev.isActive ? <EyeOff size={13} /> : <Eye size={13} />}
                            <span>{ev.isActive ? 'Hide' : 'Publish'}</span>
                          </button>
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => setModal({ type: 'events', data: { ...ev } })}
                              className="p-1.5 rounded-lg bg-white hover:bg-emerald-50 text-secondary border border-border/60 cursor-pointer"
                              title="Edit"
                            >
                              <PenLine size={13} />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDelete('events', ev.id, ev.title)}
                              className="p-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 cursor-pointer"
                              title="Delete"
                            >
                              <Trash2 size={13} />
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* 3. COMMUNITY STORIES TAB */}
          {activeTab === 'stories' && (
            <div className="bg-white rounded-[2rem] border border-border/60 p-6 shadow-sm space-y-5">
              {stories.length === 0 ? (
                <div className="py-12 text-center space-y-2">
                  <MessageSquareQuote size={36} className="text-emerald-300 mx-auto" />
                  <p className="text-sm font-black text-secondary">No community stories yet</p>
                  <p className="text-xs text-text-muted">
                    Add testimonials from parents, school heads, coordinators, or alumni.
                  </p>
                </div>
              ) : (
                <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
                  {stories.map((st) => (
                    <div
                      key={st.id}
                      className={`rounded-2xl border p-5 flex flex-col justify-between gap-4 ${
                        st.isActive ? 'bg-white border-border/80' : 'bg-slate-50 border-slate-200 opacity-70'
                      }`}
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-primary-dark text-[10px] font-black uppercase tracking-wider">
                            {st.category}
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-black ${
                              st.isActive
                                ? 'bg-emerald-50 text-primary-dark'
                                : 'bg-slate-200 text-slate-600'
                            }`}
                          >
                            {st.isActive ? 'Live' : 'Hidden'}
                          </span>
                        </div>
                        <p className="text-xs font-semibold text-secondary leading-relaxed">
                          &ldquo;{st.quote}&rdquo;
                        </p>
                        <div className="pt-2 border-t border-border/40">
                          <p className="text-xs font-black text-secondary">{st.author}</p>
                          <p className="text-[11px] text-text-muted">{st.role}</p>
                        </div>
                      </div>

                      {!isReadOnly && (
                        <div className="flex items-center justify-between gap-2 pt-3 border-t border-border/50">
                          <button
                            type="button"
                            onClick={() => handleToggleItemActive('stories', st)}
                            className="px-2.5 py-1.5 rounded-lg bg-bg-soft hover:bg-emerald-50 text-xs font-bold text-secondary flex items-center gap-1 cursor-pointer"
                          >
                            {st.isActive ? <EyeOff size={13} /> : <Eye size={13} />}
                            <span>{st.isActive ? 'Hide' : 'Show'}</span>
                          </button>
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => setModal({ type: 'stories', data: { ...st } })}
                              className="p-1.5 rounded-lg bg-bg-soft hover:bg-emerald-50 text-secondary cursor-pointer"
                              title="Edit"
                            >
                              <PenLine size={13} />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDelete('stories', st.id, st.author)}
                              className="p-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 cursor-pointer"
                              title="Delete"
                            >
                              <Trash2 size={13} />
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* 4. GALLERY SNAPSHOTS TAB */}
          {activeTab === 'gallery' && (
            <div className="bg-white rounded-[2rem] border border-border/60 p-6 shadow-sm space-y-5">
              {gallery.length === 0 ? (
                <div className="py-12 text-center space-y-2">
                  <ImageIcon size={36} className="text-emerald-300 mx-auto" />
                  <p className="text-sm font-black text-secondary">No custom gallery snapshots uploaded yet</p>
                  <p className="text-xs text-text-muted max-w-md mx-auto">
                    Upload photos from bootcamps, labs, or competitions and choose whether they
                    appear on the Home page, About page, or both.
                  </p>
                </div>
              ) : (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {gallery.map((g) => (
                    <div
                      key={g.id}
                      className={`rounded-2xl border overflow-hidden flex flex-col justify-between ${
                        g.isActive ? 'bg-white border-border/80' : 'bg-slate-50 border-slate-200 opacity-70'
                      }`}
                    >
                      <div>
                        <div className="relative aspect-[4/3] bg-slate-100">
                          <img
                            src={g.imageUrl}
                            alt={g.caption}
                            className="w-full h-full object-cover block"
                          />
                          <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-secondary/85 text-white text-[10px] font-black">
                            {PLACEMENT_LABELS[g.placement] || 'Home & About'}
                          </span>
                        </div>
                        <div className="p-3.5">
                          <p className="text-xs font-bold text-secondary line-clamp-2">{g.caption}</p>
                        </div>
                      </div>

                      {!isReadOnly && (
                        <div className="px-3.5 py-2.5 bg-bg-soft/60 border-t border-border/50 flex items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => handleToggleItemActive('gallery', g)}
                            className="px-2.5 py-1 rounded-lg bg-white hover:bg-emerald-50 text-[11px] font-bold text-secondary flex items-center gap-1 border border-border/60 cursor-pointer"
                          >
                            {g.isActive ? <EyeOff size={12} /> : <Eye size={12} />}
                            <span>{g.isActive ? 'Hide' : 'Show'}</span>
                          </button>
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => setModal({ type: 'gallery', data: { ...g } })}
                              className="p-1.5 rounded-lg bg-white hover:bg-emerald-50 text-secondary border border-border/60 cursor-pointer"
                              title="Edit"
                            >
                              <PenLine size={12} />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDelete('gallery', g.id, g.caption)}
                              className="p-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 cursor-pointer"
                              title="Delete"
                            >
                              <Trash2 size={12} />
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </>
      )}

      {/* Create / Edit Modal */}
      {modal && (
        <div className="fixed inset-0 z-[130] bg-secondary/45 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-xl rounded-[2rem] shadow-2xl border border-border overflow-hidden max-h-[90vh] flex flex-col">
            <div className="px-6 py-5 border-b border-border/60 flex items-center justify-between">
              <h2 className="text-base font-black text-secondary">
                {modal.data.id ? 'Edit' : 'Add'}{' '}
                {modal.type === 'partners'
                  ? 'Partner Logo'
                  : modal.type === 'events'
                    ? 'Event / Update'
                    : modal.type === 'stories'
                      ? 'Community Story'
                      : 'Gallery Snapshot'}
              </h2>
              <button
                type="button"
                onClick={() => setModal(null)}
                className="p-2 rounded-xl hover:bg-bg-soft text-text-muted cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSaveModal} className="p-6 overflow-y-auto space-y-4">
              {modal.type === 'partners' && (
                <>
                  <ImageUploader
                    label="Partner Logo Image *"
                    value={modal.data.logoUrl}
                    onChange={(url) =>
                      setModal((m) => ({ ...m, data: { ...m.data, logoUrl: url } }))
                    }
                    category="partner"
                    disabled={saving}
                  />
                  <div>
                    <label className="block text-[11px] font-black uppercase tracking-wider text-text-muted mb-1">
                      Partner / School Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={modal.data.name}
                      onChange={(e) =>
                        setModal((m) => ({ ...m, data: { ...m.data, name: e.target.value } }))
                      }
                      placeholder="e.g. Jaypecstar Academy"
                      className="w-full bg-bg-soft border border-border rounded-xl px-4 py-2.5 text-xs font-semibold outline-none focus:border-primary"
                    />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-black uppercase tracking-wider text-text-muted mb-1">
                        Website URL (Optional)
                      </label>
                      <input
                        type="url"
                        value={modal.data.websiteUrl}
                        onChange={(e) =>
                          setModal((m) => ({
                            ...m,
                            data: { ...m.data, websiteUrl: e.target.value },
                          }))
                        }
                        placeholder="https://..."
                        className="w-full bg-bg-soft border border-border rounded-xl px-4 py-2.5 text-xs font-semibold outline-none focus:border-primary"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-black uppercase tracking-wider text-text-muted mb-1">
                        Display Order
                      </label>
                      <input
                        type="number"
                        value={modal.data.sortOrder}
                        onChange={(e) =>
                          setModal((m) => ({
                            ...m,
                            data: { ...m.data, sortOrder: Number(e.target.value) || 0 },
                          }))
                        }
                        className="w-full bg-bg-soft border border-border rounded-xl px-4 py-2.5 text-xs font-semibold outline-none focus:border-primary"
                      />
                    </div>
                  </div>
                </>
              )}

              {modal.type === 'events' && (
                <>
                  <ImageUploader
                    label="Event Cover Photo *"
                    value={modal.data.imageUrl}
                    onChange={(url) =>
                      setModal((m) => ({ ...m, data: { ...m.data, imageUrl: url } }))
                    }
                    category="event"
                    disabled={saving}
                  />
                  <div>
                    <label className="block text-[11px] font-black uppercase tracking-wider text-text-muted mb-1">
                      Event Title *
                    </label>
                    <input
                      type="text"
                      required
                      value={modal.data.title}
                      onChange={(e) =>
                        setModal((m) => ({ ...m, data: { ...m.data, title: e.target.value } }))
                      }
                      placeholder="e.g. Abuja National Robotics Qualifier 2027"
                      className="w-full bg-bg-soft border border-border rounded-xl px-4 py-2.5 text-xs font-semibold outline-none focus:border-primary"
                    />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-black uppercase tracking-wider text-text-muted mb-1">
                        Date / Window *
                      </label>
                      <input
                        type="text"
                        required
                        value={modal.data.date}
                        onChange={(e) =>
                          setModal((m) => ({ ...m, data: { ...m.data, date: e.target.value } }))
                        }
                        placeholder="e.g. August 14–16, 2027"
                        className="w-full bg-bg-soft border border-border rounded-xl px-4 py-2.5 text-xs font-semibold outline-none focus:border-primary"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-black uppercase tracking-wider text-text-muted mb-1">
                        Location *
                      </label>
                      <input
                        type="text"
                        required
                        value={modal.data.location}
                        onChange={(e) =>
                          setModal((m) => ({
                            ...m,
                            data: { ...m.data, location: e.target.value },
                          }))
                        }
                        placeholder="e.g. Abuja, Nigeria"
                        className="w-full bg-bg-soft border border-border rounded-xl px-4 py-2.5 text-xs font-semibold outline-none focus:border-primary"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[11px] font-black uppercase tracking-wider text-text-muted mb-1">
                      Description *
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={modal.data.description}
                      onChange={(e) =>
                        setModal((m) => ({
                          ...m,
                          data: { ...m.data, description: e.target.value },
                        }))
                      }
                      placeholder="Short summary of the event, bootcamp, or announcement..."
                      className="w-full bg-bg-soft border border-border rounded-xl px-4 py-2.5 text-xs font-semibold outline-none focus:border-primary resize-y"
                    />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-black uppercase tracking-wider text-text-muted mb-1">
                        Optional Link (/popup or https://...)
                      </label>
                      <input
                        type="text"
                        value={modal.data.linkUrl}
                        onChange={(e) =>
                          setModal((m) => ({ ...m, data: { ...m.data, linkUrl: e.target.value } }))
                        }
                        placeholder="e.g. /popup"
                        className="w-full bg-bg-soft border border-border rounded-xl px-4 py-2.5 text-xs font-semibold outline-none focus:border-primary"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-black uppercase tracking-wider text-text-muted mb-1">
                        Display Order
                      </label>
                      <input
                        type="number"
                        value={modal.data.sortOrder}
                        onChange={(e) =>
                          setModal((m) => ({
                            ...m,
                            data: { ...m.data, sortOrder: Number(e.target.value) || 0 },
                          }))
                        }
                        className="w-full bg-bg-soft border border-border rounded-xl px-4 py-2.5 text-xs font-semibold outline-none focus:border-primary"
                      />
                    </div>
                  </div>
                </>
              )}

              {modal.type === 'stories' && (
                <>
                  <div className="grid sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-black uppercase tracking-wider text-text-muted mb-1">
                        Author Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={modal.data.author}
                        onChange={(e) =>
                          setModal((m) => ({ ...m, data: { ...m.data, author: e.target.value } }))
                        }
                        placeholder="e.g. Mrs. Adebayo"
                        className="w-full bg-bg-soft border border-border rounded-xl px-4 py-2.5 text-xs font-semibold outline-none focus:border-primary"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-black uppercase tracking-wider text-text-muted mb-1">
                        Role &amp; City *
                      </label>
                      <input
                        type="text"
                        required
                        value={modal.data.role}
                        onChange={(e) =>
                          setModal((m) => ({ ...m, data: { ...m.data, role: e.target.value } }))
                        }
                        placeholder="e.g. Parent · Abuja"
                        className="w-full bg-bg-soft border border-border rounded-xl px-4 py-2.5 text-xs font-semibold outline-none focus:border-primary"
                      />
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-black uppercase tracking-wider text-text-muted mb-1">
                        Category Tag *
                      </label>
                      <input
                        type="text"
                        required
                        value={modal.data.category}
                        onChange={(e) =>
                          setModal((m) => ({
                            ...m,
                            data: { ...m.data, category: e.target.value },
                          }))
                        }
                        placeholder="e.g. School Tech Centre, TX RoboClub"
                        className="w-full bg-bg-soft border border-border rounded-xl px-4 py-2.5 text-xs font-semibold outline-none focus:border-primary"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-black uppercase tracking-wider text-text-muted mb-1">
                        Display Order
                      </label>
                      <input
                        type="number"
                        value={modal.data.sortOrder}
                        onChange={(e) =>
                          setModal((m) => ({
                            ...m,
                            data: { ...m.data, sortOrder: Number(e.target.value) || 0 },
                          }))
                        }
                        className="w-full bg-bg-soft border border-border rounded-xl px-4 py-2.5 text-xs font-semibold outline-none focus:border-primary"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[11px] font-black uppercase tracking-wider text-text-muted mb-1">
                      Community Story / Quote *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={modal.data.quote}
                      onChange={(e) =>
                        setModal((m) => ({ ...m, data: { ...m.data, quote: e.target.value } }))
                      }
                      placeholder="Write the testimonial or community impact quote..."
                      className="w-full bg-bg-soft border border-border rounded-xl px-4 py-2.5 text-xs font-semibold outline-none focus:border-primary resize-y"
                    />
                  </div>
                </>
              )}

              {modal.type === 'gallery' && (
                <>
                  <ImageUploader
                    label="Gallery Snapshot Photo *"
                    value={modal.data.imageUrl}
                    onChange={(url) =>
                      setModal((m) => ({ ...m, data: { ...m.data, imageUrl: url } }))
                    }
                    category="gallery"
                    disabled={saving}
                  />
                  <div>
                    <label className="block text-[11px] font-black uppercase tracking-wider text-text-muted mb-1">
                      Photo Caption / Description *
                    </label>
                    <input
                      type="text"
                      required
                      value={modal.data.caption}
                      onChange={(e) =>
                        setModal((m) => ({ ...m, data: { ...m.data, caption: e.target.value } }))
                      }
                      placeholder="e.g. Saturday Robotics & AI Bootcamp cohort in Abuja"
                      className="w-full bg-bg-soft border border-border rounded-xl px-4 py-2.5 text-xs font-semibold outline-none focus:border-primary"
                    />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-black uppercase tracking-wider text-text-muted mb-1">
                        Show On Page
                      </label>
                      <select
                        value={modal.data.placement}
                        onChange={(e) =>
                          setModal((m) => ({
                            ...m,
                            data: { ...m.data, placement: e.target.value },
                          }))
                        }
                        className="w-full bg-bg-soft border border-border rounded-xl px-4 py-2.5 text-xs font-semibold outline-none focus:border-primary"
                      >
                        <option value="both">Both Home &amp; About</option>
                        <option value="home">Home Page Only</option>
                        <option value="about">About Page Only</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] font-black uppercase tracking-wider text-text-muted mb-1">
                        Display Order
                      </label>
                      <input
                        type="number"
                        value={modal.data.sortOrder}
                        onChange={(e) =>
                          setModal((m) => ({
                            ...m,
                            data: { ...m.data, sortOrder: Number(e.target.value) || 0 },
                          }))
                        }
                        className="w-full bg-bg-soft border border-border rounded-xl px-4 py-2.5 text-xs font-semibold outline-none focus:border-primary"
                      />
                    </div>
                  </div>
                </>
              )}

              <label className="inline-flex items-center gap-2.5 text-xs font-bold text-secondary cursor-pointer pt-1">
                <input
                  type="checkbox"
                  checked={Boolean(modal.data.isActive)}
                  onChange={(e) =>
                    setModal((m) => ({ ...m, data: { ...m.data, isActive: e.target.checked } }))
                  }
                  className="rounded accent-primary w-4 h-4"
                />
                <span>Publish immediately on live website</span>
              </label>

              <div className="pt-4 border-t border-border/60 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setModal(null)}
                  className="px-4 py-2.5 rounded-xl bg-bg-soft text-xs font-bold text-secondary hover:bg-slate-200 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="tx-btn tx-btn-primary px-5 py-2.5 text-xs cursor-pointer"
                >
                  {saving ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
                  <span>{saving ? 'Saving...' : 'Save & Publish'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default PortalCms;
