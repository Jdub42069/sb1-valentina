import React, { useState } from 'react';
import { Wand2, Instagram, Music, Image, Video, Download, Copy } from 'lucide-react';

interface GeneratedContent {
  text: string;
  imageUrl?: string;
  videoUrl?: string;
  prompt?: string;
}

export default function ContentCreator() {
  const [content, setContent] = useState<GeneratedContent>({ text: '' });
  const [platform, setPlatform] = useState('instagram');
  const [contentType, setContentType] = useState('image'); // 'image' or 'video'
  const [isGenerating, setIsGenerating] = useState(false);
  const [huggingFaceKey, setHuggingFaceKey] = useState('');

  const generateContent = async () => {
    if (!huggingFaceKey.trim()) {
      alert('Please enter your Hugging Face API key first!');
      return;
    }

    setIsGenerating(true);
    
    try {
      // Generate text content first
      const textSamples = {
        instagram: {
          image: {
            text: "Ready to find your king? 👑 Verse is where the magic happens after dark, hunty! Real men, real chemistry, real heat 🔥 Whether you want deep conversations or deeper connections... Verse delivers both 😏 Download and let's find you someone who can handle ALL of you 💅✨ #VerseApp #FindYourKing #AdultDating",
            prompt: "Fierce drag queen with rainbow makeup and crown, confident pose, neon club lighting, LGBTQ pride colors, glamorous and empowering, professional photography"
          },
          video: {
            text: "POV: You're done with boring dating apps 💅 Verse brings the HEAT and the heart! Find someone who appreciates both your mind AND your... assets 😏🔥 #VerseApp #GayDating #FindYourMatch",
            prompt: "Drag queen in sparkly outfit doing confident poses, rainbow lighting effects, club atmosphere, empowering energy, smooth transitions"
          }
        },
        tiktok: {
          image: {
            text: "Trans kings, this one's for YOU! 🏳️‍⚧️ Verse celebrates ALL beautiful souls - your journey, your truth, your fire! Find someone who sees your magic ✨ No settling, only celebrating! 💅 #TransPride #VerseApp #AuthenticLove",
            prompt: "Diverse group of attractive men including trans men, pride flags, warm lighting, inclusive and celebratory mood, modern dating app aesthetic"
          },
          video: {
            text: "Rating dating apps as a fierce queen 💅 Grindr: Just hookups ❌ Other apps: Boring ❌ Verse: Chemistry + Connection + Heat ✅🔥 Where my kings at? #VerseApp #DatingAppReview #GayTikTok",
            prompt: "Drag queen doing rating gestures, split screen showing different app logos, energetic movements, colorful background, engaging expressions"
          }
        }
      };

      const selectedContent = textSamples[platform as keyof typeof textSamples][contentType as keyof typeof textSamples.instagram];
      
      // Generate visual content
      let mediaUrl = '';
      
      if (contentType === 'image') {
        mediaUrl = await generateImage(selectedContent.prompt);
      } else {
        mediaUrl = await generateVideo(selectedContent.prompt);
      }

      setContent({
        text: selectedContent.text,
        imageUrl: contentType === 'image' ? mediaUrl : undefined,
        videoUrl: contentType === 'video' ? mediaUrl : undefined,
        prompt: selectedContent.prompt
      });

    } catch (error) {
      console.error('Content generation failed:', error);
      alert('Content generation failed. Please check your API key and try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const generateImage = async (prompt: string): Promise<string> => {
    const response = await fetch('https://api-inference.huggingface.co/models/stabilityai/stable-diffusion-xl-base-1.0', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${huggingFaceKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        inputs: prompt,
        parameters: {
          negative_prompt: "nsfw, explicit, nude, inappropriate, low quality, blurry",
          num_inference_steps: 20,
          guidance_scale: 7.5
        }
      }),
    });

    if (!response.ok) {
      throw new Error('Image generation failed');
    }

    const blob = await response.blob();
    return URL.createObjectURL(blob);
  };

  const generateVideo = async (prompt: string): Promise<string> => {
    // Using a text-to-video model (this is a placeholder - you'd use actual video generation API)
    const response = await fetch('https://api-inference.huggingface.co/models/damo-vilab/text-to-video-ms-1.7b', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${huggingFaceKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        inputs: prompt,
        parameters: {
          num_frames: 16,
          fps: 8
        }
      }),
    });

    if (!response.ok) {
      throw new Error('Video generation failed');
    }

    const blob = await response.blob();
    return URL.createObjectURL(blob);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('Content copied to clipboard!');
  };

  const downloadMedia = (url: string, filename: string) => {
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const platformIcons = {
    instagram: Instagram,
    tiktok: Music,
  };

  const PlatformIcon = platformIcons[platform as keyof typeof platformIcons];

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg">
          <Wand2 className="h-5 w-5 text-white" />
        </div>
        <h3 className="text-xl font-bold text-gray-900">AI Visual Content Creator</h3>
      </div>

      <div className="space-y-4">
        {/* API Key Input */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Hugging Face API Key</label>
          <input
            type="password"
            value={huggingFaceKey}
            onChange={(e) => setHuggingFaceKey(e.target.value)}
            placeholder="Enter your Hugging Face API key..."
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          />
          <p className="text-xs text-gray-500 mt-1">
            Get your free API key at <a href="https://huggingface.co/settings/tokens" target="_blank" rel="noopener noreferrer" className="text-purple-600 hover:underline">huggingface.co/settings/tokens</a>
          </p>
        </div>

        {/* Platform Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Platform</label>
          <div className="grid grid-cols-2 gap-2">
            {Object.entries(platformIcons).map(([key, Icon]) => (
              <button
                key={key}
                onClick={() => setPlatform(key)}
                className={`flex items-center justify-center space-x-2 p-3 rounded-lg border transition-all ${
                  platform === key
                    ? 'border-purple-500 bg-purple-50 text-purple-700'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span className="capitalize text-sm font-medium">{key}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Content Type Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Content Type</label>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => setContentType('image')}
              className={`flex items-center justify-center space-x-2 p-3 rounded-lg border transition-all ${
                contentType === 'image'
                  ? 'border-pink-500 bg-pink-50 text-pink-700'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <Image className="h-4 w-4" />
              <span className="text-sm font-medium">Image Post</span>
            </button>
            <button
              onClick={() => setContentType('video')}
              className={`flex items-center justify-center space-x-2 p-3 rounded-lg border transition-all ${
                contentType === 'video'
                  ? 'border-pink-500 bg-pink-50 text-pink-700'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <Video className="h-4 w-4" />
              <span className="text-sm font-medium">Video Post</span>
            </button>
          </div>
        </div>

        {/* Generated Content Display */}
        <div className="space-y-4">
          {/* Visual Content */}
          {(content.imageUrl || content.videoUrl) && (
            <div className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-medium text-gray-900">Generated Visual</h4>
                <button
                  onClick={() => downloadMedia(
                    content.imageUrl || content.videoUrl || '', 
                    `valentina-${platform}-${contentType}-${Date.now()}.${contentType === 'image' ? 'png' : 'mp4'}`
                  )}
                  className="flex items-center space-x-1 text-purple-600 hover:text-purple-700 text-sm"
                >
                  <Download className="h-4 w-4" />
                  <span>Download</span>
                </button>
              </div>
              
              {content.imageUrl && (
                <img 
                  src={content.imageUrl} 
                  alt="Generated content" 
                  className="w-full max-w-md mx-auto rounded-lg shadow-md"
                />
              )}
              
              {content.videoUrl && (
                <video 
                  src={content.videoUrl} 
                  controls 
                  className="w-full max-w-md mx-auto rounded-lg shadow-md"
                />
              )}
              
              {content.prompt && (
                <div className="mt-3 p-2 bg-gray-50 rounded text-xs text-gray-600">
                  <strong>Prompt:</strong> {content.prompt}
                </div>
              )}
            </div>
          )}

          {/* Text Content */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-medium text-gray-700">Caption Text</label>
              {content.text && (
                <button
                  onClick={() => copyToClipboard(content.text)}
                  className="flex items-center space-x-1 text-purple-600 hover:text-purple-700 text-sm"
                >
                  <Copy className="h-4 w-4" />
                  <span>Copy</span>
                </button>
              )}
            </div>
            <div className="relative">
              <textarea
                value={content.text}
                onChange={(e) => setContent({ ...content, text: e.target.value })}
                placeholder="Click 'Generate Content' to create Valentina-style posts with visuals..."
                className="w-full h-32 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
              />
              {isGenerating && (
                <div className="absolute inset-0 bg-white bg-opacity-80 flex items-center justify-center rounded-lg">
                  <div className="flex items-center space-x-2 text-purple-600">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-purple-600"></div>
                    <span className="text-sm font-medium">Creating fabulous content...</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-3">
          <button
            onClick={generateContent}
            disabled={isGenerating || !huggingFaceKey.trim()}
            className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Wand2 className="h-4 w-4" />
            <span>{isGenerating ? 'Generating...' : `Generate ${contentType === 'image' ? 'Image' : 'Video'} Post`}</span>
          </button>
          <button 
            disabled={!content.text}
            className="flex items-center space-x-2 px-4 py-2 border border-purple-600 text-purple-600 rounded-lg hover:bg-purple-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <PlatformIcon className="h-4 w-4" />
            <span>Ready for {platform}</span>
          </button>
        </div>

        {/* Tips */}
        <div className="mt-4 p-3 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-200">
          <h5 className="font-medium text-purple-800 mb-1">💅 Valentina's Content Tips</h5>
          <ul className="text-sm text-purple-700 space-y-1">
            <li>• Images work great for Instagram posts and stories</li>
            <li>• Videos are perfect for TikTok and Instagram Reels</li>
            <li>• All content is generated to be platform-appropriate</li>
            <li>• Download and edit further if needed, hunty! ✨</li>
          </ul>
        </div>
      </div>
    </div>
  );
}