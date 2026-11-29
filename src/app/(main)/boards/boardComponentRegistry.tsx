import type { ComponentType } from 'react';
import { TextBlock } from '@/app/(main)/boards/TextBlock';
import { LinkMetricsBar } from '@/app/(main)/links/[linkId]/LinkMetricsBar';
import { PixelMetricsBar } from '@/app/(main)/pixels/[pixelId]/PixelMetricsBar';
import { BoardFunnel } from '@/app/(main)/websites/[websiteId]/(reports)/funnels/BoardFunnel';
import { BoardGoal } from '@/app/(main)/websites/[websiteId]/(reports)/goals/BoardGoal';
import { BoardRevenueChart } from '@/app/(main)/websites/[websiteId]/(reports)/revenue/BoardRevenueChart';
import { BoardRevenueMetricsBar } from '@/app/(main)/websites/[websiteId]/(reports)/revenue/BoardRevenueMetricsBar';
import { BoardRevenueMetricsTable } from '@/app/(main)/websites/[websiteId]/(reports)/revenue/BoardRevenueMetricsTable';
import { BoardUTM } from '@/app/(main)/websites/[websiteId]/(reports)/utm/BoardUTM';
import { EventsMetricsBar } from '@/app/(main)/websites/[websiteId]/events/EventsMetricsBar';
import { BoardRealtimeActiveUsers } from '@/app/(main)/websites/[websiteId]/realtime/BoardRealtimeActiveUsers';
import { BoardRealtimeChart } from '@/app/(main)/websites/[websiteId]/realtime/BoardRealtimeChart';
import { BoardRealtimeMetricsBar } from '@/app/(main)/websites/[websiteId]/realtime/BoardRealtimeMetricsBar';
import { WebsiteChart } from '@/app/(main)/websites/[websiteId]/WebsiteChart';
import { WebsiteMetricsBar } from '@/app/(main)/websites/[websiteId]/WebsiteMetricsBar';
import {
  Activity,
  Calendar,
  ChartColumnBig,
  ChartPie,
  FileText,
  GitBranch,
  Globe,
  PanelTop,
  Sheet,
  Target,
  Users,
} from '@/components/icons';
import { EventsChart } from '@/components/metrics/EventsChart';
import { MetricsTable } from '@/components/metrics/MetricsTable';
import { WeeklyTraffic } from '@/components/metrics/WeeklyTraffic';
import { WorldMap } from '@/components/metrics/WorldMap';
import { labels } from '@/components/messages';
import { CURRENCIES, DEFAULT_CURRENCY } from '@/lib/constants';

export interface ConfigField {
  name: string;
  label: string;
  type: 'select' | 'number' | 'text' | 'textarea' | 'report';
  options?: { label: string; value: string }[];
  optionsByEntityType?: Record<string, { label: string; value: string }[]>;
  defaultValue?: any;
  reportType?: string;
  required?: boolean;
}

export interface ComponentDefinition {
  type: string;
  name: string;
  description: string;
  category: string;
  group?: string;
  icon: ComponentType<any>;
  component: ComponentType<any>;
  componentByEntityType?: Record<string, ComponentType<any>>;
  defaultProps?: Record<string, any>;
  configFields?: ConfigField[];
  requiresWebsite?: boolean;
}

export const CATEGORIES = [
  { key: 'overview', name: labels.overview },
  { key: 'tables', name: labels.tables },
  { key: 'visualization', name: labels.visualization },
  { key: 'content', name: labels.content },
] as const;

const METRIC_TYPES = [
  { label: labels.path, value: 'path' },
  { label: labels.url, value: 'fullPath' },
  { label: labels.entry, value: 'entry' },
  { label: labels.exit, value: 'exit' },
  { label: labels.title, value: 'title' },
  { label: labels.query, value: 'query' },
  { label: labels.referrer, value: 'referrer' },
  { label: labels.channel, value: 'channel' },
  { label: labels.country, value: 'country' },
  { label: labels.region, value: 'region' },
  { label: labels.city, value: 'city' },
  { label: labels.browser, value: 'browser' },
  { label: labels.os, value: 'os' },
  { label: labels.device, value: 'device' },
  { label: labels.language, value: 'language' },
  { label: labels.screen, value: 'screen' },
  { label: labels.utmSource, value: 'utmSource' },
  { label: labels.utmMedium, value: 'utmMedium' },
  { label: labels.utmCampaign, value: 'utmCampaign' },
  { label: labels.utmContent, value: 'utmContent' },
  { label: labels.utmTerm, value: 'utmTerm' },
  { label: labels.event, value: 'event' },
  { label: labels.hostname, value: 'hostname' },
];

