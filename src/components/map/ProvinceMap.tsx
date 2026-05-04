"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import * as echarts from "echarts/core";
import { MapChart } from "echarts/charts";
import {
  TooltipComponent,
  GeoComponent,
  TitleComponent,
} from "echarts/components";
import { CanvasRenderer } from "echarts/renderers";
import ReactECharts from "echarts-for-react/lib/core";
import { provinceSlugMap } from "@/data/provinceSlugMap";
import { provinceRuMap } from "@/data/provinceRuMap";
import { provincesWithContent } from "@/data/allProvinces";

echarts.use([
  MapChart,
  TooltipComponent,
  GeoComponent,
  TitleComponent,
  CanvasRenderer,
]);

type RegisterMapArgs = Parameters<typeof echarts.registerMap>;
type GeoJSONSourceInput = RegisterMapArgs[1];

export function ProvinceMap() {
  const router = useRouter();
  const [geoLoaded, setGeoLoaded] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const chartRef = useRef<unknown>(null);

  useEffect(() => {
    let cancelled = false;
    fetch("/geo/china.json")
      .then((r) => {
        if (!r.ok) throw new Error("HTTP " + r.status);
        return r.json() as Promise<GeoJSONSourceInput>;
      })
      .then((geo) => {
        if (cancelled) return;
        echarts.registerMap("china", geo);
        setGeoLoaded(true);
      })
      .catch((err) => {
        if (cancelled) return;
        setError(err instanceof Error ? err.message : "load failed");
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const option = useMemo(() => {
    const seriesData = Object.entries(provinceSlugMap).map(([nameZh, slug]) => ({
      name: nameZh,
      value: provincesWithContent.has(slug) ? 1 : 0,
      itemStyle: provincesWithContent.has(slug)
        ? { areaColor: "#F8E5DA", borderColor: "#C8102E" }
        : undefined,
    }));

    return {
      tooltip: {
        trigger: "item",
        backgroundColor: "rgba(27,27,27,0.92)",
        borderColor: "rgba(200,16,46,0.4)",
        textStyle: { color: "#F8F4EB" },
        extraCssText:
          "padding:10px 12px; border-radius:6px; box-shadow:0 4px 14px rgba(0,0,0,0.3);",
        formatter: (params: { name: string }) => {
          const slug = provinceSlugMap[params.name];
          const ru = slug ? provinceRuMap[slug] : "";
          const ready = slug && provincesWithContent.has(slug);
          const hint = ready
            ? "<div style='margin-top:6px;font-size:12px;opacity:.85'>点击进入详情<br/><span style='font-style:italic;opacity:.7'>Нажмите, чтобы открыть страницу</span></div>"
            : "<div style='margin-top:6px;font-size:12px;opacity:.65'>内容编写中<br/><span style='font-style:italic'>Контент в разработке</span></div>";
          return (
            "<div style='font-family:serif'>" +
            "<div style='font-size:15px;font-weight:600'>" +
            params.name +
            "</div>" +
            "<div style='font-style:italic;opacity:.85'>" +
            ru +
            "</div>" +
            hint +
            "</div>"
          );
        },
      },
      series: [
        {
          name: "China provinces",
          type: "map",
          map: "china",
          roam: false,
          aspectScale: 0.75,
          zoom: 1.2,
          label: {
            show: false,
          },
          emphasis: {
            label: { show: true, color: "#F8F4EB", fontSize: 12 },
            itemStyle: {
              areaColor: "#C8102E",
              borderColor: "#C9A24B",
              borderWidth: 1,
              shadowColor: "rgba(200,16,46,0.45)",
              shadowBlur: 18,
            },
          },
          select: {
            disabled: true,
          },
          itemStyle: {
            areaColor: "#F8F4EB",
            borderColor: "#1B1B1B",
            borderWidth: 0.5,
          },
          data: seriesData,
        },
      ],
    } as Record<string, unknown>;
  }, []);

  if (error) {
    return (
      <div className="flex h-[500px] items-center justify-center rounded-lg border border-china-red/30 bg-china-red/5 px-6 text-center">
        <div>
          <p className="font-serif-zh text-china-red">地图加载失败</p>
          <p
            lang="ru"
            className="font-serif-ru italic text-china-red/80"
          >
            Не удалось загрузить карту
          </p>
          <p className="mt-2 text-xs text-ink/60">{error}</p>
        </div>
      </div>
    );
  }

  if (!geoLoaded) {
    return (
      <div className="flex h-[500px] animate-pulse items-center justify-center rounded-lg bg-ink/5">
        <div className="text-center">
          <p className="font-serif-zh text-ink/60">加载地图中…</p>
          <p
            lang="ru"
            className="font-serif-ru italic text-ink/50"
          >
            Загрузка карты…
          </p>
        </div>
      </div>
    );
  }

  return (
    <ReactECharts
      echarts={echarts}
      option={option}
      style={{ height: 640, width: "100%" }}
      notMerge
      lazyUpdate
      ref={(r) => {
        chartRef.current = r;
      }}
      onEvents={{
        click: (params: { name?: string }) => {
          if (!params?.name) return;
          const slug = provinceSlugMap[params.name];
          if (!slug) return;
          router.push(`/province/${slug}`);
        },
      }}
    />
  );
}
