import type { services } from "./services";

type EditorialPhoto = {
  file: string;
  width: number;
  height: number;
  widths: readonly number[];
  alt: string;
  caption: string;
};

const portraitWidths = [480, 800, 964] as const;

export const industrialPhotos = {
  craftHero: { file: "mold-surface", width: 1122, height: 1402, widths: [480, 800, 1122], alt: "Формообразующая поверхность пресс-формы с обработанными кромками", caption: "Формообразующая поверхность пресс-формы" },
  assembly: { file: "mold-assembly", width: 1122, height: 1402, widths: [480, 800, 1122], alt: "Раскрытая пресс-форма с направляющими и втулками", caption: "Узлы пресс-формы" },
  hero: { file: "laser-hero", width: 964, height: 1205, widths: portraitWidths, alt: "Присадочная проволока у светящейся точки обработки на металлической детали", caption: "Лазерная наплавка · иллюстрация процесса" },
  mold: { file: "mold-repair", width: 1280, height: 960, widths: [480, 800, 1280], alt: "Плита пресс-формы, направляющие и инструменты на рабочем столе", caption: "Пресс-форма на рабочем столе" },
  maintenance: { file: "maintenance", width: 960, height: 1280, widths: [480, 800, 960], alt: "Деталь пресс-формы и инструменты на слесарном верстаке", caption: "Рабочее место для обслуживания оснастки" },
  surface: { file: "polished-surface", width: 964, height: 1280, widths: portraitWidths, alt: "Крупный план рабочей поверхности копира ФРМ 560 после полировки", caption: "Рабочая поверхность копира ФРМ 560" },
  macro: { file: "mold-macro", width: 1680, height: 2100, widths: [640, 1056, 1680], alt: "Металлическая оснастка с цилиндрическими выступами и крепёжными отверстиями", caption: "Деталь оснастки · иллюстративное фото, Hosein Fayton / Unsplash" },
  before: { file: "case-before", width: 964, height: 1280, widths: portraitWidths, alt: "Рабочая кромка копира ФРМ 560 до ремонта, боковой ракурс", caption: "До ремонта" },
  after: { file: "case-after", width: 964, height: 1280, widths: portraitWidths, alt: "Копир ФРМ 560 после лазерной наплавки и полировки", caption: "После ремонта" },
} satisfies Record<string, EditorialPhoto>;

export const servicePhotography = {
  "laser-welding": industrialPhotos.hero,
  "mold-polishing": industrialPhotos.surface,
  "mold-repair": industrialPhotos.assembly,
  "mold-maintenance": industrialPhotos.maintenance,
} satisfies Record<(typeof services)[number]["slug"], EditorialPhoto>;

export const serviceOrder = ["laser-welding", "mold-polishing", "mold-repair", "mold-maintenance"] as const;

export type IndustrialPhotoSource = EditorialPhoto;
