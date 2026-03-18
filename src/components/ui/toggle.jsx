import * as React from "react";
import * as TogglePrimitive from "@radix-ui/react-toggle";
import { cn } from "@/lib/utils";

const Toggle = React.forwardRef((props, ref) => {
  const { className, variant = "default", size = "default", ...restProps } = props;
  
  const getToggleClassName = () => {
    const base = "inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors hover:bg-muted hover:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 data-[state=on]:bg-accent data-[state=on]:text-accent-foreground";
    
    const variantClasses = {
      default: "bg-transparent",
      outline: "border border-input bg-transparent hover:bg-accent hover:text-accent-foreground"
    };
    
    const sizeClasses = {
      default: "h-10 px-3",
      sm: "h-9 px-2.5",
      lg: "h-11 px-5"
    };
    
    return cn(base, variantClasses[variant], sizeClasses[size], className);
  };

  return (
    <TogglePrimitive.Root 
      ref={ref} 
      className={getToggleClassName()} 
      {...restProps} 
    />
  );
});
Toggle.displayName = "Toggle";

export { Toggle };
