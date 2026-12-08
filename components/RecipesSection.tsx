"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { BookOpen, Clock, Flame, Sparkles, X } from "lucide-react";
import { CulinaryRecipe, RECIPES } from "@/lib/data";

export function RecipesSection({
  showBanner = true,
  bannerImage = "/images/culinary-pairing.jpg",
}: {
  showBanner?: boolean;
  bannerImage?: string;
}) {
  const [activeRecipe, setActiveRecipe] = useState<CulinaryRecipe | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const onClose = () => {
      dialog.returnValue = "";
    };
    dialog.addEventListener("close", onClose);

    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      );
    };
    const onDown = (e: PointerEvent) => {
      if (!("closedBy" in HTMLDialogElement.prototype)) {
        pressedOutside = isOutside(e);
      }
    };
    const onUp = (e: PointerEvent) => {
      if (!("closedBy" in HTMLDialogElement.prototype) && pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", onDown);
    dialog.addEventListener("pointerup", onUp);
    return () => {
      dialog.removeEventListener("close", onClose);
      dialog.removeEventListener("pointerdown", onDown);
      dialog.removeEventListener("pointerup", onUp);
    };
  }, []);

  const openRecipe = (recipe: CulinaryRecipe) => {
    setActiveRecipe(recipe);
    dialogRef.current?.showModal();
  };

  return (
    <div className="space-y-10">
      {showBanner && (
        <div className="grid items-center gap-8 overflow-hidden rounded-3xl border border-amber-900/15 bg-[#F4ECD8] p-6 sm:p-8 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#8C3B14]">
              Smoke Point 250°C · Unrefined Aroma
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold text-[#1C1912] sm:text-4xl">
              From sizzling tadka to sun-cured pickles
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4B4333] sm:text-base">
              True Lakdi Kolhu mustard oil transforms in the pan: heated gently to a faint wisp of smoke for velvety curries, or drizzled raw over mashed potatoes and spiced mango achar for crisp nasal brightness.
            </p>
          </div>
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-amber-900/15">
            <Image
              src={bannerImage || "/images/culinary-pairing.jpg"}
              alt="Cast-iron tadka pan sizzling with golden mustard oil, mustard seeds, dried red chillies, and glass jars of spiced mango achar"
              fill
              sizes="(max-width: 1024px) 100vw, 480px"
              className="object-cover"
            />
          </div>
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-2">
        {RECIPES.map((recipe) => (
          <article
            key={recipe.id}
            className="flex flex-col justify-between rounded-3xl border border-amber-900/15 bg-[#FFFDF7] p-6 shadow-2xs transition-shadow hover:shadow-md"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-[#F3E9D2] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#8C3B14]">
                  {recipe.region}
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#5D5342]">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  {recipe.prepTime}
                </span>
              </div>

              <h3 className="mt-4 font-serif text-xl font-bold text-[#1C1912]">
                {recipe.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4B4333]">{recipe.summary}</p>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-amber-900/10 pt-4">
              <div className="text-xs text-[#5D5342]">
                <span className="block font-semibold text-[#1C1912]">{recipe.oilUsed}</span>
                <span>{recipe.heatTechnique}</span>
              </div>
              <button
                type="button"
                onClick={() => openRecipe(recipe)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#1C1912] px-4 text-xs font-semibold text-[#1C1912] transition-colors hover:bg-[#1C1912] hover:text-[#FAF6EC]"
              >
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                Read Method
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Native Modal Recipe Dialog */}
      <dialog
        ref={dialogRef}
        aria-labelledby="recipe-dialog-title"
        className="quick-view-dialog"
        {...({ closedby: "any" } as Record<string, string>)}
      >
        {activeRecipe && (
          <div className="bg-[#FAF6EC] text-[#1C1912]">
            <div className="flex items-start justify-between gap-4 border-b border-amber-900/15 px-6 py-5">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-[#8C3B14]">
                  {activeRecipe.region} · {activeRecipe.prepTime}
                </p>
                <h1 id="recipe-dialog-title" className="mt-1 font-serif text-2xl font-bold">
                  {activeRecipe.title}
                </h1>
              </div>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-amber-900/20 bg-white text-[#1C1912]"
                aria-label="Close recipe dialog"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="space-y-6 p-6">
              <div className="flex flex-wrap gap-3 text-xs">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 font-semibold text-[#1C1912] border border-amber-900/15">
                  <Sparkles className="h-3.5 w-3.5 text-[#D49B1A]" aria-hidden="true" />
                  Oil: {activeRecipe.oilUsed}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 font-semibold text-[#1C1912] border border-amber-900/15">
                  <Flame className="h-3.5 w-3.5 text-[#B85D19]" aria-hidden="true" />
                  {activeRecipe.heatTechnique}
                </span>
              </div>

              <div>
                <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#8C3B14]">
                  Ingredients
                </h2>
                <ul className="mt-2.5 space-y-1.5 text-sm text-[#3F3729]">
                  {activeRecipe.ingredients.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#3A4F2B]">
                  Millhouse Method
                </h2>
                <ol className="mt-2.5 space-y-2.5 text-sm leading-relaxed text-[#3F3729]">
                  {activeRecipe.steps.map((step, i) => (
                    <li key={step} className="flex gap-3">
                      <span className="font-mono font-bold text-[#B85D19]">0{i + 1}.</span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="rounded-2xl border border-amber-900/15 bg-[#F2E9D5] p-4 text-sm text-[#3F3729]">
                <strong className="text-[#8C3B14]">Millmaster Note:</strong> {activeRecipe.chefTip}
              </div>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
