import { Crown, Lock, Star } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

interface StoryIcon {
  id: string;
  label: string;
  image?: string;
  icon?: React.ReactNode;
  gradient?: boolean;
  locked?: boolean;
  onClick?: () => void;
}

export default function StoryIcons() {
  const { user } = useAuth();
  const isVerified = user?.isVerified;

  const stories: StoryIcon[] = [
    {
      id: "featured",
      label: "Featured",
      icon: <Star className="w-8 h-8" />,
      gradient: true,
      onClick: () => {
        // Scroll to featured profiles or filter
        const element = document.getElementById('profiles-grid');
        element?.scrollIntoView({ behavior: 'smooth' });
      },
    },
    {
      id: "exclusive",
      label: "Exclusive",
      icon: isVerified ? <Crown className="w-8 h-8" /> : <Lock className="w-8 h-8" />,
      gradient: true,
      locked: !isVerified,
      onClick: () => {
        if (isVerified) {
          window.location.href = '/exclusive';
        } else {
          window.location.href = '/verify';
        }
      },
    },
  ];

  return (
    <div className="border-b bg-background">
      <div className="container mx-auto px-4 py-4">
        <div className="flex gap-4 overflow-x-auto scrollbar-hide">
          {stories.map((story) => (
            <button
              key={story.id}
              onClick={story.onClick}
              className="flex flex-col items-center gap-2 flex-shrink-0 group"
              data-testid={`story-${story.id}`}
            >
              <div
                className={`w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center transition-transform group-hover:scale-105 ${
                  story.gradient
                    ? 'bg-gradient-to-tr from-primary via-exclusive to-[hsl(45,100%,55%)] p-0.5'
                    : 'bg-muted'
                }`}
              >
                <div className="w-full h-full rounded-full bg-background flex items-center justify-center">
                  {story.locked ? (
                    <div className="text-muted-foreground">{story.icon}</div>
                  ) : (
                    <div className="text-primary">{story.icon}</div>
                  )}
                </div>
              </div>
              <span className="text-xs font-medium truncate max-w-[4rem] md:max-w-[5rem]">
                {story.label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
