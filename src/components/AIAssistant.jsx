import React, { useState, useRef, useEffect } from "react";
import {
  X,
  Send,
  Settings,
  Sparkles,
  MessageCircle,
  Loader,
  Camera,
  Eye,
  Wand2,
  Plus,
  ImagePlus
} from "lucide-react";

const SmartAIAssistant = ({
  isOpen,
  onClose,
  nodes,
  theme,
  darkMode,
  onApplySuggestion,
  onCreateNode, // New: callback to create nodes
  onUpdateNode, // New: callback to update nodes
  canvasRef, // New: reference to canvas for screenshots
}) => {
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [canvasImage, setCanvasImage] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [apiSettings, setApiSettings] = useState({
    provider: "huggingface",
    apiKey: "",
    model: "meta-llama/Llama-3.2-11B-Vision-Instruct",
    enableVision: true,
    autoAnalyze: false,
  });
  const messagesEndRef = useRef(null);
  const fileInputRef = useRef(null);

  const providers = {
    huggingface: {
      name: "🤗 HuggingFace (Free)",
      models: [
        "meta-llama/Llama-3.2-11B-Vision-Instruct",
        "meta-llama/Llama-3.2-90B-Vision-Instruct",
        "microsoft/Phi-3.5-vision-instruct",
        "Qwen/Qwen2-VL-72B-Instruct",
      ],
      endpoint: "https://api-inference.huggingface.co/models",
      supportsVision: true,
      isFree: true,
    },
    ollama: {
      name: "🦙 Ollama (Local/Free)",
      models: [
        "llama3.2-vision:11b",
        "llava:13b",
        "llava:34b",
        "bakllava",
      ],
      endpoint: "http://localhost:11434/api/chat",
      supportsVision: true,
      isFree: true,
      isLocal: true,
    },
    together: {
      name: "Together AI (Free Trial)",
      models: [
        "meta-llama/Llama-3.2-11B-Vision-Instruct-Turbo",
        "meta-llama/Llama-3.2-90B-Vision-Instruct-Turbo",
        "meta-llama/Llama-Vision-Free",
      ],
      endpoint: "https://api.together.xyz/v1/chat/completions",
      supportsVision: true,
      isFree: true,
    },
    groq: {
      name: "Groq (Free)",
      models: [
        "llama-3.2-11b-vision-preview",
        "llama-3.2-90b-vision-preview",
        "llama-3.1-70b-versatile",
      ],
      endpoint: "https://api.groq.com/openai/v1/chat/completions",
      supportsVision: true,
      isFree: true,
    },
    openai: {
      name: "OpenAI",
      models: ["gpt-4-turbo", "gpt-4o", "gpt-4o-mini"],
      visionModels: ["gpt-4-turbo", "gpt-4o", "gpt-4o-mini"],
      endpoint: "https://api.openai.com/v1/chat/completions",
      supportsVision: true,
    },
    openrouter: {
      name: "OpenRouter",
      models: [
        "anthropic/claude-3.5-sonnet",
        "anthropic/claude-3-opus",
        "openai/gpt-4o",
        "google/gemini-pro-1.5",
      ],
      visionModels: [
        "anthropic/claude-3.5-sonnet",
        "anthropic/claude-3-opus",
        "openai/gpt-4o",
        "google/gemini-pro-1.5",
      ],
      endpoint: "https://openrouter.ai/api/v1/chat/completions",
      supportsVision: true,
    },
    google: {
      name: "Google AI",
      models: ["gemini-1.5-pro", "gemini-1.5-flash"],
      visionModels: ["gemini-1.5-pro", "gemini-1.5-flash"],
      endpoint: "https://generativelanguage.googleapis.com/v1beta/models",
      supportsVision: true,
    },
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const captureCanvas = async () => {
    if (!canvasRef?.current) {
      alert("Canvas reference not available");
      return null;
    }

    try {
      // Use html2canvas or native canvas screenshot
      const canvas = canvasRef.current;
      
      // If it's already a canvas element
      if (canvas instanceof HTMLCanvasElement) {
        return canvas.toDataURL("image/png");
      }
      
      // If it's a container, use html2canvas (need to import)
      // For now, we'll use a simpler approach with native screenshot API
      const html2canvas = (await import('https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/+esm')).default;
      const screenshot = await html2canvas(canvas, {
        backgroundColor: darkMode ? '#1a1a1a' : '#ffffff',
        scale: 1,
        logging: false,
      });
      
      return screenshot.toDataURL("image/png");
    } catch (error) {
      console.error("Screenshot error:", error);
      alert("Failed to capture canvas. Error: " + error.message);
      return null;
    }
  };

  const analyzeCanvas = async () => {
    setIsAnalyzing(true);
    const imageData = await captureCanvas();
    
    if (!imageData) {
      setIsAnalyzing(false);
      return;
    }

    setCanvasImage(imageData);
    
    const analysisMessage = {
      role: "user",
      content: "I've shared a screenshot of my mindmap canvas. Please analyze it and tell me: 1) What the structure looks like, 2) Any missing connections or gaps, 3) Suggestions for improvement, 4) New nodes I should consider adding.",
      hasImage: true,
      image: imageData,
    };

    setMessages((prev) => [...prev, analysisMessage]);
    setIsLoading(true);

    try {
      const response = await callAI([
        { role: "system", content: getEnhancedContextPrompt() },
        ...messages.filter(m => !m.hasImage),
        {
          role: "user",
          content: [
            {
              type: "text",
              text: "Analyze this mindmap canvas screenshot and provide insights.",
            },
            {
              type: "image_url",
              image_url: { url: imageData },
            },
          ],
        },
      ], true);

      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: response },
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: `Error analyzing image: ${error.message}`,
          isError: true,
        },
      ]);
    } finally {
      setIsLoading(false);
      setIsAnalyzing(false);
    }
  };

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
      const imageData = event.target.result;
      setCanvasImage(imageData);
      
      const analysisMessage = {
        role: "user",
        content: "I've uploaded an image. Please analyze it in the context of my mindmap project.",
        hasImage: true,
        image: imageData,
      };

      setMessages((prev) => [...prev, analysisMessage]);
      setIsLoading(true);

      try {
        const response = await callAI([
          { role: "system", content: getEnhancedContextPrompt() },
          ...messages.filter(m => !m.hasImage),
          {
            role: "user",
            content: [
              {
                type: "text",
                text: "Analyze this image in the context of my mindmap project.",
              },
              {
                type: "image_url",
                image_url: { url: imageData },
              },
            ],
          },
        ], true);

        setMessages((prev) => [
          ...prev,
          { role: "assistant", content: response },
        ]);
      } catch (error) {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content: `Error analyzing image: ${error.message}`,
            isError: true,
          },
        ]);
      } finally {
        setIsLoading(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const getEnhancedContextPrompt = () => {
    const nodeCount = Object.keys(nodes).length;
    const priorities = {};
    const tags = new Set();

    Object.values(nodes).forEach((node) => {
      priorities[node.priority] = (priorities[node.priority] || 0) + 1;
      if (node.tags) {
        node.tags.forEach((tag) => tags.add(tag));
      }
    });

    return `You are an advanced AI assistant for a mindmap/business planning application with canvas manipulation capabilities.

CAPABILITIES:
- Analyze canvas screenshots to understand visual structure
- Create new nodes directly on the canvas using structured commands
- Suggest improvements based on visual and data analysis
- Help with strategic planning and mind mapping

CURRENT STATE:
- Total nodes: ${nodeCount}
- Priority distribution: ${Object.entries(priorities).map(([p, c]) => `${p}: ${c}`).join(", ")}
- Tags: ${Array.from(tags).join(", ") || "None"}
- Root: ${nodes.root?.title || "Unknown"}
- Main areas: ${nodes.root?.children?.map((id) => nodes[id]?.title).join(", ") || "None"}

RESPONSE FORMAT:
When suggesting node creation, use this JSON format wrapped in a code block:
\`\`\`json
{
  "action": "create_nodes",
  "nodes": [
    {
      "title": "Node Title",
      "description": "Node description",
      "priority": "high/medium/low",
      "tags": ["tag1", "tag2"],
      "parentId": "parent_node_id or root"
    }
  ]
}
\`\`\`

INSTRUCTIONS:
1. Be specific and actionable
2. When analyzing screenshots, describe what you see in detail
3. Suggest concrete node additions with proper JSON format
4. Focus on business growth, structure, and efficiency
5. Explain your reasoning clearly`;
  };

  const parseNodeCreationCommands = (content) => {
    const jsonMatch = content.match(/```json\n([\s\S]*?)\n```/);
    if (!jsonMatch) return null;

    try {
      const command = JSON.parse(jsonMatch[1]);
      if (command.action === "create_nodes" && command.nodes) {
        return command.nodes;
      }
    } catch (e) {
      console.error("Failed to parse node creation command:", e);
    }
    return null;
  };

  const sendMessage = async () => {
    if (!inputMessage.trim() || !apiSettings.apiKey) return;

    const userMessage = { role: "user", content: inputMessage };
    setMessages((prev) => [...prev, userMessage]);
    setInputMessage("");
    setIsLoading(true);

    try {
      const response = await callAI([
        { role: "system", content: getEnhancedContextPrompt() },
        ...messages.filter(m => !m.hasImage),
        userMessage,
      ], false);

      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: response },
      ]);

      // Check if response contains node creation commands
      const nodesToCreate = parseNodeCreationCommands(response);
      if (nodesToCreate && onCreateNode) {
        // Show confirmation dialog
        const shouldCreate = window.confirm(
          `AI wants to create ${nodesToCreate.length} node(s). Allow?`
        );
        
        if (shouldCreate) {
          nodesToCreate.forEach((node) => {
            onCreateNode(node);
          });
          
          setMessages((prev) => [
            ...prev,
            {
              role: "system",
              content: `✓ Created ${nodesToCreate.length} nodes on canvas`,
              isSuccess: true,
            },
          ]);
        }
      }
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: `Error: ${error.message}. Please check your API key and settings.`,
          isError: true,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const callAI = async (messages, includeVision = false) => {
    const { provider, apiKey, model } = apiSettings;
    const providerConfig = providers[provider];

    // HuggingFace Inference API
    if (provider === "huggingface") {
      const lastMessage = messages[messages.length - 1];
      let inputs = "";
      
      if (Array.isArray(lastMessage.content)) {
        // Vision request
        const textPart = lastMessage.content.find(c => c.type === "text");
        const imagePart = lastMessage.content.find(c => c.type === "image_url");
        
        if (imagePart) {
          // HuggingFace expects base64 image data
          const base64Data = imagePart.image_url.url.split(",")[1];
          
          const response = await fetch(`${providerConfig.endpoint}/${model}`, {
            method: "POST",
            headers: {
              Authorization: `Bearer ${apiKey}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              inputs: {
                question: textPart?.text || "Describe this image in detail",
                image: base64Data,
              },
              parameters: {
                max_new_tokens: 1000,
              },
            }),
          });

          if (!response.ok) {
            const error = await response.text();
            throw new Error(`HuggingFace API Error: ${response.status} - ${error}`);
          }
          
          const data = await response.json();
          return data[0]?.generated_text || data.answer || JSON.stringify(data);
        }
      }
      
      // Text-only request
      inputs = messages
        .filter(m => m.role !== "system")
        .map(m => `${m.role === "user" ? "User" : "Assistant"}: ${m.content}`)
        .join("\n\n");

      const systemMsg = messages.find(m => m.role === "system");
      if (systemMsg) {
        inputs = `System: ${systemMsg.content}\n\n${inputs}`;
      }

      const response = await fetch(`${providerConfig.endpoint}/${model}`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          inputs,
          parameters: {
            max_new_tokens: 1000,
            temperature: 0.7,
            return_full_text: false,
          },
        }),
      });

      if (!response.ok) {
        const error = await response.text();
        throw new Error(`HuggingFace API Error: ${response.status} - ${error}`);
      }

      const data = await response.json();
      return data[0]?.generated_text || "No response";
    }

    // Ollama Local API
    if (provider === "ollama") {
      const lastMessage = messages[messages.length - 1];
      let formattedMessages = messages.filter(m => m.role !== "system").map(m => {
        if (Array.isArray(m.content)) {
          const textPart = m.content.find(c => c.type === "text");
          const imagePart = m.content.find(c => c.type === "image_url");
          
          return {
            role: m.role,
            content: textPart?.text || "",
            images: imagePart ? [imagePart.image_url.url.split(",")[1]] : undefined,
          };
        }
        return { role: m.role, content: m.content };
      });

      const systemMsg = messages.find(m => m.role === "system");
      if (systemMsg) {
        formattedMessages.unshift({ role: "system", content: systemMsg.content });
      }

      const response = await fetch(providerConfig.endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model,
          messages: formattedMessages,
          stream: false,
        }),
      });

      if (!response.ok) {
        throw new Error(`Ollama Error: ${response.status}. Make sure Ollama is running locally.`);
      }

      const data = await response.json();
      return data.message?.content || "No response";
    }

    // Together AI
    if (provider === "together") {
      const headers = {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      };

      const response = await fetch(providerConfig.endpoint, {
        method: "POST",
        headers,
        body: JSON.stringify({
          model,
          messages,
          max_tokens: 2000,
          temperature: 0.7,
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(`Together AI Error: ${response.status} - ${JSON.stringify(error)}`);
      }
      const data = await response.json();
      return data.choices[0]?.message?.content || "No response";
    }

    // Groq
    if (provider === "groq") {
      const headers = {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      };

      const response = await fetch(providerConfig.endpoint, {
        method: "POST",
        headers,
        body: JSON.stringify({
          model,
          messages,
          max_tokens: 2000,
          temperature: 0.7,
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(`Groq Error: ${response.status} - ${JSON.stringify(error)}`);
      }
      const data = await response.json();
      return data.choices[0]?.message?.content || "No response";
    }

    if (provider === "google") {
      const contents = messages
        .filter((m) => m.role !== "system")
        .map((m) => {
          if (Array.isArray(m.content)) {
            // Handle vision content
            const parts = m.content.map((c) => {
              if (c.type === "text") {
                return { text: c.text };
              } else if (c.type === "image_url") {
                // Convert data URL to inline data for Google
                const base64Data = c.image_url.url.split(",")[1];
                return {
                  inline_data: {
                    mime_type: "image/png",
                    data: base64Data,
                  },
                };
              }
              return null;
            }).filter(Boolean);
            
            return {
              role: m.role === "assistant" ? "model" : "user",
              parts,
            };
          }
          
          return {
            role: m.role === "assistant" ? "model" : "user",
            parts: [{ text: m.content }],
          };
        });

      const systemMessage = messages.find((m) => m.role === "system");
      if (systemMessage) {
        contents.unshift({
          role: "user",
          parts: [{ text: `System: ${systemMessage.content}` }],
        });
      }

      const response = await fetch(
        `${providerConfig.endpoint}/${model}:generateContent?key=${apiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ contents }),
        }
      );

      if (!response.ok) {
        const error = await response.json();
        throw new Error(`API Error: ${response.status} - ${JSON.stringify(error)}`);
      }
      const data = await response.json();
      return data.candidates[0]?.content?.parts[0]?.text || "No response";
    } else {
      // OpenAI/OpenRouter format
      const headers = {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      };

      if (provider === "openrouter") {
        headers["HTTP-Referer"] = window.location.origin;
        headers["X-Title"] = "Smart Mindmap Assistant";
      }

      const response = await fetch(providerConfig.endpoint, {
        method: "POST",
        headers,
        body: JSON.stringify({
          model,
          messages,
          max_tokens: 2000,
          temperature: 0.7,
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(`API Error: ${response.status} - ${JSON.stringify(error)}`);
      }
      const data = await response.json();
      return data.choices[0]?.message?.content || "No response";
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div
        className={`w-full max-w-3xl h-5/6 ${theme.cardBg} rounded-2xl shadow-2xl flex flex-col`}
      >
        {/* Header */}
        <div
          className={`flex items-center justify-between p-4 border-b ${theme.border}`}
        >
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg">
              <Sparkles size={20} className="text-white" />
            </div>
            <div>
              <h2 className={`text-lg font-bold ${theme.text}`}>
                Smart Canvas AI
              </h2>
              <p className={`text-sm ${theme.textSecondary}`}>
                Vision-powered mindmap assistant
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={analyzeCanvas}
              disabled={isAnalyzing || !apiSettings.apiKey}
              className={`px-3 py-2 rounded-lg transition-all flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm disabled:opacity-50`}
              title="Analyze Canvas"
            >
              <Camera size={16} />
              {isAnalyzing ? "Analyzing..." : "Analyze"}
            </button>
            <button
              onClick={() => fileInputRef.current?.click()}
              className={`p-2 rounded-lg transition-all ${theme.hover}`}
              title="Upload Image"
            >
              <ImagePlus size={18} className={theme.text} />
            </button>
            <button
              onClick={() => setShowSettings(!showSettings)}
              className={`p-2 rounded-lg transition-all ${theme.hover}`}
              title="Settings"
            >
              <Settings size={18} className={theme.text} />
            </button>
            <button
              onClick={onClose}
              className={`p-2 rounded-lg transition-all ${theme.hover}`}
            >
              <X size={18} className={theme.text} />
            </button>
          </div>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleImageUpload}
          className="hidden"
        />

        {/* Settings Panel */}
        {showSettings && (
          <div className={`p-4 border-b ${theme.border} space-y-3`}>
            <div className="grid grid-cols-2 gap-3">
              <select
                value={apiSettings.provider}
                onChange={(e) =>
                  setApiSettings((prev) => ({
                    ...prev,
                    provider: e.target.value,
                    model: providers[e.target.value].models[0],
                  }))
                }
                className={`px-3 py-2 rounded-lg border ${theme.border} ${theme.cardBg} ${theme.text}`}
              >
                {Object.entries(providers).map(([key, provider]) => (
                  <option key={key} value={key}>
                    {provider.name}
                  </option>
                ))}
              </select>
              <select
                value={apiSettings.model}
                onChange={(e) =>
                  setApiSettings((prev) => ({ ...prev, model: e.target.value }))
                }
                className={`px-3 py-2 rounded-lg border ${theme.border} ${theme.cardBg} ${theme.text}`}
              >
                {providers[apiSettings.provider].models.map((model) => (
                  <option key={model} value={model}>
                    {model}
                  </option>
                ))}
              </select>
            </div>
            <input
              type="password"
              placeholder={providers[apiSettings.provider].isFree 
                ? providers[apiSettings.provider].isLocal 
                  ? "No API key needed (Local)" 
                  : "API Key (Free tier available)"
                : "API Key"}
              value={apiSettings.apiKey}
              onChange={(e) =>
                setApiSettings((prev) => ({ ...prev, apiKey: e.target.value }))
              }
              className={`w-full px-3 py-2 rounded-lg border ${theme.border} ${theme.cardBg} ${theme.text}`}
              disabled={providers[apiSettings.provider].isLocal}
            />
            <div className={`flex items-center gap-4 text-xs ${theme.textSecondary}`}>
              <div className="flex items-center gap-2">
                <Eye size={14} />
                <span>Vision: {providers[apiSettings.provider].supportsVision ? "✓" : "✗"}</span>
              </div>
              <div className="flex items-center gap-2">
                <Wand2 size={14} />
                <span>Canvas Control: ✓</span>
              </div>
              {providers[apiSettings.provider].isFree && (
                <div className="flex items-center gap-1 text-green-600 font-semibold">
                  <span>💚</span>
                  <span>FREE</span>
                </div>
              )}
            </div>
            {providers[apiSettings.provider].isLocal && (
              <div className={`text-xs ${theme.textSecondary} bg-blue-50 dark:bg-blue-900/20 p-2 rounded`}>
                💡 Ollama must be running locally. Install from <a href="https://ollama.ai" target="_blank" className="text-blue-600 underline">ollama.ai</a>
              </div>
            )}
            {apiSettings.provider === "huggingface" && (
              <div className={`text-xs ${theme.textSecondary} bg-purple-50 dark:bg-purple-900/20 p-2 rounded`}>
                🤗 Get free API key from <a href="https://huggingface.co/settings/tokens" target="_blank" className="text-purple-600 underline">huggingface.co</a>
              </div>
            )}
            {apiSettings.provider === "groq" && (
              <div className={`text-xs ${theme.textSecondary} bg-orange-50 dark:bg-orange-900/20 p-2 rounded`}>
                ⚡ Get free API key from <a href="https://console.groq.com" target="_blank" className="text-orange-600 underline">console.groq.com</a>
              </div>
            )}
            {apiSettings.provider === "together" && (
              <div className={`text-xs ${theme.textSecondary} bg-teal-50 dark:bg-teal-900/20 p-2 rounded`}>
                🚀 Get free trial from <a href="https://api.together.xyz" target="_blank" className="text-teal-600 underline">api.together.xyz</a>
              </div>
            )}
          </div>
        )}

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.length === 0 && (
            <div className={`text-center ${theme.textSecondary} py-8`}>
              <div className="flex justify-center gap-4 mb-4">
                <Camera size={48} className="opacity-50" />
                <Eye size={48} className="opacity-50" />
                <Plus size={48} className="opacity-50" />
              </div>
              <p className="font-semibold mb-2">Smart Canvas AI Ready!</p>
              <p className="text-sm">I can:</p>
              <ul className="text-sm mt-2 space-y-1">
                <li>📸 Analyze your canvas via screenshot</li>
                <li>👁️ Understand visual mindmap structure</li>
                <li>✨ Create nodes directly on canvas</li>
                <li>💡 Provide strategic suggestions</li>
              </ul>
            </div>
          )}

          {messages.map((message, index) => (
            <div
              key={index}
              className={`flex ${
                message.role === "user" ? "justify-end" : message.role === "system" ? "justify-center" : "justify-start"
              }`}
            >
              <div
                className={`max-w-3/4 p-3 rounded-2xl ${
                  message.role === "user"
                    ? "bg-blue-600 text-white"
                    : message.role === "system"
                    ? message.isSuccess
                      ? "bg-green-100 text-green-800 border border-green-300"
                      : `${theme.accent} ${theme.text}`
                    : message.isError
                    ? "bg-red-100 text-red-800 border border-red-300"
                    : `${theme.accent} ${theme.text}`
                }`}
              >
                {message.hasImage && message.image && (
                  <img
                    src={message.image}
                    alt="Canvas"
                    className="max-w-full rounded-lg mb-2 max-h-48 object-contain"
                  />
                )}
                <div className="whitespace-pre-wrap text-sm leading-relaxed">
                  {message.content}
                </div>
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex justify-start">
              <div
                className={`p-3 rounded-2xl ${theme.accent} flex items-center gap-2`}
              >
                <Loader size={16} className={`${theme.text} animate-spin`} />
                <span className={`text-sm ${theme.text}`}>
                  {isAnalyzing ? "Analyzing canvas..." : "Thinking..."}
                </span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className={`p-4 border-t ${theme.border}`}>
          {!apiSettings.apiKey && !providers[apiSettings.provider].isLocal ? (
            <div className={`text-center ${theme.textSecondary} py-2`}>
              <p className="text-sm">
                Configure your API key in settings to start.
              </p>
            </div>
          ) : (
            <div className="flex gap-3">
              <textarea
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask me anything or request node creation..."
                className={`flex-1 px-4 py-3 rounded-xl border ${theme.border} ${theme.cardBg} ${theme.text} resize-none outline-none focus:ring-2 focus:ring-blue-500`}
                rows={2}
                disabled={isLoading}
              />
              <button
                onClick={sendMessage}
                disabled={!inputMessage.trim() || isLoading}
                className={`px-4 py-3 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed`}
              >
                <Send size={18} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SmartAIAssistant;