const PIXEL_LINK_METRIC_TYPES = METRIC_TYPES.filter(({ value }) =>
  ['referrer', 'channel', 'browser', 'os', 'device', 'country', 'region', 'city'].includes(value),
);

const LIMIT_OPTIONS = [
  { label: '5', value: '5' },
  { label: '10', value: '10' },
  { label: '20', value: '20' },
];

const UTM_PARAM_OPTIONS = [
  { label: labels.source, value: 'utm_source' },
  { label: labels.medium, value: 'utm_medium' },
  { label: labels.campaign, value: 'utm_campaign' },
  { label: labels.content, value: 'utm_content' },
  { label: labels.term, value: 'utm_term' },
];

const REVENUE_METRIC_TYPE_OPTIONS = [
  { label: labels.referrers, value: 'referrer' },
  { label: labels.channels, value: 'channel' },
  { label: labels.countries, value: 'country' },
  { label: labels.regions, value: 'region' },
];

const CURRENCY_OPTIONS = CURRENCIES.map(({ id, name }) => ({
  label: `${id} - ${name}`,
  value: id,
}));

const PixelMetricsBarAdapter = ({ websiteId }: { websiteId?: string }) =>
  websiteId ? <PixelMetricsBar pixelId={websiteId} /> : null;

const LinkMetricsBarAdapter = ({ websiteId }: { websiteId?: string }) =>
  websiteId ? <LinkMetricsBar linkId={websiteId} /> : null;

