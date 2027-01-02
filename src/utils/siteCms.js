import { useEffect, useState } from 'react';

const API_BASE = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/+$/, '');

let cachedPublicCms = null;
let inflightPublicCms = null;

export function clearPublicCmsCache() {
  cachedPublicCms = null;
  inflightPublicCms = null;
}

async function cmsRequest(path, options = {}) {
  const { method = 'GET', body, formData } = options;
  const endpoint = `${API_BASE}${path}`;

  try {
    const response = await fetch(endpoint, {
      method,
      credentials: 'include',
      headers: {
        ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}),
        Accept: 'application/json',
      },
      ...(formData ? { body: formData } : body !== undefined ? { body: JSON.stringify(body) } : {}),
    });

    const contentType = response.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      return {
        ok: false,
        status: response.status,
        message: 'Unable to reach the Website Content Manager server.',
      };
    }

    const data = await response.json();
    if (!response.ok || !data.success) {
      return {
        ok: false,
        status: response.status,
        message: data.message || 'Request failed. Please try again.',
        data,
      };
    }

    return {
      ok: true,
      status: response.status,
      ...data,
    };
  } catch (err) {
    return {
      ok: false,
      status: 0,
      message: 'Network error while contacting the Website Content Manager.',
    };
  }
}

export const cmsApi = {
  getPublicContent: async (force = false) => {
    if (!force && cachedPublicCms) {
      return cachedPublicCms;
    }
    if (!force && inflightPublicCms) {
      return inflightPublicCms;
    }
    inflightPublicCms = cmsRequest('/api/cms.php?action=public_content').then((res) => {
      if (res.ok) {
        cachedPublicCms = res;
      }
      inflightPublicCms = null;
      return res;
    });
    return inflightPublicCms;
  },

  getAdminContent: () => cmsRequest('/api/cms.php?action=admin_content'),

  uploadImage: (file, category = 'media') => {
    const fd = new FormData();
    fd.append('image', file);
    fd.append('category', category);
    return cmsRequest('/api/cms.php?action=upload_image', {
      method: 'POST',
      formData: fd,
    });
  },

  savePartner: async (payload) => {
    const res = await cmsRequest('/api/cms.php?action=save_partner', { method: 'POST', body: payload });
    if (res.ok) clearPublicCmsCache();
    return res;
  },
  deletePartner: async (id) => {
    const res = await cmsRequest('/api/cms.php?action=delete_partner', { method: 'POST', body: { id } });
    if (res.ok) clearPublicCmsCache();
    return res;
  },

  saveEvent: async (payload) => {
    const res = await cmsRequest('/api/cms.php?action=save_event', { method: 'POST', body: payload });
    if (res.ok) clearPublicCmsCache();
    return res;
  },
  deleteEvent: async (id) => {
    const res = await cmsRequest('/api/cms.php?action=delete_event', { method: 'POST', body: { id } });
    if (res.ok) clearPublicCmsCache();
    return res;
  },

  saveStory: async (payload) => {
    const res = await cmsRequest('/api/cms.php?action=save_story', { method: 'POST', body: payload });
    if (res.ok) clearPublicCmsCache();
    return res;
  },
  deleteStory: async (id) => {
    const res = await cmsRequest('/api/cms.php?action=delete_story', { method: 'POST', body: { id } });
    if (res.ok) clearPublicCmsCache();
    return res;
  },

  saveGallery: async (payload) => {
    const res = await cmsRequest('/api/cms.php?action=save_gallery', { method: 'POST', body: payload });
    if (res.ok) clearPublicCmsCache();
    return res;
  },
  deleteGallery: async (id) => {
    const res = await cmsRequest('/api/cms.php?action=delete_gallery', { method: 'POST', body: { id } });
    if (res.ok) clearPublicCmsCache();
    return res;
  },

  saveSettings: async (payload) => {
    const res = await cmsRequest('/api/cms.php?action=save_cms_settings', { method: 'POST', body: payload });
    if (res.ok) clearPublicCmsCache();
    return res;
  },
};

const EMPTY_CMS = {
  loaded: false,
  settings: {
    includeDefaultPartners: true,
    includeDefaultEvents: true,
    includeDefaultGallery: true,
  },
  partners: [],
  events: [],
  stories: [],
  gallery: [],
};

/**
 * Shared React hook for public website pages to read live CMS content
 * (Partner Logos, Events & Updates, Community Stories, Gallery Snapshots)
 * with graceful fallback to built-in defaults.
 */
export function usePublicSiteCms() {
  const [state, setState] = useState(() =>
    cachedPublicCms
      ? {
          loaded: true,
          settings: cachedPublicCms.settings || EMPTY_CMS.settings,
          partners: cachedPublicCms.partners || [],
          events: cachedPublicCms.events || [],
          stories: cachedPublicCms.stories || [],
          gallery: cachedPublicCms.gallery || [],
        }
      : EMPTY_CMS
  );

  useEffect(() => {
    let active = true;
    cmsApi.getPublicContent().then((res) => {
      if (!active) return;
      if (res.ok) {
        setState({
          loaded: true,
          settings: res.settings || EMPTY_CMS.settings,
          partners: res.partners || [],
          events: res.events || [],
          stories: res.stories || [],
          gallery: res.gallery || [],
        });
      } else {
        setState((prev) => ({ ...prev, loaded: true }));
      }
    });
    return () => {
      active = false;
    };
  }, []);

  return state;
}
