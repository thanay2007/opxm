import axios from 'axios';

/**
 * YouTube Data API Service
 * 
 * Searches for music videos on YouTube and provides links.
 * The YouTube Data API v3 is simpler - just needs an API key.
 */

class YouTubeService {
  constructor() {
    this.apiKey = import.meta.env.VITE_YOUTUBE_API_KEY;
    this.baseUrl = 'https://www.googleapis.com/youtube/v3';
  }

  /**
   * Search for a music video on YouTube
   * @param {string} songTitle - Song title
   * @param {string} artistName - Artist name
   * @returns {Promise<Object>} - Video details with link and thumbnail
   */
  async searchVideo(songTitle, artistName) {
    try {
      if (!this.apiKey) {
        throw new Error('YouTube API key not configured');
      }

      // Search query: "Song Title Artist Name official video"
      const query = encodeURIComponent(`${songTitle} ${artistName} official video`);

      const response = await axios.get(
        `${this.baseUrl}/search`,
        {
          params: {
            part: 'snippet',
            q: query,
            type: 'video',
            videoCategoryId: '10', // Music category
            maxResults: 1,
            key: this.apiKey,
          }
        }
      );

      if (response.data.items.length > 0) {
        const video = response.data.items[0];
        return {
          videoId: video.id.videoId,
          videoUrl: `https://www.youtube.com/watch?v=${video.id.videoId}`,
          thumbnail: video.snippet.thumbnails.high.url,
          channelTitle: video.snippet.channelTitle,
          publishedAt: video.snippet.publishedAt,
        };
      }

      return null;
    } catch (error) {
      console.error('YouTube search error:', error);
      return null;
    }
  }

  /**
   * Get video statistics (views, likes)
   * @param {string} videoId - YouTube video ID
   * @returns {Promise<Object>} - Video statistics
   */
  async getVideoStats(videoId) {
    try {
      const response = await axios.get(
        `${this.baseUrl}/videos`,
        {
          params: {
            part: 'statistics',
            id: videoId,
            key: this.apiKey,
          }
        }
      );

      if (response.data.items.length > 0) {
        const stats = response.data.items[0].statistics;
        return {
          views: parseInt(stats.viewCount),
          likes: parseInt(stats.likeCount),
        };
      }

      return null;
    } catch (error) {
      console.error('Failed to get video stats:', error);
      return null;
    }
  }
}

export default new YouTubeService();
