import type { Transport } from "@/types/province";
import { BilingualBlock } from "@/components/bilingual/BilingualBlock";

function NodeRow({
  nameZh,
  nameRu,
  meta,
  noteZh,
  noteRu,
}: {
  nameZh: string;
  nameRu: string;
  meta?: string;
  noteZh?: string;
  noteRu?: string;
}) {
  return (
    <li className="rounded-md border border-ink/10 p-3 transition hover:border-china-red/30">
      <div className="flex flex-wrap items-baseline gap-x-2">
        <span className="font-serif-zh font-semibold">{nameZh}</span>
        <span lang="ru" className="font-serif-ru italic text-ink/70">
          {nameRu}
        </span>
        {meta && (
          <span className="text-xs font-mono text-ink/60">{meta}</span>
        )}
      </div>
      {(noteZh || noteRu) && (
        <BilingualBlock
          zh={noteZh ?? ""}
          ru={noteRu ?? ""}
          className="mt-1 text-xs leading-snug text-ink/70"
          hideDivider
        />
      )}
    </li>
  );
}

export function TransportSection({ transport }: { transport: Transport }) {
  return (
    <div className="mt-6 space-y-8">
      <BilingualBlock
        zh={transport.introZh}
        ru={transport.introRu}
        className="max-w-prose-wide leading-relaxed"
      />

      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <h3 className="mb-3 leading-tight">
            <span className="block font-serif-zh text-base font-semibold text-china-red">
              主要机场
            </span>
            <span
              lang="ru"
              className="block font-serif-ru italic text-sm text-ink/70"
            >
              Основные аэропорты
            </span>
          </h3>
          <ul className="space-y-2">
            {transport.airports.map((a, i) => (
              <NodeRow
                key={i}
                nameZh={a.nameZh}
                nameRu={a.nameRu}
                meta={[a.codeIATA, a.codeICAO].filter(Boolean).join(" / ")}
                noteZh={a.noteZh}
                noteRu={a.noteRu}
              />
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-3 leading-tight">
            <span className="block font-serif-zh text-base font-semibold text-china-red">
              高铁与火车站
            </span>
            <span
              lang="ru"
              className="block font-serif-ru italic text-sm text-ink/70"
            >
              ВСМ и железнодорожные вокзалы
            </span>
          </h3>
          <ul className="space-y-2">
            {transport.railwayStations.map((r, i) => (
              <NodeRow
                key={i}
                nameZh={r.nameZh}
                nameRu={r.nameRu}
                noteZh={r.noteZh}
                noteRu={r.noteRu}
              />
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-3 leading-tight">
            <span className="block font-serif-zh text-base font-semibold text-china-red">
              城市公共交通
            </span>
            <span
              lang="ru"
              className="block font-serif-ru italic text-sm text-ink/70"
            >
              Городской общественный транспорт
            </span>
          </h3>
          <ul className="space-y-2">
            {transport.urbanTransport.map((u, i) => (
              <li
                key={i}
                className="rounded-md border border-ink/10 p-3"
              >
                <BilingualBlock
                  as="h4"
                  zh={u.nameZh}
                  ru={u.nameRu}
                  layout="inline"
                  className="text-sm font-semibold"
                />
                <BilingualBlock
                  zh={u.descZh}
                  ru={u.descRu}
                  className="mt-1 text-xs leading-snug text-ink/75"
                  hideDivider
                />
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-3 leading-tight">
            <span className="block font-serif-zh text-base font-semibold text-china-red">
              旅游交通建议
            </span>
            <span
              lang="ru"
              className="block font-serif-ru italic text-sm text-ink/70"
            >
              Советы для туристов
            </span>
          </h3>
          <ul className="space-y-2">
            {transport.travelTips.map((t, i) => (
              <li
                key={i}
                className="rounded-md border border-china-red/15 bg-china-red/5 p-3"
              >
                <BilingualBlock
                  zh={t.tipZh}
                  ru={t.tipRu}
                  className="text-xs leading-snug"
                  hideDivider
                />
              </li>
            ))}
          </ul>
        </div>
      </div>

      {transport.futureApiReady && (
        <p className="rounded-md border border-dashed border-ink/20 bg-ink/[0.03] p-3 text-xs text-ink/60">
          <span className="font-serif-zh">
            后期可接入实时交通 API（{transport.possibleApis?.join("、") ?? "—"}）以补充实时路况。
          </span>
          <br />
          <span lang="ru" className="font-serif-ru italic">
            В будущем сюда можно подключить API данных в реальном времени ({transport.possibleApis?.join(", ") ?? "—"}).
          </span>
        </p>
      )}
    </div>
  );
}
