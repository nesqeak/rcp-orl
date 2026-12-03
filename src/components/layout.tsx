import React, { createContext, useContext } from 'react';
import { cx } from './ui';

/** Affichage ordinateur (page large, deux colonnes) ou smartphone (une colonne étroite). */
const WideContext = createContext(false);

export const WideProvider = WideContext.Provider;
export const useWide = () => useContext(WideContext);

/** Largeur du contenu, partagée par l'en-tête et les pages. */
export const useContentWidth = () => (useWide() ? 'max-w-6xl' : 'max-w-md');

export const Page: React.FC<{ className?: string; children: React.ReactNode }> = ({ className, children }) => (
  <div className={cx('p-4 mx-auto animate-fade-in', useContentWidth(), className ?? 'space-y-4 pb-24')}>{children}</div>
);

/** Deux colonnes côte à côte en affichage ordinateur, empilées en affichage smartphone. */
export const Columns: React.FC<{ left: React.ReactNode; right: React.ReactNode }> = ({ left, right }) =>
  useWide() ? (
    <div className="grid grid-cols-2 gap-6 items-start">
      <div className="space-y-4 min-w-0">{left}</div>
      <div className="space-y-4 min-w-0">{right}</div>
    </div>
  ) : (
    <>
      {left}
      {right}
    </>
  );

interface TitleBannerProps {
  title: string;
  subtitle?: React.ReactNode;
  icon?: React.ReactNode;
  /** Contenu aligné à droite du titre (étiquette, boutons). */
  aside?: React.ReactNode;
}

/** Cadre de titre de page, de couleur unie. */
export const TitleBanner: React.FC<TitleBannerProps> = ({ title, subtitle, icon, aside }) => (
  <div className="bg-teal-800 text-white rounded-2xl p-4 shadow-sm">
    <div className="flex flex-wrap items-center justify-between gap-2">
      <div className="flex items-center gap-2">
        {icon}
        <h2 className="text-lg font-bold tracking-tight">{title}</h2>
      </div>
      {aside}
    </div>
    {subtitle && <p className="text-xs text-teal-100 mt-1 leading-relaxed">{subtitle}</p>}
  </div>
);
