import { API_BASE_URL } from './api';

export interface UploadResponse {
  url: string;
  relativeUrl: string;
  fileName: string;
  originalName: string;
  folder: string;
  size: number;
  extension: string;
}

export const uploadService = {
  /**
   * Upload single image from device to backend wwwroot/uploads/{folder}
   */
  uploadImage: async (
    file: File,
    folder: 'products' | 'categories' | 'collections' | 'reviews' | 'avatars' | 'general' = 'general'
  ): Promise<UploadResponse> => {
    const formData = new FormData();
    formData.append('file', file);

    const baseUrl = API_BASE_URL.replace(/\/api$/, '');
    const endpoint = `${API_BASE_URL}/uploads/image?folder=${encodeURIComponent(folder)}`;

    const response = await fetch(endpoint, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      let errorMsg = `Upload failed with status ${response.status}`;
      try {
        const errorJson = await response.json();
        if (errorJson.message) errorMsg = errorJson.message;
      } catch {}
      throw new Error(errorMsg);
    }

    const data = await response.json();
    // Normalize absolute URL if needed
    if (data.relativeUrl && !data.url.startsWith('http')) {
      data.url = `${baseUrl}${data.relativeUrl}`;
    }
    return data;
  },

  /**
   * Upload multiple images from device to backend wwwroot/uploads/{folder}
   */
  uploadMultipleImages: async (
    files: File[],
    folder: 'products' | 'categories' | 'collections' | 'reviews' | 'avatars' | 'general' = 'products'
  ): Promise<UploadResponse[]> => {
    const formData = new FormData();
    files.forEach((f) => formData.append('files', f));

    const baseUrl = API_BASE_URL.replace(/\/api$/, '');
    const endpoint = `${API_BASE_URL}/uploads/multiple?folder=${encodeURIComponent(folder)}`;

    const response = await fetch(endpoint, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      let errorMsg = `Upload failed with status ${response.status}`;
      try {
        const errorJson = await response.json();
        if (errorJson.message) errorMsg = errorJson.message;
      } catch {}
      throw new Error(errorMsg);
    }

    const data = await response.json();
    return (data.items || []).map((item: any) => ({
      ...item,
      url: item.url.startsWith('http') ? item.url : `${baseUrl}${item.relativeUrl}`,
    }));
  },
};
