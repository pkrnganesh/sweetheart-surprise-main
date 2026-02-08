import { useState } from "react";
import { Heart, Copy, Check, ExternalLink } from "lucide-react";
import { CloudDecoration } from "@/components/CloudDecoration";
import { toast } from "@/hooks/use-toast";

const Index = () => {
  const [senderName, setSenderName] = useState("");
  const [valentineName, setValentineName] = useState("");
  const [generatedLink, setGeneratedLink] = useState("");
  const [copied, setCopied] = useState(false);

  const generateLink = () => {
    if (!senderName.trim() || !valentineName.trim()) {
      toast({
        title: "Please fill in both names",
        description: "We need both names to create your Valentine link!",
        variant: "destructive",
      });
      return;
    }

    const baseUrl = window.location.origin;
    const params = new URLSearchParams({
      to: valentineName.trim(),
      from: senderName.trim(),
    });
    const link = `${baseUrl}/valentine?${params.toString()}`;
    setGeneratedLink(link);
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(generatedLink);
      setCopied(true);
      toast({
        title: "Link copied!",
        description: "Share it with your Valentine 💕",
      });
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      toast({
        title: "Couldn't copy",
        description: "Please copy the link manually",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="fixed inset-0 overflow-hidden">
      {/* Video Background */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay
        muted
        loop
        playsInline
      >
        <source src="/videos/boat-proposal.mp4" type="video/mp4" />
      </video>

      {/* Floating Hearts Decoration */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <Heart className="absolute top-[20%] left-[10%] w-8 h-8 text-primary fill-current opacity-80 animate-pulse" />
        <Heart className="absolute top-[15%] right-[15%] w-6 h-6 text-primary fill-current opacity-70" />
        <Heart className="absolute bottom-[30%] left-[5%] w-10 h-10 text-primary fill-current opacity-60" />
        <Heart className="absolute bottom-[25%] right-[8%] w-7 h-7 text-primary fill-current opacity-75" />
        <Heart className="absolute top-[40%] left-[3%] w-5 h-5 text-primary fill-current opacity-50" />
      </div>

      {/* Clouds Layer */}
      <div className="absolute bottom-0 left-0 right-0 h-[50vh] z-10 pointer-events-none overflow-hidden">
        {/* Large center cloud */}
        <div className="absolute bottom-[-10vh] left-1/2 -translate-x-1/2 w-[150vw] md:w-[120vw] h-[60vh] text-white/90 drop-shadow-2xl">
          <CloudDecoration className="w-full h-full filter blur-[1px]" />
        </div>

        {/* Side clouds for depth */}
        <div className="absolute bottom-[-5vh] left-[-20%] w-[80vw] h-[40vh] text-white/80 drop-shadow-xl">
          <CloudDecoration className="w-full h-full filter blur-[2px]" />
        </div>
        <div className="absolute bottom-[-5vh] right-[-20%] w-[80vw] h-[40vh] text-white/80 drop-shadow-xl">
          <CloudDecoration className="w-full h-full filter blur-[2px]" />
        </div>

        {/* Foreground accent clouds */}
        <div className="absolute bottom-[-15vh] left-[10%] w-[40vw] h-[30vh] text-white/60">
          <CloudDecoration className="w-full h-full filter blur-[3px]" />
        </div>
      </div>

      {/* Bottom Card Section */}
      <div className="absolute bottom-0 left-0 right-0 flex flex-col items-center pb-6 px-4 z-20">
        {/* Main Form Card */}
        <div className="relative w-full max-w-sm mb-4">
          <div className="clay-card rounded-blob p-6 md:p-8 w-full relative">
            {/* Form */}
            <div className="space-y-4">
              <div className="relative">
                <input
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Your Name"
                  className="clay-input w-full px-5 py-4 rounded-button text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div className="relative">
                <input
                  type="text"
                  value={valentineName}
                  onChange={(e) => setValentineName(e.target.value)}
                  placeholder="Valentine's Name"
                  className="clay-input w-full px-5 py-4 rounded-button text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary pr-12"
                />
                <Heart className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-primary/50" />
              </div>

              <button
                onClick={generateLink}
                className="clay-button w-full bg-primary text-primary-foreground font-semibold py-4 px-6 rounded-button text-lg hover:opacity-90 transition-all"
              >
                Craft Your Valentine!
              </button>
            </div>
          </div>
        </div>

        {/* Generated Link Section */}
        {generatedLink && (
          <div className="clay-card rounded-button p-3 max-w-sm w-full flex items-center gap-3">
            <div className="flex-1 text-sm text-foreground truncate pl-2">
              {generatedLink}
            </div>
            <button
              onClick={copyLink}
              className="clay-button flex items-center gap-2 bg-card text-foreground font-medium py-2 px-4 rounded-button hover:opacity-90 transition-all text-sm whitespace-nowrap"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  Copy Link
                </>
              )}
            </button>
            <Heart className="w-5 h-5 text-primary fill-current flex-shrink-0" />
          </div>
        )}

        {/* Footer */}
        <div className="mt-4 text-xs text-primary/80 font-medium drop-shadow-md">
          All rights reserved @ramx.pothamsetti
        </div>
      </div>
    </div>
  );
};

export default Index;
