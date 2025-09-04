interface LogoProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

export default function Logo({ size = "md", className = "" }: LogoProps) {
  const sizeClasses = {
    sm: "w-8 h-8 text-xl",
    md: "w-10 h-10 text-2xl",
    lg: "w-20 h-20 text-4xl"
  };

  return (
    <div className={`bg-primary rounded-lg flex items-center justify-center ${sizeClasses[size]} ${className}`} data-testid="logo-hitsura">
      <span className="text-primary-foreground baybayin-h">ᜑ</span>
    </div>
  );
}
