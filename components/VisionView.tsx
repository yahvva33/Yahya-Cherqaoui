import React, { useState, useRef } from 'react';
import { Upload, Image as ImageIcon, Loader2, X, Sparkles, Send } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { analyzeImage } from '../services/geminiService';

const VisionView: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [mimeType, setMimeType] = useState<string>('');
  const [prompt, setPrompt] = useState('');
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        // Strip the data URL prefix to get raw base64
        const rawBase64 = base64String.split(',')[1];
        
        // Create a temporary image to get dimensions for display if needed, 
        // but for now we just store the data
        setSelectedImage(rawBase64);
        setMimeType(file.type);
        setResult(null); // Clear previous result
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = async () => {
    if (!selectedImage || loading) return;

    setLoading(true);
    setResult(null);

    try {
      const analysisText = await analyzeImage(selectedImage, mimeType, prompt);
      setResult(analysisText);
    } catch (error) {
      setResult("Error analyzing image. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const clearImage = () => {
    setSelectedImage(null);
    setMimeType('');
    setResult(null);
    setPrompt('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="h-full flex flex-col lg:flex-row gap-4">
      {/* Left Panel: Image Input */}
      <div className="flex-1 bg-zinc-900 rounded-2xl border border-zinc-800 p-6 flex flex-col">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold text-white flex items-center gap-2">
            <ImageIcon size={20} className="text-indigo-400" />
            Input Image
          </h2>
          {selectedImage && (
            <button 
              onClick={clearImage}
              className="text-zinc-400 hover:text-red-400 transition-colors"
            >
              <X size={20} />
            </button>
          )}
        </div>

        <div className="flex-1 flex flex-col gap-4">
          {!selectedImage ? (
            <div 
              onClick={() => fileInputRef.current?.click()}
              className="flex-1 border-2 border-dashed border-zinc-700 rounded-xl bg-zinc-900/50 hover:bg-zinc-800/50 hover:border-indigo-500/50 transition-all cursor-pointer flex flex-col items-center justify-center gap-4 group"
            >
              <div className="w-16 h-16 rounded-full bg-zinc-800 group-hover:bg-zinc-700 flex items-center justify-center transition-colors">
                <Upload size={24} className="text-zinc-400 group-hover:text-indigo-400" />
              </div>
              <div className="text-center">
                <p className="text-zinc-300 font-medium">Click to upload image</p>
                <p className="text-zinc-500 text-sm mt-1">Supports JPG, PNG, WEBP</p>
              </div>
            </div>
          ) : (
            <div className="flex-1 relative rounded-xl overflow-hidden bg-zinc-950 border border-zinc-800 flex items-center justify-center">
              <img 
                src={`data:${mimeType};base64,${selectedImage}`} 
                alt="Upload preview" 
                className="max-h-full max-w-full object-contain"
              />
            </div>
          )}
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileSelect} 
            accept="image/*" 
            className="hidden" 
          />

          <div className="flex gap-2">
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Ask something about this image..."
              className="flex-1 bg-zinc-800 border-zinc-700 text-white placeholder-zinc-500 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
              onKeyDown={(e) => e.key === 'Enter' && handleAnalyze()}
            />
            <button
              onClick={handleAnalyze}
              disabled={!selectedImage || loading}
              className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-xl px-6 py-2 font-medium transition-colors flex items-center gap-2"
            >
              {loading ? <Loader2 size={20} className="animate-spin" /> : <Sparkles size={20} />}
              Analyze
            </button>
          </div>
        </div>
      </div>

      {/* Right Panel: Analysis Result */}
      <div className="flex-1 bg-zinc-900 rounded-2xl border border-zinc-800 flex flex-col overflow-hidden">
        <div className="p-4 border-b border-zinc-800 bg-zinc-900/50 backdrop-blur-sm">
          <h2 className="text-lg font-semibold text-white">Analysis Result</h2>
        </div>
        <div className="flex-1 overflow-y-auto p-6">
          {loading ? (
            <div className="h-full flex flex-col items-center justify-center text-zinc-500 gap-4">
              <Loader2 size={32} className="animate-spin text-indigo-500" />
              <p className="animate-pulse">Analyzing visual data...</p>
            </div>
          ) : result ? (
             <div className="prose prose-invert prose-zinc max-w-none">
                <ReactMarkdown>{result}</ReactMarkdown>
             </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-zinc-600">
              <Sparkles size={48} className="mb-4 opacity-20" />
              <p>Upload an image and prompt to start analysis</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default VisionView;