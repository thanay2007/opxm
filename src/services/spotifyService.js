import axios from 'axios';

/**
 * Spotify API Service
 * 
 * Fetches additional song details, album art, and preview URLs from Spotify.
 * 
 * Spotify uses OAuth 2.0 authentication with Client Credentials flow:
 * 1. Get an access token using client ID and secret
 * 2. Use the token to make API requests
 * 3. Token expires after 1 hour, then refresh
 */

class SpotifyService {
  constructor() {
    this.clientId = import.meta.env.VITE_SPOTIFY_CLIENT_ID;
    this.clientSecret = import.meta.env.VITE_SPOTIFY_CLIENT_SECRET;
    this.accessToken = null;
    this.tokenExpiry = null;
  }

  /**
   * Get Spotify access token
   * This uses the Client Credentials flow - simple but can only access public data
   */
  async getAccessToken() {
    // Return existing token if still valid
    if (this.accessToken && this.tokenExpiry > Date.now()) {
      return this.accessToken;
    }

    try {
      const response = await axios.post(
        'https://accounts.spotify.com/api/token',
        'grant_type=client_credentials',
        {
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
            'Authorization': 'Basic ' + btoa(`${this.clientId}:${this.clientSecret}`)
          }
        }
      );

      this.accessToken = response.data.access_token;
      this.tokenExpiry = Date.now() + (response.data.expires_in * 1000);
      
      return this.accessToken;
    } catch (error) {
      console.error('Failed to get Spotify access token:', error);
      throw error;
    }
  }

  /**
   * Search for a track on Spotify
   * @param {string} query - Search query (e.g., "Song Title Artist Name")
   * @returns {Promise<Object>} - Track details with album art and preview
   */
  async searchTrack(songTitle, artistName) {
    try {
      const token = await this.getAccessToken();
      const query = encodeURIComponent(`${songTitle} ${artistName}`);

      const response = await axios.get(
        `https://api.spotify.com/v1/search?q=${query}&type=track&limit=1`,
        {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        }
      );

      if (response.data.tracks.items.length > 0) {
        const track = response.data.tracks.items[0];
        return {
          spotifyUrl: track.external_urls.spotify,
          previewUrl: track.preview_url, // 30-second preview
          albumArt: track.album.images[0]?.url, // Highest quality album art
          popularity: track.popularity, // 0-100 score
          spotifyId: track.id,
        };
      }

      return null;
    } catch (error) {
      console.error('Spotify search error:', error);
      return null;
    }
  }

  /**
   * Get track details by Spotify ID
   * @param {string} spotifyId - Spotify track ID from ACRCloud
   * @returns {Promise<Object>} - Detailed track information
   */
  async getTrackById(spotifyId) {
    try {
      const token = await this.getAccessToken();

      const response = await axios.get(
        `https://api.spotify.com/v1/tracks/${spotifyId}`,
        {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        }
      );

      return {
        spotifyUrl: response.data.external_urls.spotify,
        previewUrl: response.data.preview_url,
        albumArt: response.data.album.images[0]?.url,
        popularity: response.data.popularity,
        spotifyId: response.data.id,
      };
    } catch (error) {
      console.error('Failed to get Spotify track:', error);
      return null;
    }
  }
}

export default new SpotifyService();
