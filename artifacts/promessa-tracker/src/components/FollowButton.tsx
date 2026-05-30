import { Button, ButtonProps } from "@/components/ui/button";
import { useFollowedPoliticians } from "@/hooks/use-followed-politicians";
import { Heart } from "lucide-react";
import { cn } from "@/lib/utils";

interface FollowButtonProps {
  politicianId: string;
  size?: ButtonProps["size"];
  className?: string;
}

export function FollowButton({ politicianId, size = "default", className }: FollowButtonProps) {
  const { isFollowing, toggleFollow } = useFollowedPoliticians();
  const following = isFollowing(politicianId);

  return (
    <Button
      type="button"
      variant={following ? "secondary" : "default"}
      size={size}
      className={cn(className)}
      aria-pressed={following}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleFollow(politicianId);
      }}
    >
      <Heart className={cn("h-4 w-4", following && "fill-current")} />
      {following ? "Seguindo" : "Seguir"}
    </Button>
  );
}
