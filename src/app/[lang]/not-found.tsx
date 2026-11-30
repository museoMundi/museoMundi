import { EmptyRoom } from "@/components/EmptyRoom";
import "@/styles/not-found.css";

// notFound() dentro de /[lang] (una sala que no existe, por ejemplo). El layout ya puso <html lang>,
// así que el CSS muestra el texto de ese idioma.
export default function NotFound() {
  return <EmptyRoom />;
}
