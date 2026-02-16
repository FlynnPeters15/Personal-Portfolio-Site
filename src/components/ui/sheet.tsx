import * as React from "react";
import ReactDOM from "react-dom";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface SheetContextValue {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const SheetContext = React.createContext<SheetContextValue | null>(null);

const Sheet = ({
  open,
  onOpenChange,
  children,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: React.ReactNode;
}) => (
  <SheetContext.Provider value={{ open, onOpenChange }}>
    {children}
  </SheetContext.Provider>
);

const SheetTrigger = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement> & { asChild?: boolean }
>(({ onClick, asChild, ...props }, ref) => {
  const ctx = React.useContext(SheetContext);
  if (!ctx) return null;
  if (asChild && React.isValidElement(props.children)) {
    const child = props.children as React.ReactElement<{ onClick?: (e: React.MouseEvent) => void }>;
    return React.cloneElement(child, {
      onClick: (e: React.MouseEvent) => {
        ctx.onOpenChange(true);
        child.props?.onClick?.(e);
      },
    });
  }
  return (
    <button ref={ref} type="button" onClick={() => ctx.onOpenChange(true)} {...props} />
  );
});
SheetTrigger.displayName = "SheetTrigger";

const SheetContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & { side?: "left" | "right" }
>(({ className, side = "left", children, ...props }, ref) => {
  const ctx = React.useContext(SheetContext);
  if (!ctx || !ctx.open) return null;
  const content = (
    <>
      <div
        className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm transition-opacity"
        aria-hidden
        onClick={() => ctx.onOpenChange(false)}
      />
      <div
        ref={ref}
        className={cn(
          "fixed z-50 flex h-full w-full max-w-sm flex-col gap-2 border-border/50 bg-card/95 p-6 shadow-xl backdrop-blur-md",
          side === "left"
            ? "left-0 border-r animate-[slide-in-from-left_0.3s_cubic-bezier(0.16,1,0.3,1)]"
            : "right-0 border-l animate-[slide-in-from-right_0.3s_cubic-bezier(0.16,1,0.3,1)]",
          className
        )}
        {...props}
      >
        {children}
      </div>
    </>
  );
  return ReactDOM.createPortal(content, document.body);
});
SheetContent.displayName = "SheetContent";

const SheetHeader = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn("flex flex-col space-y-1.5 text-center sm:text-left", className)} {...props} />
);

const SheetTitle = React.forwardRef<
  HTMLHeadingElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h2 ref={ref} className={cn("text-lg font-semibold", className)} {...props} />
));
SheetTitle.displayName = "SheetTitle";

const SheetClose = () => {
  const ctx = React.useContext(SheetContext);
  if (!ctx) return null;
  return (
    <Button variant="ghost" size="icon" onClick={() => ctx.onOpenChange(false)}>
      <X className="h-4 w-4" />
    </Button>
  );
};

export { Sheet, SheetTrigger, SheetContent, SheetHeader, SheetTitle, SheetClose };
