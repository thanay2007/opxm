/**
 * AudioRecorder - Handles microphone access and audio recording
 * 
 * This class uses the Web Audio API to:
 * 1. Request microphone permission
 * 2. Capture audio from the microphone
 * 3. Process audio into a format suitable for recognition
 * 4. Provide audio visualization data
 */

export class AudioRecorder {
  constructor() {
    this.mediaStream = null;
    this.mediaRecorder = null;
    this.audioContext = null;
    this.analyser = null;
    this.audioChunks = [];
  }

  /**
   * Initialize the audio recorder and request microphone permission
   * @returns {Promise<boolean>} - Success status
   */
  async initialize() {
    try {
      // Request microphone access from the browser
      this.mediaStream = await navigator.mediaDevices.getUserMedia({ 
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        } 
      });

      // Create audio context for processing
      this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
      
      // Create analyser node for visualization
      this.analyser = this.audioContext.createAnalyser();
      this.analyser.fftSize = 2048; // Higher = more detailed frequency data
      
      // Connect microphone to analyser
      const source = this.audioContext.createMediaStreamSource(this.mediaStream);
      source.connect(this.analyser);

      // Setup MediaRecorder for capturing audio
      this.mediaRecorder = new MediaRecorder(this.mediaStream);
      
      this.mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          this.audioChunks.push(event.data);
        }
      };

      return true;
    } catch (error) {
      console.error('Failed to initialize audio recorder:', error);
      return false;
    }
  }

  /**
   * Start recording audio
   */
  startRecording() {
    this.audioChunks = [];
    if (this.mediaRecorder && this.mediaRecorder.state === 'inactive') {
      this.mediaRecorder.start(100); // Collect data every 100ms
    }
  }

  /**
   * Stop recording and return audio blob
   * @returns {Promise<Blob>} - Audio data as a Blob
   */
  async stopRecording() {
    return new Promise((resolve) => {
      if (this.mediaRecorder && this.mediaRecorder.state === 'recording') {
        this.mediaRecorder.onstop = () => {
          const audioBlob = new Blob(this.audioChunks, { type: 'audio/webm' });
          resolve(audioBlob);
        };
        this.mediaRecorder.stop();
      } else {
        resolve(null);
      }
    });
  }

  /**
   * Get frequency data for audio visualization
   * @returns {Uint8Array} - Array of frequency values (0-255)
   */
  getFrequencyData() {
    if (!this.analyser) return new Uint8Array(0);
    
    const bufferLength = this.analyser.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);
    this.analyser.getByteFrequencyData(dataArray);
    
    return dataArray;
  }

  /**
   * Get average volume level (0-100)
   * @returns {number} - Volume level
   */
  getVolume() {
    const data = this.getFrequencyData();
    if (data.length === 0) return 0;
    
    const sum = data.reduce((acc, val) => acc + val, 0);
    return (sum / data.length / 255) * 100;
  }

  /**
   * Clean up resources
   */
  cleanup() {
    if (this.mediaRecorder && this.mediaRecorder.state === 'recording') {
      this.mediaRecorder.stop();
    }
    
    if (this.mediaStream) {
      this.mediaStream.getTracks().forEach(track => track.stop());
    }
    
    if (this.audioContext) {
      this.audioContext.close();
    }
  }
}
