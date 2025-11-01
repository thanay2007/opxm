import axios from 'axios';
import CryptoJS from 'crypto-js';

/**
 * ACRCloud Recognition Service
 * 
 * ACRCloud is like the brain that "listens" to audio and identifies songs.
 * It works by creating an audio "fingerprint" - a unique pattern of the song.
 * 
 * How it works:
 * 1. You send audio data to ACRCloud
 * 2. ACRCloud creates a fingerprint of your audio
 * 3. It searches millions of songs in its database
 * 4. Returns the matching song with metadata
 */

class RecognitionService {
  constructor() {
    // These will be set from environment variables
    // You'll need to create a free account at acrcloud.com
    this.host = import.meta.env.VITE_ACRCLOUD_HOST;
    this.accessKey = import.meta.env.VITE_ACRCLOUD_ACCESS_KEY;
    this.accessSecret = import.meta.env.VITE_ACRCLOUD_ACCESS_SECRET;
  }

  /**
   * Generate signature for ACRCloud API authentication
   * This creates a secure signature using HMAC-SHA1 encryption
   */
  generateSignature(timestamp) {
    const stringToSign = [
      'POST',
      '/v1/identify',
      this.accessKey,
      'audio',
      '1',
      timestamp
    ].join('\n');

    return CryptoJS.HmacSHA1(stringToSign, this.accessSecret).toString(CryptoJS.enc.Base64);
  }

  /**
   * Recognize song from audio blob
   * @param {Blob} audioBlob - Recorded audio data
   * @returns {Promise<Object>} - Song information or null
   */
  async recognizeSong(audioBlob) {
    try {
      if (!this.host || !this.accessKey || !this.accessSecret) {
        throw new Error('ACRCloud credentials not configured. Please check your .env file.');
      }

      const timestamp = Math.floor(Date.now() / 1000);
      const signature = this.generateSignature(timestamp);

      // Create form data with all required fields
      const formData = new FormData();
      formData.append('sample', audioBlob, 'audio.webm');
      formData.append('access_key', this.accessKey);
      formData.append('data_type', 'audio');
      formData.append('signature_version', '1');
      formData.append('signature', signature);
      formData.append('sample_bytes', audioBlob.size);
      formData.append('timestamp', timestamp);

      // Send request to ACRCloud
      const response = await axios.post(
        `https://${this.host}/v1/identify`,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
          timeout: 10000, // 10 second timeout
        }
      );

      // Parse response
      if (response.data.status.code === 0) {
        const music = response.data.metadata.music[0];
        return {
          title: music.title,
          artist: music.artists[0].name,
          album: music.album.name,
          releaseDate: music.release_date,
          duration: music.duration_ms,
          genre: music.genres?.[0]?.name || 'Unknown',
          externalIds: music.external_ids || {},
          score: music.score, // Confidence score (0-100)
        };
      } else if (response.data.status.code === 1001) {
        // No result found
        return null;
      } else {
        throw new Error(response.data.status.msg);
      }
    } catch (error) {
      console.error('Recognition error:', error);
      throw error;
    }
  }
}

export default new RecognitionService();
