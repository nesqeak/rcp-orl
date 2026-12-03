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

/** Couleur des cadres de titre : celle de l’entrée correspondante du menu d’accueil. */
const BANNER_COLORS = {
  teal: { bg: 'bg-teal-800', subtitle: 'text-teal-100' },
  emerald: { bg: 'bg-emerald-700', subtitle: 'text-emerald-100' },
  indigo: { bg: 'bg-indigo-700', subtitle: 'text-indigo-100' },
  amber: { bg: 'bg-amber-700', subtitle: 'text-amber-100' },
};

interface TitleBannerProps {
  title: string;
  color?: keyof typeof BANNER_COLORS;
  subtitle?: React.ReactNode;
  icon?: React.ReactNode;
  /** Contenu aligné à droite du titre (étiquette, boutons). */
  aside?: React.ReactNode;
}

/** Cadre de titre de page, de couleur unie. */
export const TitleBanner: React.FC<TitleBannerProps> = ({ title, subtitle, icon, aside, color = 'teal' }) => (
  <div className={cx(BANNER_COLORS[color].bg, 'text-white rounded-2xl p-4 shadow-sm')}>
    <div className="flex flex-wrap items-center justify-between gap-2">
      <div className="flex items-center gap-2">
        {icon}
        <h2 className="text-lg font-bold tracking-tight">{title}</h2>
      </div>
      {aside}
    </div>
    {subtitle && <p className={cx('text-xs mt-1 leading-relaxed', BANNER_COLORS[color].subtitle)}>{subtitle}</p>}
  </div>
);
