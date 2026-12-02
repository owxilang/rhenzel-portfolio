import { Container } from "@/components/container";

export function Footer() {
  return (
    <footer className="border-t border-line py-8">
      <Container className="flex flex-col gap-3 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Rhenzel Bautista. All rights reserved.</p>
        <a href="#home" className="transition hover:text-foreground">Back to top ↑</a>
      </Container>
    </footer>
  );
}
