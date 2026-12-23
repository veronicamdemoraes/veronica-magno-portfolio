"use client"

import type { VariantProps } from "class-variance-authority"

import { TransitionLink } from "@/components/motion/motion-provider"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

/** Link com aparência de botão. Páginas do site usam a animação de troca. */
export function LinkButton({
  href,
  variant,
  size,
  className,
  ...props
}: React.ComponentProps<"a"> & { href: string } & VariantProps<
    typeof buttonVariants
  >) {
  const classes = cn(buttonVariants({ variant, size }), className)
  if (href.startsWith("/"))
    return <TransitionLink href={href} className={classes} {...props} />
  return (
    <a
      href={href}
      className={classes}
      {...(href.startsWith("http") && { target: "_blank", rel: "noopener" })}
      {...props}
    />
  )
}