const componentDefinitions: ComponentDefinition[] = [
  // Overview
  {
    type: 'WebsiteMetricsBar',
    name: labels.boardMetricsBar,
    description: labels.boardMetricsBarDesc,
    category: 'overview',
    group: labels.traffic,
    icon: PanelTop,
    component: WebsiteMetricsBar,
    componentByEntityType: {
      pixel: PixelMetricsBarAdapter,
      link: LinkMetricsBarAdapter,
    },
  },
  {
    type: 'EventsMetricsBar',
    name: labels.boardEventMetricsBar,
    description: labels.boardEventMetricsBarDesc,
    category: 'overview',
    group: labels.events,
    icon: PanelTop,
    component: EventsMetricsBar,
  },
  {
    type: 'Goal',
    name: labels.boardGoal,
    description: labels.boardGoalDesc,
    category: 'overview',
    group: labels.behavior,
    icon: Target,
    component: BoardGoal,
    configFields: [
      {
        name: 'reportId',
        label: labels.boardSavedGoal,
        type: 'report',
        reportType: 'goal',
        required: true,
      },
    ],
  },
  {
    type: 'Funnel',
    name: labels.boardFunnel,
    description: labels.boardFunnelDesc,
    category: 'overview',
    group: labels.behavior,
    icon: GitBranch,
    component: BoardFunnel,
    configFields: [
      {
        name: 'reportId',
        label: labels.boardSavedFunnel,
        type: 'report',
        reportType: 'funnel',
        required: true,
      },
    ],
  },
  {
    type: 'WebsiteChart',
    name: labels.boardVisitorsChart,
    description: labels.boardVisitorsChartDesc,
    category: 'overview',
    group: labels.traffic,
    icon: ChartColumnBig,
    component: WebsiteChart,
  },
  {
    type: 'UTM',
    name: labels.boardUtm,
    description: labels.boardUtmDesc,
    category: 'visualization',
    group: labels.growth,
    icon: ChartPie,
    component: BoardUTM,
    defaultProps: { param: 'utm_source', limit: 10 },
    configFields: [
      {
        name: 'param',
        label: labels.boardUtmParam,
        type: 'select',
        options: UTM_PARAM_OPTIONS,
        defaultValue: 'utm_source',
      },
      {
        name: 'limit',
        label: labels.boardRows,
        type: 'select',
        options: LIMIT_OPTIONS,
        defaultValue: '10',
      },
    ],
  },
  {
    type: 'RealtimeHeader',
    name: labels.boardRealtimeMetricsBar,
    description: labels.boardRealtimeMetricsBarDesc,
    category: 'overview',
    group: labels.realtime,
    icon: PanelTop,
    component: BoardRealtimeMetricsBar,
  },
  {
    type: 'RealtimeChart',
    name: labels.boardRealtimeChart,
    description: labels.boardRealtimeChartDesc,
    category: 'visualization',
    group: labels.realtime,
    icon: Activity,
    component: BoardRealtimeChart,
  },
  {
    type: 'RealtimeActiveUsers',
    name: labels.boardActiveUsers,
    description: labels.boardActiveUsersDesc,
    category: 'overview',
    group: labels.realtime,
    icon: Users,
    component: BoardRealtimeActiveUsers,
  },
  {
    type: 'RevenueMetricsBar',
    name: labels.boardRevenueMetricsBar,
    description: labels.boardRevenueMetricsBarDesc,
    category: 'overview',
    group: labels.revenue,
    icon: PanelTop,
    component: BoardRevenueMetricsBar,
    defaultProps: { currency: DEFAULT_CURRENCY },
    configFields: [
      {
        name: 'currency',
        label: 'Currency',
        type: 'select',
        options: CURRENCY_OPTIONS,
        defaultValue: DEFAULT_CURRENCY,
      },
    ],
  },
  {
    type: 'RevenueChart',
    name: labels.boardRevenueChart,
    description: labels.boardRevenueChartDesc,
    category: 'visualization',
    group: labels.revenue,
    icon: ChartColumnBig,
    component: BoardRevenueChart,
    defaultProps: { currency: DEFAULT_CURRENCY },
    configFields: [
      {
        name: 'currency',
        label: 'Currency',
        type: 'select',
        options: CURRENCY_OPTIONS,
        defaultValue: DEFAULT_CURRENCY,
      },
    ],
  },
  {
    type: 'RevenueMetricsTable',
    name: labels.boardRevenueMetricsTable,
    description: labels.boardRevenueMetricsTableDesc,
    category: 'tables',
    group: labels.revenue,
    icon: Sheet,
    component: BoardRevenueMetricsTable,
    defaultProps: { type: 'referrer', currency: DEFAULT_CURRENCY },
    configFields: [
      {
        name: 'type',
        label: labels.boardMetricType,
        type: 'select',
        options: REVENUE_METRIC_TYPE_OPTIONS,
        defaultValue: 'referrer',
      },
      {
        name: 'currency',
        label: 'Currency',
        type: 'select',
        options: CURRENCY_OPTIONS,
        defaultValue: DEFAULT_CURRENCY,
      },
    ],
  },

  {
    type: 'MetricsTable',
    name: labels.boardMetricsTable,
    description: labels.boardMetricsTableDesc,
    category: 'tables',
    group: labels.traffic,
    icon: Sheet,
    component: MetricsTable,
    defaultProps: { type: 'path', limit: 10 },
    configFields: [
      {
        name: 'type',
        label: labels.boardMetricType,
        type: 'select',
        options: METRIC_TYPES,
        optionsByEntityType: {
          pixel: PIXEL_LINK_METRIC_TYPES,
          link: PIXEL_LINK_METRIC_TYPES,
        },
        defaultValue: 'path',
      },
      {
        name: 'limit',
        label: labels.boardRows,
        type: 'select',
        options: LIMIT_OPTIONS,
        defaultValue: '10',
      },
    ],
  },

  // Visualization
  {
    type: 'WorldMap',
    name: labels.boardWorldMap,
    description: labels.boardWorldMapDesc,
    category: 'visualization',
    group: labels.traffic,
    icon: Globe,
    component: WorldMap,
  },
  {
    type: 'WeeklyTraffic',
    name: labels.boardWeeklyTraffic,
    description: labels.boardWeeklyTrafficDesc,
    category: 'visualization',
    group: labels.traffic,
    icon: Calendar,
    component: WeeklyTraffic,
  },
  {
    type: 'EventsChart',
    name: labels.boardEventsChart,
    description: labels.boardEventsChartDesc,
    category: 'visualization',
    group: labels.events,
    icon: ChartPie,
    component: EventsChart,
  },

  // Content
  {
    type: 'TextBlock',
    name: labels.boardText,
    description: labels.boardTextDesc,
    category: 'content',
    group: labels.content,
    icon: FileText,
    component: TextBlock,
    requiresWebsite: false,
    defaultProps: { text: '' },
    configFields: [
      {
        name: 'text',
        label: labels.boardText,
        type: 'textarea',
        defaultValue: '',
      },
    ],
  },
];

const definitionMap = new Map(componentDefinitions.map(def => [def.type, def]));

export function getComponentDefinitions(): ComponentDefinition[] {
  return componentDefinitions;
}

export function getComponentDefinition(type: string): ComponentDefinition | undefined {
  return definitionMap.get(type);
}

export function getComponentsByCategory(category: string): ComponentDefinition[] {
  return componentDefinitions.filter(def => def.category === category);
}
