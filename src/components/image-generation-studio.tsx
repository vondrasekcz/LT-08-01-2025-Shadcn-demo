import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import {
  Sparkles,
  Wand2,
  Image as ImageIcon,
  Download,
  Share2,
  Heart,
  Settings2,
  Loader2,
} from "lucide-react";

interface GeneratedImage {
  id: string;
  url: string;
  prompt: string;
  model: string;
  liked: boolean;
}

export function ImageGenerationStudio() {
  const [prompt, setPrompt] = useState("");
  const [selectedModel, setSelectedModel] = useState("dalle-3");
  const [selectedStyle, setSelectedStyle] = useState("realistic");
  const [selectedSize, setSelectedSize] = useState("1024x1024");
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedImages, setGeneratedImages] = useState<GeneratedImage[]>([
    {
      id: "1",
      url: "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?w=1024&h=1024&fit=crop",
      prompt: "A futuristic cityscape at sunset with flying cars",
      model: "DALL-E 3",
      liked: true,
    },
    {
      id: "2",
      url: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1024&h=1024&fit=crop",
      prompt: "Abstract geometric patterns in vibrant colors",
      model: "Midjourney",
      liked: false,
    },
    {
      id: "3",
      url: "https://images.unsplash.com/photo-1620121692029-d088224ddc74?w=1024&h=1024&fit=crop",
      prompt: "Mystical forest with glowing mushrooms and fireflies",
      model: "Stable Diffusion",
      liked: true,
    },
    {
      id: "4",
      url: "https://images.unsplash.com/photo-1635776062127-d379bfcba9f8?w=1024&h=1024&fit=crop",
      prompt: "Cyberpunk street scene with neon lights",
      model: "DALL-E 3",
      liked: false,
    },
  ]);

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
    }, 2000);
  };

  const toggleLike = (id: string) => {
    setGeneratedImages((images) =>
      images.map((img) => (img.id === id ? { ...img, liked: !img.liked } : img))
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-purple-50/30 to-pink-50/20 dark:from-slate-950 dark:via-purple-950/20 dark:to-pink-950/10">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="mb-8 text-center">
          <div className="flex items-center justify-center gap-3 mb-3">
            <Sparkles className="size-8 text-purple-600 dark:text-purple-400" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 dark:from-purple-400 dark:to-pink-400 bg-clip-text text-transparent">
              AI Image Studio
            </h1>
          </div>
          <p className="text-muted-foreground text-lg">
            Transform your ideas into stunning visuals with AI
          </p>
        </div>

        <div className="grid lg:grid-cols-[1fr_400px] gap-6 mb-8">
          {/* Main Generation Panel */}
          <Card className="shadow-xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Wand2 className="size-5 text-purple-600 dark:text-purple-400" />
                Create New Image
              </CardTitle>
              <CardDescription>
                Describe your vision and let AI bring it to life
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Prompt Input */}
              <div className="space-y-2">
                <Label htmlFor="prompt">Prompt</Label>
                <Textarea
                  id="prompt"
                  placeholder="Describe the image you want to generate... Be creative and detailed!"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  className="min-h-32 resize-none"
                />
                <p className="text-xs text-muted-foreground">
                  Tip: Be specific about style, lighting, composition, and
                  details for best results
                </p>
              </div>

              <Separator />

              {/* Model Selection */}
              <div className="space-y-2">
                <Label htmlFor="model">AI Model</Label>
                <Select value={selectedModel} onValueChange={setSelectedModel}>
                  <SelectTrigger id="model" className="w-full">
                    <SelectValue placeholder="Select a model" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="dalle-3">
                      <span className="flex items-center gap-2">
                        <Badge variant="default" className="mr-1">
                          Premium
                        </Badge>
                        DALL-E 3
                      </span>
                    </SelectItem>
                    <SelectItem value="midjourney">
                      <span className="flex items-center gap-2">
                        <Badge variant="default" className="mr-1">
                          Premium
                        </Badge>
                        Midjourney v6
                      </span>
                    </SelectItem>
                    <SelectItem value="stable-diffusion">
                      <span className="flex items-center gap-2">
                        <Badge variant="secondary" className="mr-1">
                          Free
                        </Badge>
                        Stable Diffusion XL
                      </span>
                    </SelectItem>
                    <SelectItem value="imagen">
                      <span className="flex items-center gap-2">
                        <Badge variant="default" className="mr-1">
                          Premium
                        </Badge>
                        Google Imagen 2
                      </span>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Style Selection */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="style">Style</Label>
                  <Select
                    value={selectedStyle}
                    onValueChange={setSelectedStyle}
                  >
                    <SelectTrigger id="style">
                      <SelectValue placeholder="Select style" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="realistic">Realistic</SelectItem>
                      <SelectItem value="artistic">Artistic</SelectItem>
                      <SelectItem value="anime">Anime</SelectItem>
                      <SelectItem value="3d-render">3D Render</SelectItem>
                      <SelectItem value="oil-painting">Oil Painting</SelectItem>
                      <SelectItem value="watercolor">Watercolor</SelectItem>
                      <SelectItem value="cyberpunk">Cyberpunk</SelectItem>
                      <SelectItem value="fantasy">Fantasy</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="size">Size</Label>
                  <Select value={selectedSize} onValueChange={setSelectedSize}>
                    <SelectTrigger id="size">
                      <SelectValue placeholder="Select size" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1024x1024">
                        Square (1024×1024)
                      </SelectItem>
                      <SelectItem value="1024x1792">
                        Portrait (1024×1792)
                      </SelectItem>
                      <SelectItem value="1792x1024">
                        Landscape (1792×1024)
                      </SelectItem>
                      <SelectItem value="512x512">Small (512×512)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <Separator />

              {/* Generate Button */}
              <Button
                onClick={handleGenerate}
                disabled={!prompt || isGenerating}
                className="w-full h-12 text-base gap-2"
                size="lg"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="size-5 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Sparkles className="size-5" />
                    Generate Image
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          {/* Settings Panel */}
          <Card className="shadow-xl h-fit">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings2 className="size-5" />
                Advanced Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Quality</Label>
                <Select defaultValue="standard">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="draft">Draft</SelectItem>
                    <SelectItem value="standard">Standard</SelectItem>
                    <SelectItem value="hd">HD</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Number of Images</Label>
                <Select defaultValue="1">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">1 Image</SelectItem>
                    <SelectItem value="2">2 Images</SelectItem>
                    <SelectItem value="4">4 Images</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Separator />

              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">
                    Credits remaining
                  </span>
                  <Badge variant="secondary">247</Badge>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Cost per image</span>
                  <Badge variant="outline">2 credits</Badge>
                </div>
              </div>

              <Button variant="outline" className="w-full">
                <Sparkles className="size-4" />
                Upgrade Plan
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Gallery Section */}
        <Card className="shadow-xl">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <ImageIcon className="size-5 text-purple-600 dark:text-purple-400" />
                  Your Creations
                </CardTitle>
                <CardDescription>
                  {generatedImages.length} images generated
                </CardDescription>
              </div>
              <Badge variant="secondary" className="h-7">
                {generatedImages.filter((img) => img.liked).length} Favorites
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {generatedImages.map((image) => (
                <div
                  key={image.id}
                  className="group relative overflow-hidden rounded-xl border bg-card transition-all hover:shadow-lg hover:scale-[1.02]"
                >
                  <div className="aspect-square overflow-hidden">
                    <img
                      src={image.url}
                      alt={image.prompt}
                      className="size-full object-cover transition-transform group-hover:scale-105"
                    />
                  </div>

                  {/* Overlay with actions */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="absolute bottom-0 left-0 right-0 p-4 space-y-3">
                      <p className="text-white text-sm line-clamp-2">
                        {image.prompt}
                      </p>
                      <div className="flex items-center gap-2">
                        <Badge variant="secondary" className="text-xs">
                          {image.model}
                        </Badge>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          size="icon-sm"
                          variant={image.liked ? "default" : "outline"}
                          onClick={() => toggleLike(image.id)}
                          className="bg-white/10 hover:bg-white/20 border-white/20"
                        >
                          <Heart
                            className={image.liked ? "fill-current" : ""}
                          />
                        </Button>
                        <Button
                          size="icon-sm"
                          variant="outline"
                          className="bg-white/10 hover:bg-white/20 border-white/20"
                        >
                          <Download />
                        </Button>
                        <Button
                          size="icon-sm"
                          variant="outline"
                          className="bg-white/10 hover:bg-white/20 border-white/20"
                        >
                          <Share2 />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
