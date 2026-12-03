import React, { useState } from 'react';
import { TableProperties } from 'lucide-react';
import { HistologieENT, LocalisationENT, SituationType } from '../types';
import { HISTOLOGIES, LOCALISATIONS } from '../data/options';
import { getTnmClassification, StageRow, TnmRow } from '../data/tnm';
import { Card, ChoiceGrid, SectionLabel, SegmentedControl, Select, cx } from './ui';
import { HPV_OPTIONS } from './clinicalFields';

const SITUATION_OPTIONS: { value: SituationType; label: string }[] = [
  { value: 'tumeur_en_place', label: 'Tumeur en place' },
  { value: 'adjuvant', label: 'Adjuvant (Post-op)' },
];

/** Préfixe le code (T1, N2a…) d'un « p » en classification pathologique. */
const withPrefix = (code: string, prefix: string) =>
  prefix ? code.replace(/\b([TN])(?=[0-9Xi])/g, `${prefix}$1`) : code;

const ClassificationTable: React.FC<{ title: string; rows: TnmRow[]; prefix: string }> = ({ title, rows, prefix }) => (
  <Card className="space-y-2">
    <SectionLabel>{title}</SectionLabel>
    <table className="w-full text-xs">
      <tbody>
        {rows.map((row, i) =>
          row.section ? (
            <tr key={i}>
              <td colSpan={2} className="pt-3 pb-1 font-bold text-teal-700 dark:text-teal-400">
                {row.section}
              </td>
            </tr>
          ) : (
            <tr key={i} className="border-t border-slate-100 dark:border-slate-700 align-top">
              <td className="py-1.5 pr-3 font-bold text-slate-900 dark:text-white whitespace-nowrap">
                {withPrefix(row.code ?? '', prefix)}
              </td>
              <td className="py-1.5 text-slate-700 dark:text-slate-300 leading-snug">{row.definition}</td>
            </tr>
          )
        )}
      </tbody>
    </table>
  </Card>
);

const StageTable: React.FC<{ stages: StageRow[]; prefix: string }> = ({ stages, prefix }) => (
  <Card className="space-y-2">
    <SectionLabel>Stades</SectionLabel>
    <table className="w-full text-xs">
      <thead>
        <tr className="text-left text-slate-500">
          <th className="py-1 pr-2 font-semibold">Stade</th>
          <th className="py-1 pr-2 font-semibold">T</th>
          <th className="py-1 pr-2 font-semibold">N</th>
          <th className="py-1 font-semibold">M</th>
        </tr>
      </thead>
      <tbody>
        {stages.map(({ stage, combos }) =>
          combos.map(([t, n, m], i) => (
            <tr
              key={`${stage}-${i}`}
              className={cx('align-top', i === 0 && 'border-t border-slate-200 dark:border-slate-700')}
            >
              <td className="py-1.5 pr-2 font-bold text-teal-700 dark:text-teal-400 whitespace-nowrap">
                {i === 0 ? stage : ''}
              </td>
              <td className="py-1.5 pr-2 text-slate-800 dark:text-slate-200">{withPrefix(t, prefix)}</td>
              <td className="py-1.5 pr-2 text-slate-800 dark:text-slate-200">{withPrefix(n, prefix)}</td>
              <td className="py-1.5 text-slate-800 dark:text-slate-200">{m}</td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  </Card>
);

export const TnmClassification: React.FC = () => {
  const [situation, setSituation] = useState<SituationType>('tumeur_en_place');
  const [localisation, setLocalisation] = useState<LocalisationENT>('Oropharynx');
  const [histologie, setHistologie] = useState<HistologieENT>('Carcinome épidermoïde');
  const [p16Positif, setP16Positif] = useState(false);

  const pathologic = situation === 'adjuvant';
  const prefix = pathologic ? 'p' : 'c';
  const classification = getTnmClassification({ localisation, pathologic, p16Positif });

  return (
    <div className="p-4 max-w-md mx-auto space-y-4 pb-24 animate-fade-in">
      <div className="bg-gradient-to-r from-amber-700 via-slate-900 to-amber-900 text-white rounded-2xl p-4 shadow-md">
        <div className="flex items-center gap-2">
          <TableProperties className="w-5 h-5 text-amber-300" />
          <h2 className="text-base font-bold tracking-tight">Classification TNM</h2>
        </div>
        <p className="text-xs text-amber-100/80 mt-1">Catégories T, N, M et regroupement en stades par localisation.</p>
      </div>

      <Card className="space-y-3">
        <div className="space-y-1">
          <SectionLabel>Situation</SectionLabel>
          <ChoiceGrid
            value={situation}
            options={SITUATION_OPTIONS}
            onChange={setSituation}
            activeClass="bg-teal-600 text-white border-teal-600 shadow-2xs"
          />
        </div>
        <div className="space-y-1">
          <SectionLabel>Localisation tumorale</SectionLabel>
          <Select value={localisation} options={LOCALISATIONS} onChange={setLocalisation} />
        </div>
        <div className="space-y-1">
          <SectionLabel>Histologie</SectionLabel>
          <Select value={histologie} options={HISTOLOGIES} onChange={setHistologie} />
        </div>
        {localisation === 'Oropharynx' && (
          <div className="flex items-center justify-between gap-2 pt-1">
            <div>
              <SectionLabel>Statut HPV (p16)</SectionLabel>
              <p className="text-xs text-slate-500 dark:text-slate-400">Recherche par immunohistochimie / PCR</p>
            </div>
            <SegmentedControl value={p16Positif} options={HPV_OPTIONS} onChange={setP16Positif} />
          </div>
        )}
      </Card>

      <div className="flex items-center justify-between gap-2 px-1">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white">{classification.title}</h3>
        <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 shrink-0">
          {classification.edition} · {pathologic ? 'pTNM' : 'cTNM'}
        </span>
      </div>

      <ClassificationTable title="Tumeur primitive (T)" rows={classification.T} prefix={prefix} />
      <ClassificationTable title="Ganglions régionaux (N)" rows={classification.N} prefix={prefix} />
      <ClassificationTable title="Métastases à distance (M)" rows={classification.M} prefix="" />
      <StageTable stages={classification.stages} prefix={prefix} />

      <div className="space-y-1.5 text-[11px] text-slate-500 dark:text-slate-400 px-1 leading-snug">
        {classification.notes.map((note) => (
          <p key={note}>{note}</p>
        ))}
        <p>
          Source : UICC 9e édition (2025), d’après Mondal J et al., Asian Pac J Cancer Biol 2026;11(1):251-257 (
          <a
            href="https://doi.org/10.31557/APJCB.2026.11.1.251"
            target="_blank"
            rel="noopener noreferrer"
            className="underline text-teal-700 dark:text-teal-400"
          >
            doi:10.31557/APJCB.2026.11.1.251
          </a>
          ).
        </p>
      </div>
    </div>
  );
};
