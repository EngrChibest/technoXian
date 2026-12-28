const API_BASE = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/+$/, '');

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Submits any TechnoXian form payload to the domain's PHP + MySQL API.
 *
 * @param {string} formType - One of: tech_centre, roboclub, nxr_lab, corporate, volunteer, wrc, contact, newsletter
 * @param {Record<string, any>} data - Form fields
 * @param {string} [honeypot] - Optional hidden spam trap value
 * @returns {Promise<{ok: boolean, message: string, id?: number, errors?: Record<string, string>}>}
 */
export async function submitFormToDatabase(formType, data, honeypot = '') {
  const endpoint = `${API_BASE}/api/submit.php`;

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        formType,
        data,
        website: honeypot,
      }),
    });

    const contentType = response.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      return {
        ok: false,
        message:
          'Unable to reach the database server. Please ensure the site is deployed on PHP hosting with api/config.php configured.',
      };
    }

    const result = await response.json();

    if (!response.ok || !result.success) {
      return {
        ok: false,
        message: result.message || 'Submission failed. Please check your entries and try again.',
        errors: result.errors || {},
      };
    }

    return {
      ok: true,
      id: result.id,
      message: result.message || 'Thank you! Your submission has been received.',
    };
  } catch (err) {
    return {
      ok: false,
      message: 'Network error while submitting the form. Please check your connection and try again.',
    };
  }
}
