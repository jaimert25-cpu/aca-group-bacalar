"use client";

import Image from "next/image";
import { tours, galleries } from "@/data/content";
import { useGallery } from "./GalleryProvider";

export default function Tours() {
  const { openGallery } = useGallery();

  return (
    <section className="pad tours">
      <div className="wrap">
        <div className="head">
          <div>
            <p className="eyebrow reveal">Paseos por la laguna</p>
            <h2 className="reveal d1">Sal al agua con nosotros</h2>
          </div>
          <p className="reveal d2">
            Recorridos guiados que salen directo de nuestro muelle para descubrir los siete colores de la laguna.
          </p>
        </div>
        <div className="grid-dining">
          {tours.map((t, i) => {
            const count = t.gallery && galleries[t.gallery] ? galleries[t.gallery].length : 0;
            const clickable = !!(t.cover && t.gallery);
            return (
              <article key={t.name} className={"dish reveal" + (i ? " d" + i : "")}>
                <div
                  className="ph"
                  style={clickable ? { cursor: "pointer" } : undefined}
                  onClick={clickable ? () => openGallery(t.gallery!) : undefined}
                >
                  {t.cover ? (
                    <Image
                      className="cover"
                      src={t.cover}
                      alt={t.name}
                      fill
                      sizes="(max-width:920px) 100vw, 33vw"
                    />
                  ) : (
                    <div className={"tone " + t.tone} />
                  )}
                  {clickable && (
                    <span className="gal-badge">Ver fotos · {count}</span>
                  )}
                </div>
                <div className="body">
                  <div className="cui">{t.cui}</div>
                  <h3>{t.name}</h3>
                  <p>{t.desc}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
