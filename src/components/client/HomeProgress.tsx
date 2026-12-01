"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type Room = { id: string; name: string; href: string };
type Progress = { visited: string[] };

function read(): Progress | null {
  try {
    const p = JSON.parse(localStorage.getItem("mm:progress") ?? "null");
    return p && Array.isArray(p.visited) ? p : null;
  } catch {
    return null;
  }
}

/**
 * La portada recuerda a quien vuelve (sin cuentas: lee el progreso que guarda VisitMark en localStorage).
 * - En la salida de la cueva: «Volver a la sala: Barroco» y cuántas salas lleva.
 * - En el pasillo de salas: marca con un sello las puertas ya visitadas (data-visited en .lp-door[data-room]).
 * Si no hay progreso, no pinta nada.
 */
export function HomeProgress({ rooms, backLabel, countLabel }: { rooms: Room[]; backLabel: string; countLabel: string }) {
  const [p, setP] = useState<Progress | null>(null);

  useEffect(() => {
    const progress = read();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- dato externo (localStorage) leído una sola vez
    setP(progress);
    if (!progress) return;
    for (const id of progress.visited) {
      document.querySelector<HTMLElement>(`.lp-door[data-room="${CSS.escape(id)}"]`)?.setAttribute("data-visited", "");
    }
  }, []);

  const visited = p?.visited.filter((id) => rooms.some((r) => r.id === id)) ?? [];
  if (!visited.length) return null;
  const last = rooms.find((r) => r.id === visited[visited.length - 1])!;
  return (
    <p className="lp-progress">
      <Link className="mm-btn mm-btn--text" href={last.href}>
        {backLabel.replace("{name}", last.name)}
      </Link>
      <span>{countLabel.replace("{n}", String(visited.length)).replace("{total}", String(rooms.length))}</span>
    </p>
  );
}
