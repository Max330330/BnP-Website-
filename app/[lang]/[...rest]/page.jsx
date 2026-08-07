import { notFound } from 'next/navigation';

// Catch-all für unbekannte Pfade innerhalb einer Sprache:
// rendert die gebrandete 404-Seite im normalen Layout.
export default function CatchAllPage() {
  notFound();
}
